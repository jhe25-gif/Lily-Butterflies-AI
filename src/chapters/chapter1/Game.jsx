import React,{useState} from 'react';
import './train-pip.css';
// Genuine supervised 1-nearest-neighbor learning from the reader's labels.
// Features are illustrative numerical descriptors, not extracted from pixels.
const INSECTS=[
{id:'orange',name:'Orange butterfly',kind:'butterfly',color:'#f9a52e',truth:'butterfly',f:[.65,1,.92]},
{id:'white',name:'White butterfly',kind:'butterfly',color:'#f8faf4',truth:'butterfly',f:[.95,0,.85]},
{id:'moth',name:'Brown moth',kind:'moth',color:'#b99070',truth:'not',f:[.65,.10,.48]},
{id:'blue',name:'Blue butterfly',kind:'butterfly',color:'#4d99e9',truth:'butterfly',f:[.62,0,.92]},
{id:'yellow',name:'Yellow butterfly',kind:'butterfly',color:'#f6d53e',truth:'butterfly',f:[.92,.42,.90]},
{id:'dragonfly',name:'Dragonfly',kind:'dragonfly',color:'#8acfd8',truth:'not',f:[.20,.30,.04]},
{id:'paleMoth',name:'Pale moth',kind:'moth',color:'#d5c7a8',truth:'not',f:[.88,.05,.52]},
{id:'gold',name:'Golden butterfly',kind:'butterfly',color:'#f8bb51',truth:'butterfly',f:[.72,.92,.88]},
{id:'testMoth',name:'Dusky moth',kind:'moth',color:'#ac9a88',truth:'not',f:[.67,.12,.55]},
{id:'pinkMoth',name:'Pink moth',kind:'moth',color:'#e99bb5',truth:'not',f:[.72,.65,.50]},
{id:'testPaleMoth',name:'Cream moth',kind:'moth',color:'#eee1b9',truth:'not',f:[.90,.08,.58]}
];
const FIRST=['orange','white','blue','yellow','dragonfly'];
const EXTRA=['moth','paleMoth','pinkMoth'];
const TEST=['gold','testMoth','testPaleMoth'];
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
function StoryScene({stage,round}){return <Forest><div className="pip-cloud-title">🌿 Train Pip! 🌿</div><div className="pip-story-bubble">{stage==='teach'?"Let's teach Pip to recognize butterflies! Label each picture.":stage==='improve'?"Pip needs more examples of moths. Can you help?":stage==='test'?"Let's see what Pip learned!":round===1?"Did Pip mistake a moth for a butterfly? Let's find out why.":"More examples can help Pip learn. AI can still make mistakes!"}</div><div className="pip-characters" aria-label="Lily and Pip"><div className="pip-lily"><div className="pip-hair"/><div className="pip-face"><span>● ◡ ●</span></div><div className="pip-body">✿</div><div className="pip-pack"/></div><div className="pip-robot"><div className="pip-antenna"/><div className="pip-robot-face">◡‿◡</div><div className="pip-robot-body">❧</div><div className="pip-robot-arm">🦋</div></div></div><div className="pip-scattered-photos">🦋 &nbsp; 🌼 &nbsp; 🪰</div></Forest>}
export default function Game({onComplete}){
 const [stage,setStage]=useState('teach');
 const [labels,setLabels]=useState({});
 const [training,setTraining]=useState([]);
 const [round,setRound]=useState(1);
 const [results,setResults]=useState([]);
 const [notice,setNotice]=useState('');
 const [before,setBefore]=useState(null);
 const ids=stage==='improve'?EXTRA:FIRST;
 const choose=(id,label)=>{setLabels(old=>({...old,[id]:label}));setNotice('')};
 const train=()=>{
  if(ids.some(id=>!labels[id])){setNotice('Label every picture as Butterfly or Not Butterfly before training.');return;}
  const batch=ids.map(id=>({id,f:get(id).f,label:labels[id]}));
  const next=stage==='improve'?[...training,...batch]:batch;
  if(!next.some(x=>x.label==='butterfly')||!next.some(x=>x.label==='not')){setNotice('Pip needs examples from both groups. Check your labels.');return;}
  setTraining(next);setStage('test');setNotice('Pip has learned from your labels. Now test Pip with new insects!');
 };
 const test=()=>{
  const next=TEST.map(id=>({...get(id),prediction:classify(training,get(id))}));
  setResults(next);setStage('results');
  const score=next.filter(x=>x.prediction===x.truth).length;
  if(round===1)setBefore(score);
  setNotice(next.every(x=>x.prediction===x.truth)?'All predictions were correct this time! AI can still make mistakes on other pictures.':round===1?'Pip made a mistake! Try adding examples of moths.':'Pip can still make mistakes. Try again with careful labels.');
  if(round===2)onComplete?.('chapter1');
 };
 const improve=()=>{setStage('improve');setLabels({});setRound(2);setNotice('Help Pip learn again with new pictures. Label each one!')};
 const reset=()=>{setStage('teach');setLabels({});setTraining([]);setRound(1);setResults([]);setBefore(null);setNotice('')};
 const step=stage==='teach'?1:round===1?2:3;
 return <section className="mini-game pip-picturebook-game" aria-label="Train Pip interactive machine learning activity">
  <div className="pip-story-panel"><StoryScene stage={stage} round={round}/></div>
  <div className="pip-play-panel"><Forest>
   <div className="pip-stepper" aria-label="Game progress"><span className={step===1?'active':''}>1 Teach Pip!</span><span className={step===2?'active':''}>2 Test Pip!</span><span className={step===3?'active':''}>3 Help Pip Learn Again!</span></div>
   <div className="pip-question">{stage==='teach'?'Step 1: Teach Pip! Choose Butterfly or Not Butterfly for every picture.':stage==='improve'?'Step 3: Add more examples! Label these new pictures.':stage==='test'?round===1?'Step 2: Test Pip with new insects!':'Test Pip again with the same test pictures.':'Look at Pip’s predictions. Did Pip get them right?'}</div>
   <div className="pip-wood-board"><div className="pip-clip"/><div className="pip-card-grid">{(stage==='teach'||stage==='improve'?ids:TEST).map(id=>{
    const item=get(id),result=results.find(x=>x.id===id);
    return <div className="pip-photo pip-labeled-card" key={id}><InsectArt item={item}/>
    {stage==='teach'||stage==='improve'?<div className="pip-label-choices">
      <button type="button" className={labels[id]==='butterfly'?'picked':''} aria-pressed={labels[id]==='butterfly'} onClick={()=>choose(id,'butterfly')}>🦋 Butterfly</button>
      <button type="button" className={labels[id]==='not'?'picked':''} aria-pressed={labels[id]==='not'} onClick={()=>choose(id,'not')}>✕ Not Butterfly</button>
     </div>:<div className="pip-prediction">{result?<><strong className={result.prediction===result.truth?'pip-correct':'pip-wrong'}>{result.prediction===result.truth?'✓':'✗'} Pip: {result.prediction==='butterfly'?'Butterfly':'Not Butterfly'}</strong><small>Actual: {result.kind==='moth'?'Moth':result.truth==='butterfly'?'Butterfly':'Not Butterfly'}</small></>:<span>New picture</span>}</div>}
    </div>})}</div></div>
   <div className="pip-actions">
    {(stage==='teach'||stage==='improve')?<><button type="button" className="pip-clear" onClick={()=>{setLabels({});setNotice('')}}>↻ Clear</button><button type="button" className="pip-train" onClick={train}>▶ {stage==='improve'?'Retrain Pip!':'Train Pip!'}</button><span className="pip-count">{ids.filter(id=>labels[id]).length}/{ids.length} labeled</span></>:
    stage==='test'?<button type="button" className="pip-train" onClick={test}>▶ Test Pip!</button>:
    <><button type="button" className="pip-clear" onClick={reset}>↻ Restart</button><button type="button" className="pip-train" onClick={round===1?improve:reset}>{round===1?'＋ Add Pictures & Retrain':'Play Again'}</button><span className="pip-count">{round===2&&before!==null?`${before}/${TEST.length} → `:''}{results.filter(x=>x.prediction===x.truth).length}/{results.length} correct</span></>}
   </div>
   <div className="pip-success" role="status" aria-live="polite"><span>{stage==='results'&&results.some(x=>x.prediction!==x.truth)?'!':'✓'}</span><span>{notice||(stage==='teach'?'Label all five insects to teach Pip.':stage==='improve'?'More varied examples may improve predictions.':'Pip learns from the examples you provide!')}</span></div>
  </Forest></div>
 </section>
}