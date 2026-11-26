import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {parse,commands,boot,fixture} from './commands.js';
import './style.css';

function App(){
 const [lines,setLines]=useState([]),[input,setInput]=useState(''),[result,setResult]=useState(null),[busy,setBusy]=useState(false),[mode,setMode]=useState('ready');
 const logRef=useRef(null),timer=useRef(null);
 const add=(entries)=>setLines(prev=>[...prev,...entries].slice(-140));
 useEffect(()=>{let i=0; const id=setInterval(()=>{if(i===boot.length){clearInterval(id);return;}const line=boot[i++];add([line]);},170);return()=>{clearInterval(id);clearTimeout(timer.current);};},[]);
 useEffect(()=>{if(logRef.current)logRef.current.scrollTop=logRef.current.scrollHeight;},[lines]);
 async function execute(raw){
  if(busy)return;const cmd=parse(raw);setInput('');
  if(cmd==='clear'){setLines([]);return;}
  add([['CMD','sparrow@nexus:~$ '+raw]]);
  if(!cmd){add([['ERR','Command not allowed. Type help.']]);return;}
  if(cmd==='help'){add([['INFO',commands.join('  |  ')]]);return;}
  if(cmd==='status'){add([['INFO','Mode: '+mode+' | External actions: 0']]);return;}
  if(cmd==='run'){
   setBusy(true);let data;try{
    const response=await fetch('/api/demo',{signal:AbortSignal.timeout(2000)});
    if(!response.ok)throw Error('API unavailable');
    data=await response.json();
    if(data.schema!=='nexus.demo.v1'||!Array.isArray(data.events)||!Array.isArray(data.memory))throw Error('Invalid response');
    setMode('local API');
   }catch{data=fixture;setMode('offline fixture');}
   setResult(data);add([['INFO',data.mode==='offline_fixture'?'Offline fixture — no API connected':'Local API — deterministic demonstration']]);
   let i=0;const show=()=>{if(i>=data.events.length){setBusy(false);return;}const e=data.events[i++];add([[e.status==='repair'?'WARN':'OK',e.stage+' :: '+e.detail]]);timer.current=setTimeout(show,300);};show();return;
  }
  if(!result){add([['INFO','Run the demonstration first.']]);return;}
  if(cmd==='memory')add(result.memory.map(m=>['MEM',m.tier.toUpperCase()+' / '+m.text]));
  if(cmd==='audit')add([['AUDIT','Validation: '+(result.validated?'pass':'fail')+' | Review required: '+result.review_required],['AUDIT',result.digest?'SHA-256: '+result.digest:'Offline fixture — no API digest']]);
 }
 return <main className="shell">
 <header className="top"><div className="brand"><span className="glyph">NX</span><div><strong>MEGANX <em>/</em> NEXUS</strong><small>SPARROW CONSOLE · 0.2</small></div></div><span className="status"><i/> {mode.toUpperCase()}</span></header>
 <section className="hero"><div><p className="eyebrow">SYSTEM / AGENT ORCHESTRATION</p><h1>Nexus<span>.</span> <br/>Command Center</h1><p>December 2025 heritage · deterministic agent workflow demo</p></div><div className="seal"><span>NX</span><small>EST. 2025</small></div></section>
 <section className="metrics"><div><small>WORKFLOW</small><b>PCRV</b></div><div><small>VALIDATION</small><b>{result?(result.validated?'PASS':'FAIL'):'STANDBY'}</b></div><div><small>EXTERNAL ACTIONS</small><b>0</b></div><div><small>MEMORY</small><b>{result?result.memory.length:'—'} / 3</b></div></section>
 <div className="layout"><section className="terminal"><div className="bar"><span><i/><i/><i/></span><strong>sparrow@nexus:~</strong><small>LOCAL DEMO</small></div><div ref={logRef} className="logs" role="log" aria-live="polite">{lines.map(([tag,detail],i)=><div className="line" key={i}><span className={'tag '+tag.toLowerCase()}>[{tag}]</span><span>{detail}</span></div>)}</div><form onSubmit={e=>{e.preventDefault();execute(input);}}><label htmlFor="command">❯</label><input id="command" value={input} onChange={e=>setInput(e.target.value)} placeholder="type a command..." autoComplete="off" disabled={busy}/><button disabled={busy} type="submit">ENTER</button></form><div className="shortcuts">{commands.map(c=><button disabled={busy} onClick={()=>execute(c)} key={c}>{c}</button>)}</div></section>
 <aside><div className="panel"><p className="eyebrow">01 / PIPELINE</p>{['PLAN','CRITIC','REPAIR','VALIDATE'].map((stage,i)=><div className="stage" key={stage}><span className="node">{String(i+1).padStart(2,'0')}</span><strong>{stage}</strong><small>{result?.events[i]?.status??'idle'}</small></div>)}</div><div className="panel"><p className="eyebrow">02 / MEMORY TIERS</p>{['hot','warm','cold'].map(t=><div className="memory" key={t}><strong>{t.toUpperCase()}</strong><span>{result?.memory.find(m=>m.tier===t)?.text??'awaiting demo'}</span></div>)}</div><div className="notice">Human review required. No shell commands, personal files or external actions.</div></aside></div>
 <footer><span>MEGANX / SPARROW · RESEARCH DEMO</span><span>2025 → 2026</span></footer>
 </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
