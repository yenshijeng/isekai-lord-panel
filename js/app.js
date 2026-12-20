let state=FKState.initial();
try{const saved=JSON.parse(localStorage.getItem("fangke-state-v1")||"null");if(saved&&saved.characters&&saved.visitors)state=saved;}catch(e){}
function saveState(){try{localStorage.setItem("fangke-state-v1",JSON.stringify(state));}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function avatar(name,size){var u=(window.FKImg&&FKImg.npc[name])||'';size=size||42;var img=u?`<img src="${u}" alt="" onerror="this.remove()">`:'';return `<span class="ava" style="width:${size}px;height:${size}px">${esc(String(name||'?').slice(0,1))}${img}</span>`;}
function sendToChat(tag,inst){if(window.parent===window){alert("目前不在聊天視窗內，無法送出。");return;}
parent.postMessage({lt:1,t:"fill",send:true,text:FKBridge.buildMessage(tag,inst,FKEngine.summary(state))},"*");}
function submitSetup(){
const territory=document.getElementById("fk-territory").value.trim()||"灰燼邊境領";
const lord=document.getElementById("fk-lord").value.trim();
if(!lord){alert("請填領主名。");return;}
state.setup={territory:territory,lord:lord,origin:document.getElementById("fk-origin").value,difficulty:document.getElementById("fk-difficulty").value};
saveState();render();
sendToChat("開局","領地「"+territory+"」，領主「"+lord+"」，出身："+state.setup.origin+"，難度："+state.setup.difficulty+"。請依此寫開場，五位角色晨間日常，第一封訪客書信在開場末尾送達。");}
function doAction(kind){
if(window.parent===window){alert("目前不在聊天視窗內，無法送出行動。");return;}
const r=FKEngine.spendAction(state,kind);
if(!r.ok){alert(r.why+"，請推進一旬。");return;}
saveState();render();
sendToChat("行動","本旬行動："+kind+"（已用 "+r.used.join("、")+"，剩餘 "+r.left+" 點）。請演出這個行動的場景，不要推進日期、不要改變訪客倒數；數值變化照常以 fangke/v1 事件區塊回報。");}
function advanceXun(){
const r=FKEngine.advanceXun(state);saveState();render();
const arrived=r.arrived.length?("本旬登門："+r.arrived.join("、")+"。"):"本旬無新訪客登門。";
const spent=r.spentActions.length?("上旬行動："+r.spentActions.join("、")+"。"):"上旬未使用行動。";
const wasted=r.wastedPoints?("未用完的 "+r.wastedPoints+" 點行動作廢。"):"";
sendToChat("推進一旬","時間推進至第"+r.date.year+"年"+r.date.month+"月第"+r.date.xun+"旬，行動點回復 3 點。"+spent+wasted+arrived+"請依面板排程演出本旬，倒數中的訪客不要提前出場。");}
function resetGame(){
if(!confirm("確定要清除存檔、重新開局？目前的數值與排程會全部歸零。"))return;
try{localStorage.removeItem("fangke-state-v1");}catch(e){}
state=FKState.initial();render();}
function renderControls(){
let box=document.getElementById("fk-controls");
if(!box){box=document.createElement("section");box.className="card";box.id="fk-controls";
const main=document.querySelector("main");main.insertBefore(box,main.firstChild);}
if(!state.setup){
box.innerHTML=`<h2>領地設定</h2>
<p><label>領地名 <input id="fk-territory" value="灰燼邊境領" maxlength="20"></label></p>
<p><label>領主名 <input id="fk-lord" placeholder="你的名字" maxlength="20"></label></p>
<p><label>出身 <select id="fk-origin"><option>穿越者</option><option>繼承者</option><option>傭兵出身</option></select></label>
<label>難度 <select id="fk-difficulty"><option>簡單</option><option selected>普通</option><option>困難</option></select></label></p>
<p><button class="chip" onclick="submitSetup()">送出開局</button></p>`;
}else{
const d=state.date||{year:1,month:1,xun:1};
const ap=FKEngine.ensureActions(state);
const dots="●".repeat(ap)+"○".repeat(3-ap);
const used=state.actionsThisXun.length?("已用："+state.actionsThisXun.join("、")):"尚未行動";
box.innerHTML=`<h2>${esc(state.setup.territory)}・領主 ${esc(state.setup.lord)}</h2>
<p class="muted">第 ${d.year} 年 ${d.month} 月第 ${d.xun} 旬・${esc(state.setup.origin)}・${esc(state.setup.difficulty)}</p>
<p>本旬行動點 <span class="dots">${dots}</span>（${ap}/3）<span class="muted"> ${esc(used)}</span></p>
<p>${FKEngine.actionKinds.map(k=>`<button class="chip" onclick="doAction('${k}')"${ap<=0?" disabled":""}>${k}</button>`).join(" ")}</p>
<p><button class="chip" onclick="advanceXun()">推進一旬</button>
<button class="chip" onclick="resetGame()">重新開局</button></p>`;
}}
function render(){
renderControls();
document.getElementById("heroines").innerHTML=state.characters.map(c=>`<div class="heroine">${avatar(c.name,52)}<div>${esc(c.name)}</div><div class="muted">心防${c.guard}・動搖${c.shake}</div></div>`).join("");
document.getElementById("schedule").innerHTML=state.visitors.map(v=>`<div class="row">${avatar(v.name,42)}<div class="row-main"><b>${esc(v.name)}</b><div class="muted">目標：${esc(v.target)}</div></div><span class="badge${v.inXun>0?"":" arrived"}">${v.inXun>0?v.inXun+" 旬後":"已登門"}</span></div>`).join("");
document.getElementById("relations").innerHTML=state.characters.map(c=>`<div class="row">${avatar(c.name,42)}<div class="row-main"><b>${esc(c.name)}</b> <span class="muted">好感 ${c.favor==null?20:c.favor}・信賴 ${c.trust==null?20:c.trust}</span><div class="bar-label"><span>心防</span><span>${c.guard}</span></div><div class="bar"><i style="width:${c.guard}%"></i></div><div class="bar-label"><span>動搖</span><span>${c.shake}</span></div><div class="bar shake"><i style="width:${c.shake}%"></i></div></div></div>`).join("");
document.getElementById("targets").innerHTML=state.targets.map(t=>`<div class="row">${avatar(t.name,42)}<div class="row-main"><b>${esc(t.name)}</b><div class="muted">心防 ${t.guard}・警戒 ${t.alert}</div></div></div>`).join("");
document.getElementById("stance").textContent=Object.entries(state.stance).map(([k,v])=>k+" "+v).join("、")||"尚未記錄立場。";
}
function minPanel(){if(window.parent!==window)parent.postMessage({lt:1,t:"min"},"*");}
function blockKey(text){let h=5381;const t=String(text||"");for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)+":"+t.length;}
window.addEventListener("message",function(e){const d=e.data;if(!d||d.lt!==1)return;
if(d.t==="events"){const evs=FKBridge.parse(d.text);if(evs){state.seenBlocks=state.seenBlocks||[];const k=blockKey(d.text);if(state.seenBlocks.indexOf(k)!==-1)return;state.seenBlocks.push(k);if(state.seenBlocks.length>500)state.seenBlocks=state.seenBlocks.slice(-500);const r=FKEngine.applyEvents(state,evs,d.body||"");saveState();render();}}});
render();parent!==window&&parent.postMessage({lt:1,t:"ready"},"*");
