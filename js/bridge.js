(function(g){g.FKBridge={buildMessage:function(tag,inst,summary){return"【"+tag+"】"+inst+"\n[[FK]]"+JSON.stringify(summary)+"[[/FK]]\n（以上是面板狀態，請照抄數字不要自行計算；演出後在文末附 fangke/v1 事件區塊。）"},
parse:function(text){var m=String(text).match(/\{[\s\S]*"protocol"\s*:\s*"fangke\/v1"[\s\S]*\}/);if(!m)return null;
try{var j=JSON.parse(m[0]);return j.events||[]}catch(e){return null}}};})(window);
