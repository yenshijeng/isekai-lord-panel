let state=FKState.initial();
function render(){
document.getElementById("schedule").innerHTML=state.visitors.map(v=>`<p>${v.inXun} 旬後：${v.name} → ${v.target}</p>`).join("");
document.getElementById("relations").innerHTML=state.characters.map(c=>`<p>${c.name} 心防 ${c.guard}</p><div class="bar"><i style="width:${c.guard}%"></i></div><p class="muted">動搖 ${c.shake}</p><div class="bar shake"><i style="width:${c.shake}%"></i></div>`).join("");
document.getElementById("targets").innerHTML=state.targets.map(t=>`<p>${t.name} 心防 ${t.guard}・警戒 ${t.alert}</p>`).join("");
document.getElementById("stance").textContent=Object.entries(state.stance).map(([k,v])=>k+" "+v).join("、");
}
function minPanel(){if(window.parent!==window)parent.postMessage({lt:1,t:"min"},"*");}
window.addEventListener("message",function(e){const d=e.data;if(!d||d.lt!==1)return;
if(d.t==="events"){const evs=FKBridge.parse(d.text);if(evs){const r=FKEngine.validateEvents(evs,d.body||"");alert("事件入帳 "+r.ok.length+" 條，拒收 "+r.rejected.length+" 條");render();}}});
render();parent!==window&&parent.postMessage({lt:1,t:"ready"},"*");
