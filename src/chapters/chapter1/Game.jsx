import React,{useState} from 'react';

// Children train a real 1-nearest-neighbor classifier on simplified wing/color features.
// The drawings are distinct SVG insects; the model does not inspect pixels.
const INSECTS=[
{id:'orange',name:'Orange butterfly',kind:'butterfly',color:'#f9a52e',truth:'butterfly',f:[.65,1,.92]},
{id:'white',name:'White butterfly',kind:'butterfly',color:'#f8faf4',truth:'butterfly',f:[.95,0,.85]},
{id:'moth',name:'Brown moth',kind:'moth',color:'#b99070',truth:'not',f:[.45,.10,.22]},
{id:'blue',name:'Blue butterfly',kind:'butterfly',color:'#4d99e9',truth:'butterfly',f:[.62,0,.92]},
{id:'yellow',name:'Yellow butterfly',kind:'butterfly',color:'#f6d53e',truth:'butterfly',f:[.92,.42,.90]},
{id:'dragonfly',name:'Dragonfly',kind:'dragonfly',color:'#8acfd8',truth:'not',f:[.20,.30,.04]},
{id:'paleMoth',name:'Pale moth',kind:'moth',color:'#d5c7a8',truth:'not',f:[.88,.05,.22]},
{id:'gold',name:'Golden butterfly',kind:'butterfly',color:'#f8bb51',truth:'butterfly',f:[.72,.92,.88]}
];
const FIRST=['orange','white','moth','blue','yellow','dragonfly'];
const EXTRA=['paleMoth','gold'];
const TEST=['white','blue','paleMoth','dragonfly'];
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
const S={shell:{display:'grid',gridTemplateColumns:'minmax(0,1fr) minmax(0,1.08fr)',gap:12,width:'100%',height:'100%',maxHeight:'100%',fontFamily:'Trebuchet MS,Arial,sans-serif',color:'#1c3223'},scene:{position:'relative',borderRadius:20,background:'linear-gradient(160deg,#39cef2 0%,#9be9c5 50%,#4dbb69 100%)',overflow:'hidden',padding:'12px 16px',display:'flex',flexDirection:'column',justifyContent:'space-between',alignItems:'center',minHeight:0},board:{borderRadius:20,background:'linear-gradient(165deg,#48c9ed,#b2e7a5)',padding:'10px',display:'flex',flexDirection:'column',minHeight:0,overflow:'auto'},bubble:{background:'#fffef7',border:'3px solid #264333',borderRadius:36,padding:'10px 14px',textAlign:'center',fontSize:'clamp(13px,1.5vw,23px)',fontWeight:900,lineHeight:1.2},grid:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:7,background:'#f3bf7c',border:'7px solid #b97439',borderRadius:17,padding:8,boxShadow:'0 5px 0 #955a31'},card:{border:'3px solid #f7f3e9',background:'#fffdf1',borderRadius:12,padding:3,position:'relative',cursor:'pointer',minWidth:0},btn:{border:'3px solid #fff',background:'#ffe45c',borderRadius:35,fontSize:'clamp(12px,1.2vw,18px)',fontWeight:900,padding:'8px 15px',cursor:'pointer',boxShadow:'0 3px 0 #c99520'},small:{fontSize:'clamp(10px,.85vw,13px)',fontWeight:800,textAlign:'center',margin:'3px 0'}};
export default function Game({onComplete}){
 const [phase,setPhase]=useState('label'),[labels,setLabels]=useState({}),[training,setTraining]=useState([]),[round,setRound]=useState(0),[results,setResults]=useState([]),[message,setMessage]=useState('');
 const ids=phase==='add'?EXTRA:FIRST;
 const train=()=>{if(ids.some(id=>!labels[id])){setMessage('Choose Butterfly or Not Butterfly for every picture.');return}const next=[...(phase==='add'?training:[]),...ids.map(id=>({id,label:labels[id],f:get(id).f}))];if(!next.some(x=>x.label==='butterfly')||!next.some(x=>x.label==='not')){setMessage('Pip needs examples of both butterflies and other insects.');return}setTraining(next);setRound(phase==='add'?2:1);setPhase('test');setMessage('Pip has learned from your choices! Now test it.');};
 const test=()=>{const next=TEST.map(id=>({...get(id),prediction:classify(training,get(id))}));setResults(next);setPhase('results');setMessage(next.some(x=>x.prediction!==x.truth)?'Pip made a mistake. Try adding more examples!':'Great! Pip recognized every test picture.');if(round===2)onComplete?.('chapter1')};
 const reset=()=>{setPhase('label');setLabels({});setTraining([]);setRound(0);setResults([]);setMessage('')};
 return <section className="mini-game train-pip-illustrated" aria-label="Train Pip butterfly machine learning game" style={S.shell}>
 <div style={S.scene}>
 <div style={{fontSize:'clamp(21px,2.8vw,38px)',fontWeight:900,background:'#fff',borderRadius:50,padding:'4px 20px',textAlign:'center'}}>🌿 Train Pip! 🌿</div>
 <div style={S.bubble}>Let's teach Pip to recognize butterflies! Can you help choose pictures for training?</div>
 <div style={{fontSize:'clamp(55px,7vw,105px)',lineHeight:1,textAlign:'center',filter:'drop-shadow(0 6px 3px #398f62)'}}>👧🏻 🤖</div>
 <div style={{background:'#fff8df',borderRadius:18,padding:8,fontSize:'clamp(10px,.95vw,15px)',textAlign:'center',fontWeight:700}}>Look closely! Butterflies, moths, and dragonflies are different insects.</div>
 </div>
 <div style={S.board}>
 <div style={{...S.bubble,fontSize:'clamp(13px,1.5vw,21px)',marginBottom:8}}>{phase==='label'?'Pick pictures to train Pip. Which ones are butterflies?':phase==='add'?'Give Pip more examples!':phase==='test'?'What will Pip predict?':'Did Pip get them right?'}</div>
 {(phase==='label'||phase==='add')?<div style={S.grid}>{ids.map(id=>{const item=get(id);const label=labels[id];return <div key={id} style={{...S.card,borderColor:label?'#1889dc':'#fff'}}><InsectArt item={item}/><div style={S.small}>{item.name}</div><div style={{display:'flex',gap:3,flexWrap:'wrap',justifyContent:'center'}}>{[['butterfly','🦋 Butterfly'],['not','✕ Not Butterfly']].map(([v,name])=><button key={v} type="button" aria-pressed={label===v} onClick={()=>{setLabels(old=>({...old,[id]:v}));setMessage('')}} style={{border:'1px solid #79aa8a',borderRadius:12,background:label===v?'#8dd6ff':'#fff',fontSize:'clamp(8px,.65vw,11px)',fontWeight:800,padding:'4px 5px',cursor:'pointer'}}>{name}</button>)}</div></div>})}</div>:<div style={{...S.grid,gridTemplateColumns:'repeat(2,minmax(0,1fr))'}}>{(phase==='test'?TEST.map(get):results).map(item=><div key={item.id} style={S.card}><InsectArt item={item}/><div style={S.small}>{item.name}</div>{phase==='results'&&<div style={{...S.small,color:item.prediction===item.truth?'#137a3a':'#ae3030'}}>Pip: {item.prediction==='butterfly'?'Butterfly':'Not Butterfly'} {item.prediction===item.truth?'✓':'✗'}</div>}</div>)}</div>}
 <div style={{display:'flex',gap:8,justifyContent:'center',alignItems:'center',marginTop:9,flexWrap:'wrap'}}>
 {(phase==='label'||phase==='add')&&<><button type="button" style={{...S.btn,background:'#fff'}} onClick={()=>{setLabels({});setMessage('')}}>↻ Clear</button><button type="button" style={S.btn} onClick={train}>▶ {phase==='add'?'Retrain Pip!':'Train Pip!'}</button><span style={S.small}>{ids.filter(id=>labels[id]).length} labeled</span></>}
 {phase==='test'&&<button type="button" style={S.btn} onClick={test}>🔎 Test Pip!</button>}
 {phase==='results'&&<><span style={S.small}>Score: {results.filter(x=>x.prediction===x.truth).length}/{results.length}</span>{round===1?<button type="button" style={S.btn} onClick={()=>{setPhase('add');setMessage('Add two new examples and retrain Pip.')}}>＋ Add Pictures</button>:<button type="button" style={S.btn} onClick={reset}>↻ Play Again</button>}</>}
 </div>
 <p role="status" aria-live="polite" style={{...S.small,background:'#fffef3',padding:'7px 10px',borderRadius:16,marginTop:8}}>{message||'Pip learns from the labels you choose. You can test and retrain it!'}</p>
 <p style={{fontSize:10,textAlign:'center',margin:0}}>Real 1-NN learning on simplified features; not pixel-based image recognition.</p>
 </div>
 </section>
}