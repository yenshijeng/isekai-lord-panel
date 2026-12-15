(function(g){g.FKEngine={validateEvents:function(evs,body){var ok=[],rej=[];
var allow={bond:1,trust:1,guard:1,shake:1,visitor_announce:1,visitor_arrive:1,stance:1,raid:1,raid_result:1,revenge_announce:1,note:1,item:1,time:1,go:1,scene:1,npc:1};
(evs||[]).forEach(function(e){if(!allow[e.type])rej.push({e:e,why:"不在白名單"});
else if(e.quote&&body.indexOf(e.quote)===-1)rej.push({e:e,why:"quote 不在正文"});
else ok.push(e)});return{ok:ok,rejected:rej}}};})(window);
