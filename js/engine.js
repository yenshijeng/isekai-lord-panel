(function(g){
function clamp(v){return Math.max(0,Math.min(100,Math.round(v)));}
function delta(e,def){var d=Number(e&&e.delta);if(!isFinite(d))d=(def==null?1:def);return Math.max(-10,Math.min(10,d));}
function find(list,name){return (list||[]).filter(function(x){return x.name===name;})[0]||null;}
g.FKEngine={
validateEvents:function(evs,body){var ok=[],rej=[];
var allow={bond:1,trust:1,guard:1,shake:1,visitor_announce:1,visitor_arrive:1,stance:1,raid:1,raid_result:1,revenge_announce:1,note:1,item:1,time:1,go:1,scene:1,npc:1};
(evs||[]).forEach(function(e){if(!e||!allow[e.type])rej.push({e:e,why:"不在白名單"});
else if(e.quote&&String(body||"").indexOf(e.quote)===-1)rej.push({e:e,why:"quote 不在正文"});
else ok.push(e)});return{ok:ok,rejected:rej}},
applyEvents:function(state,evs,body){
var r=g.FKEngine.validateEvents(evs,body),applied=[];
state.log=state.log||[];state.items=state.items||[];
r.ok.forEach(function(e){
var c=find(state.characters,e.target),t=find(state.targets,e.target),d=delta(e),done=true;
switch(e.type){
case "bond": if(c)c.favor=clamp((c.favor||0)+d);else done=false;break;
case "trust": if(c)c.trust=clamp((c.trust||0)+d);else done=false;break;
case "guard": if(c)c.guard=clamp(c.guard+d);else if(t)t.guard=clamp(t.guard+d);else done=false;break;
case "shake": if(c)c.shake=clamp(c.shake+d);else done=false;break;
case "stance": var s=e.stance||e.value||e.target;if(s&&state.stance.hasOwnProperty(s))state.stance[s]++;else done=false;break;
case "visitor_announce": if(e.target&&!find(state.visitors,e.target))state.visitors.push({name:e.target,target:e.to||e.goal||"全領地",inXun:Math.max(0,Number(e.inXun)||1)});else if(!e.target)done=false;break;
case "visitor_arrive": var v=find(state.visitors,e.target);if(v)v.inXun=0;else if(e.target)state.visitors.push({name:e.target,target:e.to||e.goal||"全領地",inXun:0});else done=false;break;
case "raid": if(t)t.alert=clamp(t.alert+Math.abs(delta(e,5)));else done=false;break;
case "raid_result": if(t){t.guard=clamp(t.guard+d);if(isFinite(Number(e.alert)))t.alert=clamp(t.alert+Number(e.alert));}else done=false;break;
case "revenge_announce": if(t)t.alert=clamp(t.alert+Math.abs(delta(e,5)));state.log.push({type:e.type,target:e.target||"",text:e.text||e.quote||""});break;
case "item": if(e.target||e.name)state.items.push(e.target||e.name);else done=false;break;
default: state.log.push({type:e.type,target:e.target||"",text:e.text||e.quote||""});
}
if(done)applied.push(e);else r.rejected.push({e:e,why:"找不到對象"});
});
return{ok:applied,rejected:r.rejected,applied:applied.length};
},
actionKinds:["遠征","經營","陪伴","調查","介入"],
ensureActions:function(state){
if(!isFinite(Number(state.actionPoints)))state.actionPoints=3;
state.actionPoints=Math.max(0,Math.min(3,Math.round(state.actionPoints)));
if(!Array.isArray(state.actionsThisXun))state.actionsThisXun=[];
return state.actionPoints;},
spendAction:function(state,kind){
g.FKEngine.ensureActions(state);
if(g.FKEngine.actionKinds.indexOf(kind)===-1)return{ok:false,why:"未知行動",left:state.actionPoints};
if(state.actionPoints<=0)return{ok:false,why:"本旬行動點已用完",left:0};
state.actionPoints--;state.actionsThisXun.push(kind);
return{ok:true,kind:kind,left:state.actionPoints,used:state.actionsThisXun.slice()};},
advanceXun:function(state){
g.FKEngine.ensureActions(state);
var spent=state.actionsThisXun.slice(),wasted=state.actionPoints;
state.actionPoints=3;state.actionsThisXun=[];
state.date=state.date||{year:1,month:1,xun:1};
state.date.xun++;if(state.date.xun>3){state.date.xun=1;state.date.month++;}
if(state.date.month>12){state.date.month=1;state.date.year++;}
var arrived=[];
(state.visitors||[]).forEach(function(v){if(v.inXun>0){v.inXun--;if(v.inXun===0)arrived.push(v.name);}});
return{date:state.date,arrived:arrived,spentActions:spent,wastedPoints:wasted};
},
summary:function(state){
g.FKEngine.ensureActions(state);
return{setup:state.setup||null,date:state.date,actionPoints:state.actionPoints,actionsThisXun:state.actionsThisXun.slice(),
visitors:(state.visitors||[]).map(function(v){return{name:v.name,target:v.target,inXun:v.inXun};}),
characters:(state.characters||[]).map(function(c){return{name:c.name,favor:c.favor,trust:c.trust,guard:c.guard,shake:c.shake};}),
targets:(state.targets||[]).map(function(t){return{name:t.name,guard:t.guard,alert:t.alert};}),
stance:state.stance};
}};
})(window);
