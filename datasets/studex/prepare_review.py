#!/usr/bin/env python3
"""Generate local annotation queues from actual StudEx files. No synthetic notes or gold invented."""
import argparse, json, pathlib, re
from collections import Counter

def main():
    p=argparse.ArgumentParser();p.add_argument('--vault',default='datasets/studex_vault');p.add_argument('--meta',default='datasets/studex_meta/manifest.json');p.add_argument('--gold',default='datasets/studex_gold');p.add_argument('--out',default='datasets/studex_meta/review_queue.json');a=p.parse_args()
    root=pathlib.Path(a.vault);manifest=json.loads(pathlib.Path(a.meta).read_text());files=manifest['files'];base={k:v for k,v in files.items() if v['split']=='base'}
    def tokens(text):return set(re.findall(r'[^\W_]{3,}',text.lower()))
    content={k:(root/v['path']).read_text(encoding='utf-8') for k,v in files.items()};terms={k:tokens(t) for k,t in content.items()}
    def rank(k):
        return sorted(base,key=lambda b:(-len(terms[k]&terms[b])/max(1,len(terms[k]|terms[b])),b))[:8]
    inbox=[]; research=[]
    for k,v in files.items():
        if v['split']=='inbox':
            gold=json.loads((pathlib.Path(a.gold)/(k+'.json')).read_text());inbox.append({'note':v['path'],'provisional_gold':gold,'candidate_links':[base[b]['path'] for b in rank(k)],'review':'pending'})
        else:
            links=re.findall(r'\[\[([^|#\]]+)',content[k]); targets=[b for b in base if b in links and b!=k];
            if targets:research.append({'entry':v['path'],'linked_candidates':[base[b]['path'] for b in targets],'review':'pending'})
    output={'source_sha':manifest.get('source_sha'),'inbox':inbox,'research_candidates':research,'instructions':'Inspect actual content; manually validate folders/tags/links and construct question gold. Candidate ranking is not ground truth.'}
    pathlib.Path(a.out).write_text(json.dumps(output,ensure_ascii=False,indent=2)+'\n');print(f'{len(inbox)} inbox notes, {len(research)} explicit-link research candidates')
if __name__=='__main__':main()
