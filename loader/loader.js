/* 專屬 loader：[[FK_PANEL]] 觸發，全屏 iframe + 懸浮鈕，fill 送出後收起，掃 fangke 事件 */
(function(){if(window.FK)return;var PANEL='https://yenshijeng.github.io/isekai-lord-panel/';
var root=document.createElement('div');root.id='fk-root';
root.innerHTML='<style>#fk-root{position:fixed;z-index:9999;inset:0;background:#1c1712}#fk-root.min{inset:auto;right:10px;bottom:120px;background:none}#fk-root iframe{display:block;width:100%;height:100%;border:0}.fk-fab{min-width:58px;height:58px;border-radius:29px;background:#2b2118;border:2px solid #a83226;color:#f3ead6;cursor:pointer}</style><iframe src="'+PANEL+'"></iframe><button class="fk-fab" style="display:none">訪</button>';
document.body.appendChild(root);var frame=root.querySelector('iframe'),fab=root.querySelector('.fk-fab');
function setOpen(v){root.className=v?'':'min';frame.style.display=v?'block':'none';fab.style.display=v?'none':'block';}
fab.onclick=function(){setOpen(true)};window.FK={setOpen:setOpen};
window.addEventListener('message',function(e){var d=e.data;if(!d||d.lt!==1)return;
if(d.t==='min')setOpen(false);
if(d.t==='fill'){var ta=document.querySelector('textarea.uni-textarea-textarea');
if(ta){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,d.text);
ta.dispatchEvent(new Event('input',{bubbles:true}));
if(d.send)setTimeout(function(){var b=[].slice.call(document.querySelectorAll('button')).filter(function(x){return/送出|发送|Send/.test(x.textContent)})[0];if(b)b.click();},300);}
if(!d.keep)setOpen(false);}});
var seen={};setInterval(function(){document.querySelectorAll('pre code,.fk-ev').forEach(function(el){
var t=el.textContent;if(t.indexOf('fangke/v1')===-1)return;var k=t.slice(0,120);if(seen[k])return;seen[k]=1;
try{frame.contentWindow.postMessage({lt:1,t:'events',text:t,body:document.body.innerText},'*')}catch(e){}});},2000);
})();
