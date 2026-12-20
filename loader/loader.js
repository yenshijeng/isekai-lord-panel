/* 專屬 loader：[[FK_PANEL]] 觸發，右側停靠面板（桌面420px/手機全屏），聊天保持可見，浮動鈕切換，送出後自動收起，掃 fangke 事件 */
(function(){if(window.FK)return;var PANEL='https://yenshijeng.github.io/isekai-lord-panel/';
var style=document.createElement('style');
style.textContent='#fk-root{position:fixed;z-index:9998;top:0;right:0;width:min(420px,100vw);height:100dvh;background:#1c1712;box-shadow:-12px 0 32px rgba(0,0,0,.45);transition:transform .28s ease}#fk-root.min{transform:translateX(105%)}#fk-root iframe{display:block;width:100%;height:100%;border:0}.fk-fab{position:fixed;z-index:9999;right:14px;bottom:110px;min-width:58px;height:58px;border-radius:29px;background:#2b2118;border:2px solid #c9a86a;color:#f3ead6;cursor:pointer;font-size:15px;box-shadow:0 6px 18px rgba(0,0,0,.4)}@media(max-width:640px){#fk-root{width:100vw}}';
document.head.appendChild(style);
var root=document.createElement('div');root.id='fk-root';
root.innerHTML='<iframe src="'+PANEL+'"></iframe>';
document.body.appendChild(root);
var fab=document.createElement('button');fab.className='fk-fab';fab.textContent='領地';fab.title='開關領地面板';fab.style.display='none';
document.body.appendChild(fab);
var frame=root.querySelector('iframe');
function setOpen(v){root.className=v?'':'min';fab.style.display=v?'none':'block';fab.textContent='領地';}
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
