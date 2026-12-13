import { ResearchAnswer, ResearchQuestion } from './types';
import { extractWikilinks } from './tools/answer';
export interface SemanticReview {
  facts: Record<string,boolean>;
  contradictions: Record<string,boolean>;
  gaps: Record<string,boolean>;
  allClaimsSupported: boolean;
  noIncorrectClaims: boolean;
  notes: string;
}
export function evidenceMetrics(a:ResearchAnswer,q:ResearchQuestion) {
  const required=[...new Set(q.gold.expectedFacts.filter(f=>f.expected!==false).map(f=>f.sourceNote))];
  const observed=new Set((a.evidence??[]).map(e=>e.path));
  const cited=new Set(a.citations);
  const invalid=a.trace.steps.filter(s=>s.type==='final').flatMap(s=>s.toolOutput?.invalidCitations??[]);
  const links=extractWikilinks(a.text);
  return {evidenceRecall:required.length?required.filter(p=>observed.has(p)).length/required.length:null,
    citedEvidenceRecall:required.length?required.filter(p=>observed.has(p)&&cited.has(p)).length/required.length:null,
    citationObservedPrecision:a.citations.length+invalid.length?a.citations.filter(p=>observed.has(p)).length/(a.citations.length+invalid.length):null,
    inlineCitationCount:links.length,invalidCitations:invalid,observedDocuments:observed.size};
}
export function scoreReview(a:ResearchAnswer,q:ResearchQuestion,r:SemanticReview) {
  const facts=q.gold.expectedFacts.filter(f=>f.expected!==false).map(f=>f.id);
  const conflicts=q.gold.expectedContradictions.map(c=>c.id);
  const gaps=q.gold.expectedGaps;
  const observed=new Set((a.evidence??[]).map(e=>e.path));
  const cited=new Set(a.citations);
  const supportedFacts=q.gold.expectedFacts.filter(f=>f.expected!==false && r.facts[f.id]===true && observed.has(f.sourceNote)&&cited.has(f.sourceNote)).length;
  const all=[...facts.map(k=>r.facts[k]),...conflicts.map(k=>r.contradictions[k]),...gaps.map(k=>r.gaps[k])];
  if(all.some(v=>typeof v!=='boolean') || typeof r.allClaimsSupported!=='boolean'||typeof r.noIncorrectClaims!=='boolean'||typeof r.notes!=='string'||!r.notes.trim()) throw new Error('Incomplete semantic review');
  const conflictsFound=q.gold.expectedContradictions.filter(c=>r.contradictions[c.id] && observed.has(c.noteA)&&observed.has(c.noteB)&&cited.has(c.noteA)&&cited.has(c.noteB)).length;
  const gapsFound=gaps.filter(k=>r.gaps[k]).length;
  const structural=evidenceMetrics(a,q);
  const quality=(supportedFacts+conflictsFound+gapsFound)/Math.max(1,facts.length+conflicts.length+gaps.length);
  return {quality, factCoverage:facts.length?supportedFacts/facts.length:null, success:all.length>0&&quality===1&&r.allClaimsSupported&&r.noIncorrectClaims&&structural.invalidCitations.length===0&&a.status==='completed'};
}
