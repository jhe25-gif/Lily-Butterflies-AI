import React,{useState} from 'react';
import './train-pip.css';
// Genuine supervised 1-nearest-neighbor learning from the reader's labels.
// Features are illustrative numerical descriptors, not extracted from pixels.
const INSECTS=[
{id:'orange',name:'Orange butterfly',kind:'butterfly',color:'#f9a52e',truth:'butterfly',f:[.65,1,.92]},
{id:'white',name:'White butterfly',kind:'butterfly',color:'#f8faf4',truth:'butterfly',f:[.95,0,.85]},
{id:'moth',name:'Brown moth',kind:'moth',color:'#b99070',truth:'not',f:[.45,.10,.22]},
{id:'blue',name:'Blue butterfly',kind:'butterfly',color:'#4d99e9',truth:'butterfly',f:[.62,0,.92]},
{id:'yellow',name:'Yellow butterfly',kind:'butterfly',color:'#f6d53e',truth:'butterfly',f:[.92,.42,.90]},
{id:'dragonfly',name:'Dragonfly',kind:'dragonfly',color:'#8acfd8',truth:'not',f:[.20,.30,.04]},
{id:'paleMoth',name:'Pale moth',kind:'moth',color:'#d5c7a8',truth:'not',f:[.88,.05,.22]},
{id:'gold',name:'Golden butterfly',kind:'butterfly',color:'#f8bb51',truth:'butterfly',f:[.72,.92,.88]},
{id:'testMoth',name:'Dusky moth',kind:'moth',color:'#ac9a88',truth:'not',f:[.52,.12,.20]}
];
const FIRST=['orange','white','moth','blue','yellow','dragonfly'];
const EXTRA=['paleMoth','gold'];
const TEST=['gold','paleMoth','testMoth'];
const get=id=>INSECTS.find(i=>i.id===id);
const classify=(training,item)=>training.map(t=>({label:t.label,d:Math.sqrt(t.f.reduce((s,n,i)=>s+(n-item.f[i])**2,0))})).sort((a,b)=>a.d-b.d)[0]?.label;
function InsectArt({item}){
 const butterfly=item.kind==='butterfly',moth=item.kind==='moth';
 return <svg viewBox="0 0 180 130" role="img" aria-label={item.name} className="pip-insect-svg">
 <defs><radialGradient id={'wing-'+item.id}><stop stopColor="#fff9c9"/><stop offset="1" stopColor={item.color}/></radialGradient></defs>
 <rect width="180" height="130" rx="12" fill="#74b66a"/><path d="M0 108Q35 62 75 106T180 90V130H0Z" fill="#4e9d59"/><circle cx="22" cy="25" r="9" fill="#f5d956"/><circle cx="153" cy="108" r="8" fill="#ffdedc"/><path d="M0 22Q35 30 65 0M125 0Q146 29 180 24" fill="none" stroke="#368c45" strokeWidth="11"/>
 {butterfly?<g stroke="#4b392a" strokeWidth="3"><path d="M88 64C43 4 19 23 29 65C35 87 67 80 88 70Z" fill={'url(#wing-'+item.id+')'}/><path d="M92 64C137 4 161 23 151 65C145 87 113 80 92 70Z" fill={'url(#wing-'+item.id+')'}/><path d="M88 68C45 75 40 110 72 106L90 79Z" fill={item.color}/><path d="M92 68C135 75 140 110 108 106L90 79Z" fill={item.color}/><path d="M44 48L63 62M136 48L117 62" stroke="#fff7da" strokeWidth="5"/></g>:moth?<g stroke="#715642" strokeWidth="3"><path d="M88 67C53 12 17 37 25 78C35 105 70 91 89 78Z" fill={item.color}/><path d="M92 67C127 12 163 37 155 78C145 105 110 91 91 78Z" fill={item.color}/><circle cx="51" cy="68" r="12" fill="#e9cf9b" stroke="#765b43"/><circle cx="129" cy="68" r="12" fill="#e9cf9b" stroke="#765b43"/><circle cx="51" cy="68" r="5" fill="#765b43"/><circle cx="129" cy="68" r="5" fill="#765b43"/></g>:<g stroke="#528d8d" strokeWidth="2"><ellipse cx="64" cy="45" rx="37" ry="12" transform="rotate(-25 64 45)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="116" cy="45" rx="37" ry="12" transform="rotate(25 116 45)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="64" cy="80" rx="37" ry="12" transform="rotate(25 64 80)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="116" cy="80" rx="37" ry="12" transform="rotate(-25 116 80)" fill="#d9f7f0" fillOpacity=".9"/><path d="M90 40V119" stroke="#9d713a" strokeWidth="8"/></g>}
 <ellipse cx="90" cy="70" rx="6" ry="24" fill="#66412f"/><circle cx="90" cy="47" r="7" fill="#795039"/><path d="M87 45Q75 30 72 32M93 45Q105 30 108 32" stroke="#513829" strokeWidth="2" fill="none"/></svg>;
}

function Forest({children}){return <div className="pip-forest"><span className="pip-canopy pip-canopy-a"/><span className="pip-canopy pip-canopy-b"/><span className="pip-flower pip-flower-a">🌺</span><span className="pip-flower pip-flower-b">🌼</span><span className="pip-flower pip-flower-c">🌸</span>{children}</div>}
function StoryScene(){return <Forest><div className="pip-cloud-title">🌿 Train Pip! 🌿</div><div className="pip-story-bubble">Let's teach Pip to recognize butterflies! Can you help us choose pictures for training?</div><div className="pip-characters" aria-label="Lily and Pip"><div className="pip-lily"><div className="pip-hair"/><div className="pip-face"><span>● ◡ ●</span></div><div className="pip-body">✿</div><div className="pip-pack"/></div><div className="pip-robot"><div className="pip-antenna"/><div className="pip-robot-face">◡‿◡</div><div className="pip-robot-body">❧</div><div className="pip-robot-arm">🦋</div></div></div><div className="pip-scattered-photos">🦋 &nbsp; 🌼 &nbsp; 🪰</div></Forest>}
export default function Game({onComplete}){
 const [stage,setStage]=useState('choose'),[selected,setSelected]=useState([]),[training,setTraining]=useState([]),[round,setRound]=useState(0),[results,setResults]=useState([]),[notice,setNotice]=useState('');
 const ids=stage==='add'?EXTRA:FIRST;
 const toggle=id=>{setSelected(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);setNotice('')};
 const train=()=>{const batch=ids.map(id=>({id,f:get(id).f,label:selected.includes(id)?'butterfly':'not'}));const next=stage==='add'?[...training,...batch]:batch;if(!next.some(x=>x.label==='butterfly')||!next.some(x=>x.label==='not')){setNotice('Choose some butterflies, but leave other insects unselected.');return}setTraining(next);setRound(stage==='add'?2:1);setStage('test');setNotice('Pip learned from your choices. Now test its predictions!')};
 const test=()=>{const next=TEST.map(id=>({...get(id),prediction:classify(training,get(id))}));setResults(next);setStage('results');setNotice(next.every(x=>x.prediction===x.truth)?'Pip got them all right!':'Pip made a mistake. More examples may help!');if(round===2)onComplete?.('chapter1')};
 const reset=()=>{setStage('choose');setSelected([]);setTraining([]);setRound(0);setResults([]);setNotice('')};
 return <section className="mini-game pip-picturebook-game" aria-label="Train Pip interactive machine learning activity">
 <div className="pip-story-panel"><StoryScene/></div>
 <div className="pip-play-panel"><Forest>
 <div className="pip-question">{stage==='choose'?'Pick pictures to train Pip. Which ones are butterflies?':stage==='add'?'Add new examples. Which are butterflies?':stage==='test'?'Ready to test Pip on new pictures?':'How did Pip do?'}</div>
 <div className="pip-wood-board"><div className="pip-clip"/>
 <div className="pip-card-grid">{(stage==='choose'||stage==='add'?ids:stage==='test'?TEST:results.map(x=>x.id)).map(id=>{const item=get(id),picked=selected.includes(id),result=results.find(x=>x.id===id);return stage==='choose'||stage==='add'?<button type="button" className={'pip-photo '+(picked?'pip-photo-selected':'')} key={id} onClick={()=>toggle(id)} aria-pressed={picked} aria-label={item.name+', '+(picked?'selected as butterfly':'not selected as butterfly')}><InsectArt item={item}/><span className="pip-photo-mark" aria-hidden="true">{picked?'✓':''}</span></button>:<div className="pip-photo pip-photo-result" key={id}><InsectArt item={item}/>{result&&<span className={'pip-result-mark '+(result.prediction===result.truth?'pip-correct':'pip-wrong')}>{result.prediction===result.truth?'✓':'✗'}</span>}</div>})}</div>
 </div>
 <div className="pip-actions">
 {(stage==='choose'||stage==='add')?<><button type="button" className="pip-clear" onClick={()=>{setSelected([]);setNotice('')}}>↻ Clear</button><button type="button" className="pip-train" onClick={train}>▶ {stage==='add'?'Retrain Pip!':'Train Pip!'}</button><span className="pip-count">{selected.length} selected</span></>:stage==='test'?<button type="button" className="pip-train" onClick={test}>▶ Test Pip!</button>:<><button type="button" className="pip-clear" onClick={reset}>↻ Restart</button><button type="button" className="pip-train" onClick={()=>{if(round===1){setSelected([]);setStage('add');setNotice('Select any new butterflies and leave moths unselected.')}else reset()}}>{round===1?'＋ Add Pictures':'Play Again'}</button><span className="pip-count">{results.filter(x=>x.prediction===x.truth).length}/{results.length} correct</span></>}
 </div>
 <div className="pip-success" role="status" aria-live="polite"><span>✓</span><span>{notice||(stage==='choose'?'Choose the butterflies, then press Train Pip!':stage==='add'?'More examples can help Pip learn.':'Pip learns from the pictures you label!')}</span></div>
 </Forest></div>
 </section>
}