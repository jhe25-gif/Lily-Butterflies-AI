import React,{useState} from 'react';
import './train-pip.css';
const ROOT='/game-assets/train_pip_assets_flat_upload/';
const data=[
{id:'orange',name:'Orange butterfly',file:'orange_butterfly.png',truth:'butterfly',f:[.8,.85,.9]},
{id:'blue',name:'Blue butterfly',file:'blue_butterfly.png',truth:'butterfly',f:[.2,.8,.9]},
{id:'white',name:'White butterfly',file:'realistic_style_insect_sheet.png',truth:'butterfly',f:[.05,.75,.87]},
{id:'brown',name:'Brown moth',file:'brown_moth.png',truth:'not',f:[.45,.4,.3]},
{id:'yellowMoth',name:'Yellow moth',file:'brown_moth.png',truth:'not',f:[.9,.55,.32]},
{id:'yellowButterfly',name:'Yellow butterfly',file:'orange_butterfly.png',truth:'butterfly',f:[.9,.55,.88]}
];
const initial=['orange','blue','white'],extra=['brown','yellowMoth'],tests=['yellowMoth','yellowButterfly'];
const get=id=>data.find(x=>x.id===id);
const predict=(examples,x)=>examples.map(e=>({label:e.label,d:e.f.reduce((s,n,i)=>s+(n-x.f[i])**2,0)})).sort((a,b)=>a.d-b.d)[0]?.label;
function Art({name,className=''}){return <img className={className} src={ROOT+name} alt="" draggable="false"/>}
function Insect({item}){return <div className="tp-insect"><Art name={item.file} className={'tp-insect-img '+(item.id==='white'?'tp-sheet':'')}/></div>}
export default function Game({onComplete}){
 const [stage,setStage]=useState('teach'),[pos,setPos]=useState(0),[examples,setExamples]=useState([]),[results,setResults]=useState([]),[message,setMessage]=useState('');
 const learning=stage==='teach'||stage==='improve',ids=stage==='teach'?initial:extra, insect=learning?get(ids[pos]):null;
 const add=(label)=>{if(label!==insect.truth){setMessage('Look closely! Try the other label.');return}setExamples(old=>[...old,{f:insect.f,label}]);setMessage('Great! Pip learned from your example.');if(pos===ids.length-1){setPos(0);setStage(stage==='teach'?'firstTest':'improvedTest')}else setPos(pos+1)};
 const runTest=()=>{const next=tests.map(id=>{const x=get(id);return {...x,prediction:predict(examples,x)}});setResults(next);setStage(stage==='firstTest'?'firstResults':'finalResults');if(stage==='improvedTest'&&next.every(x=>x.prediction===x.truth))onComplete?.('chapter1')};
 const restart=()=>{setStage('teach');setPos(0);setExamples([]);setResults([]);setMessage('')};
 const before=stage==='firstTest'||stage==='firstResults',after=stage==='improvedTest'||stage==='finalResults';
 const resultStage=stage==='firstResults'||stage==='finalResults';
 return <section className="mini-game pip-picturebook-game tp-game" aria-label="Train Pip interactive machine learning game">
 <div className="tp-scene"><Art name="garden_background_reference.jpg" className="tp-bg"/><div className="tp-scene-shade"/>
 <div className="tp-title">Train Pip! <span>🦋</span></div>
 <div className="tp-speech">{stage==='teach'?'Let’s teach Pip with butterfly pictures!':stage==='firstResults'?'Hmm… Pip is mixing up yellow moths and butterflies!':stage==='improve'?'Add moth pictures so Pip can learn the difference!':stage==='finalResults'?'Pip learned from your new examples!':'Can Pip tell a yellow moth from a yellow butterfly?'}</div>
 <div className="tp-cast"><Art name={stage==='finalResults'?'lily_happy.png':stage==='improve'?'lily_thinking.png':'lily_kneeling.png'} className="tp-character tp-lily"/><Art name={stage==='finalResults'?'pip_celebrate.png':stage==='improve'?'pip_thinking.png':'pip_pointing.png'} className="tp-character tp-pip"/></div>
 <div className="tp-learning">AI learns from examples. Different pictures help Pip make better predictions!</div></div>
 <div className="tp-work"><div className="tp-steps"><span className={stage==='teach'?'on':''}>1. Label</span><span className={before?'on':''}>2. Test</span><span className={stage==='improve'?'on':''}>3. Add moths</span><span className={after?'on':''}>4. Retest</span></div>
 <h3>{stage==='teach'?'Is this a butterfly?':stage==='improve'?'Teach Pip: Butterfly or Not Butterfly?':resultStage?'What did Pip predict?':'Test Pip with new pictures!'}</h3>
 <div className="tp-board">{learning?<><div className="tp-feature"><Insect item={insect}/><strong>{insect.name}</strong></div><div className="tp-buttons"><button onClick={()=>add('butterfly')}>🦋 Butterfly</button><button onClick={()=>add('not')}>✕ Not Butterfly</button></div></>:<div className="tp-tests">{tests.map(id=>{const x=get(id),r=results.find(v=>v.id===id);return <div className="tp-test" key={id}><Insect item={x}/><strong>{x.name}</strong>{r?<span className={r.prediction===r.truth?'good':'bad'}>{r.prediction===r.truth?'✓':'✕'} Pip: {r.prediction==='butterfly'?'Butterfly':'Not Butterfly'}</span>:<span>New picture</span>}</div>})}</div>}</div>
 <div className="tp-bottom">{learning?<span>Picture {pos+1} of {ids.length} · {examples.length} examples collected</span>:resultStage?<button onClick={()=>{if(stage==='firstResults'){setStage('improve');setResults([]);setMessage('')}else restart()}}>{stage==='firstResults'?'Add moth pictures →':'Play again ↻'}</button>:<button onClick={runTest}>▶ Test Pip!</button>}</div>
 <p className="tp-feedback" role="status" aria-live="polite">{resultStage?(stage==='firstResults'?'Pip needs more kinds of training pictures. Let’s add moths!':'Great work! More varied examples helped Pip distinguish moths and butterflies.'):message||(learning?'Choose the correct label to train Pip.':'Click Test Pip to check what it learned.')}</p>
 </div></section>
}