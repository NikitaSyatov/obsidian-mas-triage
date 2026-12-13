import json, tempfile, unittest
from pathlib import Path
from build_dataset import write_vault
class SplitTest(unittest.TestCase):
    def test_stratified_split_and_links(self):
        selected=[{'title':f'Note {i}','rel':f'Original/Note {i}.md','raw':f'# Note {i}\n[[Note {(i+1)%6}]]','note_text':f'Note {i}'} for i in range(6)]
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp);write_vault(selected,{'A':[0,1,2],'B':[3,4,5]},{'A':'a','B':'b'},p/'vault',p/'gold',p/'meta',{},False,2,42)
            m=json.loads((p/'meta/manifest.json').read_text());self.assertEqual(m['base_count'],4);self.assertEqual(m['inbox_count'],2);self.assertEqual(len(list((p/'gold').glob('*.json'))),2)
            for v in m['files'].values():self.assertTrue((p/'vault'/v['path']).exists())
            for f in (p/'gold').glob('*.json'):self.assertEqual(json.loads(f.read_text())['reviewStatus'],'pending')
if __name__=='__main__':unittest.main()
