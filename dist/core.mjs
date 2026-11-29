export const VERSION='0.1.0';
export const MAX_SOURCE=50000;
export const templates=[
 {id:'flow',name:'An idea into action',kind:'Flowchart',description:'Shape a plan. Follow the connections.',source:'flowchart LR\n  N1["An idea"]\n  N2["Explore"]\n  N3{"Does it work?"}\n  N4["Make it happen"]\n  N5["Try another way"]\n  N1 --> N2\n  N2 --> N3\n  N3 -->|Yes| N4\n  N3 -->|Not yet| N5\n  N5 --> N2'},
 {id:'lesson',name:'A lesson that lasts',kind:'Flowchart',description:'From a warm-up to a return visit.',source:'flowchart TD\n  N1["Warm-up"]\n  N2["Notice the language"]\n  N3["Practise together"]\n  N4["Use it in conversation"]\n  N5["Review on day 2"]\n  N1 --> N2\n  N2 --> N3\n  N3 --> N4\n  N4 --> N5'},
 {id:'sequence',name:'A conversation',kind:'Sequence',description:'Show who says what, and when.',source:'sequenceDiagram\n  actor Writer\n  participant Editor\n  participant Reader\n  Writer->>Editor: Share a draft\n  Editor-->>Writer: Ask a question\n  Writer->>Editor: Revise the story\n  Editor->>Reader: Publish the story'},
 {id:'mindmap',name:'Room for a thought',kind:'Mindmap',description:'A starting point for branching ideas.',source:'mindmap\n  root((A story))\n    People\n      A goal\n      A secret\n    Place\n      A memory\n      A journey\n    Conflict\n      A choice\n      A consequence'},
 {id:'state',name:'A work in progress',kind:'State',description:'Map the stages of your work.',source:'stateDiagram-v2\n  [*] --> Draft\n  Draft --> Review\n  Review --> Draft: Revisit\n  Review --> Published: Approve\n  Published --> [*]'},
 {id:'gantt',name:'The next two weeks',kind:'Gantt',description:'Turn a project into a timeline.',source:'gantt\n  title A writing project\n  dateFormat YYYY-MM-DD\n  section Discover\n  Research :a1, 2026-12-01, 3d\n  Outline :a2, after a1, 2d\n  section Create\n  Draft :a3, after a2, 5d\n  Revise :a4, after a3, 3d'},
 {id:'er',name:'How things connect',kind:'Relationships',description:'People, lessons, and their links.',source:'erDiagram\n  TEACHER ||--o{ LESSON : teaches\n  STUDENT }o--o{ LESSON : attends\n  LESSON ||--o{ ACTIVITY : contains'},
 {id:'class',name:'A small system',kind:'Class',description:'Sketch the pieces of an application.',source:'classDiagram\n  class Diagram {\n    +String title\n    +String source\n    +render()\n    +export()\n  }\n  class Library {\n    +save()\n    +open()\n  }\n  Library o-- Diagram'}
];
export function validateProject(value){
 if(!value||typeof value!=='object'||typeof value.source!=='string')throw Error('Project needs Mermaid source.');
 if(value.source.length>MAX_SOURCE)throw Error('Source exceeds 50,000 characters.');
 return {title:typeof value.title==='string'?value.title.slice(0,100):'Untitled diagram',source:value.source,theme:['ink','ocean','forest','night'].includes(value.theme)?value.theme:'ocean',look:value.look==='handDrawn'?'handDrawn':'classic',direction:['LR','TD','RL','BT'].includes(value.direction)?value.direction:'LR'};
}
export function parseFlow(source){
 const lines=source.trim().split('\n').map(s=>s.trim()).filter(Boolean);
 const head=lines.shift()?.match(/^flowchart (LR|TD|TB|RL|BT)$/);if(!head)return null;
 const nodes=[],edges=[];
 for(const line of lines){
  if(line.startsWith('%%'))continue;
  let m=line.match(/^(N\d+)(\[|\{|\(\[)"([^"\n]*)"(\]|\}|\]\))$/);
  if(m){if(({ '[':']','{':'}','([':'])'})[m[2]]!==m[4]||nodes.some(n=>n.id===m[1]))return null; nodes.push({id:m[1],label:m[3],shape:m[2]==='{'?'decision':m[2]==='(['?'pill':'box'});continue;}
  m=line.match(/^(N\d+) -->\s*(?:\|([^|\n]*)\|\s*)?(N\d+)$/);
  if(m){edges.push({from:m[1],to:m[3],label:m[2]||''});continue;}return null;
 }
 if(edges.some(e=>!nodes.some(n=>n.id===e.from)||!nodes.some(n=>n.id===e.to)))return null;
 return {direction:head[1]==='TB'?'TD':head[1],nodes,edges};
}
export function cleanLabel(s){return String(s).replace(/["<>|{}\[\]`\\\n\r]/g,' ').slice(0,120).trim()||'Untitled';}
export function flowSource(model){return `flowchart ${model.direction}\n`+model.nodes.map(n=>`  ${n.id}${n.shape==='decision'?'{':n.shape==='pill'?'([':'['}"${cleanLabel(n.label)}"${n.shape==='decision'?'}':n.shape==='pill'?'])':']'}`).concat(model.edges.map(e=>`  ${e.from} -->${e.label?'|'+cleanLabel(e.label)+'|':''} ${e.to}`)).join('\n');}
export function slug(title){return title.replace(/[^\p{L}\p{N}_-]+/gu,'-').replace(/^-|-$/g,'').slice(0,80)||'diagram';}
export function encodeProject(project){const bytes=new TextEncoder().encode(JSON.stringify(validateProject(project)));return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
export function decodeProject(encoded){if(encoded.length>280000)throw Error('Link exceeds size limit.');const str=encoded.replace(/-/g,'+').replace(/_/g,'/');return validateProject(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(str),c=>c.charCodeAt(0)))));}
