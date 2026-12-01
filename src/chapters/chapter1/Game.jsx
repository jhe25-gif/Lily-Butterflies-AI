import React,{useState} from 'react';
import './train-pip.css';
// Genuine supervised 1-nearest-neighbor learning from the reader's labels.
// Features are illustrative numerical descriptors, not extracted from pixels.
const INSECTS=[
{id:'yellowMoth',name:'Yellow moth',kind:'moth',color:'#f6d53e',truth:'not',f:[.92,.42,.48]},
{id:'greenMoth',name:'Green moth',kind:'moth',color:'#9bd38a',truth:'not',f:[.75,.25,.48]},
{id:'goldMoth',name:'Golden moth',kind:'moth',color:'#eeb94d',truth:'not',f:[.82,.55,.50]},
{id:'testYellowMoth',name:'Yellow moth',kind:'moth',color:'#f6d53e',truth:'not',f:[.90,.43,.51]},
{id:'testYellowButterfly',name:'Yellow butterfly',kind:'butterfly',color:'#f6d53e',truth:'butterfly',f:[.90,.43,.88]},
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
const EXTRA=['moth','paleMoth','pinkMoth','yellowMoth','greenMoth','goldMoth'];
const TEST=['testYellowMoth','testYellowButterfly'];
const get=id=>INSECTS.find(i=>i.id===id);
const classify=(training,item)=>training.map(t=>({label:t.label,d:Math.sqrt(t.f.reduce((s,n,i)=>s+(n-item.f[i])**2,0))})).sort((a,b)=>a.d-b.d)[0]?.label;
function InsectArt({item}){
 const butterfly=item.kind==='butterfly',moth=item.kind==='moth';
 return <svg viewBox="0 0 180 130" role="img" aria-label={item.name} className="pip-insect-svg">
 <defs><radialGradient id={'wing-'+item.id}><stop stopColor="#fff9c9"/><stop offset="1" stopColor={item.color}/></radialGradient></defs>
 <rect width="180" height="130" rx="12" fill="#74b66a"/><path d="M0 108Q35 62 75 106T180 90V130H0Z" fill="#4e9d59"/><circle cx="22" cy="25" r="9" fill="#f5d956"/><circle cx="153" cy="108" r="8" fill="#ffdedc"/><path d="M0 22Q35 30 65 0M125 0Q146 29 180 24" fill="none" stroke="#368c45" strokeWidth="11"/>
 {butterfly?<g stroke="#4b392a" strokeWidth="3"><path d="M88 64C43 4 19 23 29 65C35 87 67 80 88 70Z" fill={'url(#wing-'+item.id+')'}/><path d="M92 64C137 4 161 23 151 65C145 87 113 80 92 70Z" fill={'url(#wing-'+item.id+')'}/><path d="M88 68C45 75 40 110 72 106L90 79Z" fill={item.color}/><path d="M92 68C135 75 140 110 108 106L90 79Z" fill={item.color}/><path d="M44 48L63 62M136 48L117 62" stroke="#fff7da" strokeWidth="5"/></g>:moth?<g stroke="#715642" strokeWidth="3"><path d="M88 67C53 12 17 37 25 78C35 105 70 91 89 78Z" fill={item.color}/><path d="M92 67C127 12 163 37 155 78C145 105 110 91 91 78Z" fill={item.color}/><circle cx="51" cy="68" r="12" fill="#e9cf9b" stroke="#765b43"/><circle cx="129" cy="68" r="12" fill="#e9cf9b" stroke="#765b43"/><circle cx="51" cy="68" r="5" fill="#765b43"/><circle cx="129" cy="68" r="5" fill="#765b43"/></g>:<g stroke="#528d8d" strokeWidth="2"><ellipse cx="64" cy="45" rx="37" ry="12" transform="rotate(-25 64 45)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="116" cy="45" rx="37" ry="12" transform="rotate(25 116 45)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="64" cy="80" rx="37" ry="12" transform="rotate(25 64 80)" fill="#d9f7f0" fillOpacity=".9"/><ellipse cx="116" cy="80" rx="37" ry="12" transform="rotate(-25 116 80)" fill="#d9f7f0" fillOpacity=".9"/><path d="M90 40V119" stroke="#9d713a" strokeWidth="8"/></g>}
 <ellipse cx="90" cy="70" rx={moth?10:6} ry="24" fill="#66412f"/><circle cx="90" cy="47" r="7" fill="#795039"/><path d="M87 45Q75 30 72 32M93 45Q105 30 108 32" stroke="#513829" strokeWidth="2" fill="none"/></svg>;
}

function Forest({children}){return <div className="pip-forest"><span className="pip-canopy pip-canopy-a"/><span className="pip-canopy pip-canopy-b"/><span className="pip-flower pip-flower-a">🌺</span><span className="pip-flower pip-flower-b">🌼</span><span className="pip-flower pip-flower-c">🌸</span>{children}</div>}
function StoryScene({stage,round}){return <Forest><div className="pip-cloud-title">🌿 Train Pip! 🌿</div><div className="pip-story-bubble">{stage==='teach'||stage==='trainFirst'?"Let's teach Pip what butterflies look like!":stage==='improve'||stage==='trainMore'?"These are moths, not butterflies. Let's show Pip more examples!":stage==='test'?"Both insects are yellow. Can Pip tell them apart?":"Color is not the only clue. More examples can help AI learn!"}</div><div className="pip-characters" aria-label="Lily and Pip"><div className="pip-lily"><div className="pip-hair"/><div className="pip-face"><span>● ◡ ●</span></div><div className="pip-body">✿</div><div className="pip-pack"/></div><div className="pip-robot"><div className="pip-antenna"/><div className="pip-robot-face">◡‿◡</div><div className="pip-robot-body">❧</div><div className="pip-robot-arm">🦋</div></div></div><div className="pip-scattered-photos">🦋 &nbsp; 🌼 &nbsp; 🪰</div></Forest>}
export default function Game({onComplete}){
 const [stage,setStage]=useState('teach'),[index,setIndex]=useState(0),[training,setTraining]=useState([]),[results,setResults]=useState([]),[notice,setNotice]=useState('');
 const learning=stage==='teach'||stage==='improve',ids=stage==='teach'?FIRST:EXTRA,item=learning?get(ids[index]):null,step=stage==='teach'||stage==='trainFirst'?1:stage==='improve'||stage==='trainMore'?2:3;
 const label=value=>{setTraining(old=>[...old,{id:item.id,f:item.f,label:value}]);setNotice('');if(index+1<ids.length)setIndex(index+1);else{setIndex(0);setStage(stage==='teach'?'trainFirst':'trainMore');}};
 const train=()=>{setStage(stage==='trainFirst'?'improve':'test');};
 const ready=stage==='trainFirst'||stage==='trainMore';
 const test=()=>{const next=TEST.map(id=>({...get(id),prediction:classify(training,get(id))}));setResults(next);setStage('results');onComplete?.('chapter1');};
 const reset=()=>{setStage('teach');setIndex(0);setTraining([]);setResults([]);setNotice('');};
 return <section className="mini-game pip-picturebook-game" aria-label="Train Pip">
 <div className="pip-story-panel"><StoryScene stage={stage}/></div><div className="pip-play-panel"><Forest>
 <div className="pip-stepper">{['Teach Pip!','Add Moths!','Test Pip!'].map((name,i)=><span key={name} className={step===i+1?'active':''}>{i+1} {name}</span>)}</div>
 <div className="pip-question">{ready?'Your training examples are ready!':stage==='teach'?'Is this a butterfly?':stage==='improve'?'Teach Pip about moths!':stage==='test'?'Can Pip tell these yellow insects apart?':'Look at Pip’s predictions!'}</div>
 <div className="pip-wood-board"><div className="pip-clip"/><div className="pip-card-grid" style={{gridTemplateColumns:learning?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',gridTemplateRows:'minmax(0,1fr)'}}>
 {ready?<div style={{gridColumn:'1 / -1',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:'#fff4d3',borderRadius:12,padding:12,color:'#49351e'}}><strong>{training.length} training pictures</strong><p>Butterfly: {training.filter(x=>x.label==='butterfly').length}</p><p>Not Butterfly: {training.filter(x=>x.label==='not').length}</p><p>Pip learns from the labels you choose.</p></div>:learning?<div className="pip-photo pip-labeled-card" key={item.id}><InsectArt item={item}/><div className="pip-label-choices" style={{flexBasis:'23%'}}><button type="button" onClick={()=>label('butterfly')}>🦋 Butterfly</button><button type="button" onClick={()=>label('not')}>Not Butterfly</button></div></div>:TEST.map(id=>{const insect=get(id),result=results.find(x=>x.id===id);return <div className="pip-photo pip-labeled-card" key={id}><InsectArt item={insect}/><div className="pip-prediction">{result?<><strong className={result.prediction===result.truth?'pip-correct':'pip-wrong'}>{result.prediction===result.truth?'✓':'✗'} Pip: {result.prediction==='butterfly'?'Butterfly':'Not Butterfly'}</strong><small>Actual: {insect.name}</small></>:<span>New picture</span>}</div></div>})}
 </div></div><div className="pip-actions">{ready?<button type="button" className="pip-train" onClick={train}>{stage==='trainFirst'?'Train Pip!':'Train Pip Again!'}</button>:learning?<><span className="pip-count">Picture {index+1} of {ids.length}</span><span className="pip-count">{training.length} examples collected</span></>:<button type="button" className="pip-train" onClick={stage==='test'?test:reset}>{stage==='test'?'▶ Test Pip!':'Play Again'}</button>}</div>
 <div className="pip-success" role="status" aria-live="polite"><span>{notice?'!':'✓'}</span><span>{notice||(ready?'Your choices shape what Pip learns.':stage==='teach'?'Choose a label to teach Pip.':stage==='improve'?'Add each moth to Pip’s training examples.':stage==='test'?'Pip has learned from your examples.':results.every(x=>x.prediction===x.truth)?'Great job! Pip can tell these two insects apart.':'AI can make mistakes. Try again!')}</span></div>
 </Forest></div></section>
}
