const $=id=>document.getElementById(id);
let phase="focus",remaining=25*60,timer=null,session=1;
let stats;try{stats=JSON.parse(localStorage.getItem("pomodoro-stats")||'{"done":0,"mins":0}');}catch(e){stats={done:0,mins:0};}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function render(){$("time").textContent=fmt(remaining);$("phase").textContent=phase==="focus"?"Focus":(phase==="long"?"Long Break":"Break");
 $("session").textContent="Session "+session+($("task").value?" · "+$("task").value:"");
 $("circle").className="circle"+(phase==="focus"?"":" break");$("done").textContent=stats.done;$("mins").textContent=stats.mins;
 document.title=fmt(remaining)+" — Pomodoro";}
function chime(){try{const ctx=new (window.AudioContext||window.webkitAudioContext)();[880,660,880].forEach((f,i)=>{
 const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.connect(g);g.connect(ctx.destination);
 g.gain.setValueAtTime(.18,ctx.currentTime+i*.22);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.22+.2);
 o.start(ctx.currentTime+i*.22);o.stop(ctx.currentTime+i*.22+.22);});}catch(e){}}
function durations(){return{focus:Math.max(1,+$("focusMin").value||25),brk:Math.max(1,+$("breakMin").value||5),long:Math.max(1,+$("longMin").value||15)};}
function nextPhase(){chime();const d=durations();
 if(phase==="focus"){stats.done++;stats.mins+=d.focus;localStorage.setItem("pomodoro-stats",JSON.stringify(stats));
  if(session%4===0){phase="long";remaining=d.long*60;}else{phase="break";remaining=d.brk*60;}}
 else{session++;phase="focus";remaining=d.focus*60;}
 $("msg").textContent=phase==="focus"?"Break over. Focus time.":"Session complete. Take a break.";render();}
function tick(){remaining--;if(remaining<0){nextPhase();return;}render();}
$("start").onclick=()=>{if(timer)return;timer=setInterval(tick,1000);$("msg").textContent="Running.";};
$("pause").onclick=()=>{clearInterval(timer);timer=null;$("msg").textContent="Paused.";};
$("reset").onclick=()=>{clearInterval(timer);timer=null;phase="focus";session=1;remaining=durations().focus*60;render();};
$("skip").onclick=()=>{nextPhase();};
$("apply").onclick=()=>{clearInterval(timer);timer=null;phase="focus";remaining=durations().focus*60;$("msg").textContent="Durations applied.";render();};
$("task").oninput=render;
$("clearStats").onclick=()=>{stats={done:0,mins:0};localStorage.removeItem("pomodoro-stats");render();};
render();
