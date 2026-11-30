/* Safal with Sandeep — shared CBT resume + analysis layer.
   Uses browser LocalStorage only for in-progress answers. Rank/Google auth adapter is a separate phase. */
(function(){
'use strict';
var api=window.__SAFAL_CBT__;
if(!api||api.version!==1){console.error('Safal CBT bridge missing; original test left unchanged.');return;}
var id='sfs-'+location.pathname.replace(/[^a-z0-9]+/gi,'-').toLowerCase();
var key=id+'-progress',completeKey=id+'-complete',lockKey=id+'-tab-lock',tabId=(Date.now().toString(36)+Math.random().toString(36).slice(2));
var timerHandle=null,lockHandle=null,locked=false,waiting=false;
function read(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function snapshot(){return api.snapshot()}
function persistable(s){return{title:s.title,answers:s.answers,cur:s.cur,left:s.left,total:s.total,done:s.done,correctMark:s.correctMark,negativeMark:s.negativeMark}}
function save(){
 var s=snapshot();if(!s||s.done)return;
 try{localStorage.setItem(key,JSON.stringify({version:1,savedAt:Date.now(),state:persistable(s)}));}catch(e){console.warn('Progress save unavailable',e)}
}
function stop(){if(timerHandle){clearInterval(timerHandle);timerHandle=null;}api.stopTimer();}
function start(){if(!locked||waiting||document.hidden||snapshot().done)return;api.startTimer();}
function takeLock(){
 var old=read(lockKey),now=Date.now();
 if(old&&old.id!==tabId&&now-old.at<15000){locked=false;return false;}
 try{localStorage.setItem(lockKey,JSON.stringify({id:tabId,at:now}));}catch(e){}
 locked=true;
 lockHandle=setInterval(function(){if(!locked)return;try{localStorage.setItem(lockKey,JSON.stringify({id:tabId,at:Date.now()}))}catch(e){}},5000);
 return true;
}
function release(){locked=false;if(lockHandle)clearInterval(lockHandle);try{var l=read(lockKey);if(l&&l.id===tabId)localStorage.removeItem(lockKey)}catch(e){}}
function overlay(title,body,buttons){
 var old=document.getElementById('sfs-resume-overlay');if(old)old.remove();
 var wrap=document.createElement('div');wrap.id='sfs-resume-overlay';
 wrap.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,.88);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Arial,sans-serif';
 var card=document.createElement('div');card.style.cssText='max-width:440px;width:100%;background:#fff;color:#172033;border-radius:14px;padding:22px;box-shadow:0 12px 40px #0005';
 card.innerHTML='<h2 style="margin:0 0 10px;font-size:21px">'+title+'</h2><p style="line-height:1.5;margin:0 0 18px">'+body+'</p>';
 buttons.forEach(function(b){var x=document.createElement('button');x.textContent=b.label;x.style.cssText='width:100%;padding:12px;margin:5px 0;border:0;border-radius:8px;background:'+(b.primary?'#1d4ed8':'#e2e8f0')+';color:'+(b.primary?'white':'#172033')+';font-size:15px;font-weight:700';x.onclick=function(){wrap.remove();b.run()};card.appendChild(x)});
 wrap.appendChild(card);document.body.appendChild(wrap);
}
function fmt(n){n=Math.max(0,Number(n)||0);var h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60,p=function(x){return(x<10?'0':'')+x};return p(h)+':'+p(m)+':'+p(s)}
function updateTimer(){var s=snapshot(),e=document.getElementById('timer'),f=document.getElementById('tfl');if(e)e.textContent=fmt(s.left);if(f&&s.total>0)f.style.width=(s.left/s.total*100)+'%'}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])})}
function analysis(){
 stop();var s=snapshot(),q=s.questions,st=s.answers;
 var c=0,w=0,u=0;
 st.forEach(function(a,i){if(a.a<0)u++;else if(a.a===q[i].ans)c++;else w++});
 var groups=[{name:'सही प्रश्न',test:function(a,i){return a.a===q[i].ans&&a.a>=0}},{name:'गलत प्रश्न',test:function(a,i){return a.a>=0&&a.a!==q[i].ans}},{name:'Not Attempted',test:function(a){return a.a<0}}];
 var html='<div style="padding:14px"><h2>Test Analysis</h2><p><b>Marks:</b> '+(c*s.correctMark-w*s.negativeMark)+' / '+(q.length*s.correctMark)+' · <b>सही:</b> '+c+' · <b>गलत:</b> '+w+' · <b>छोड़े:</b> '+u+'</p><p style="color:#64748b">Rank और Percentile Google Login/पहली कोशिश वाले सर्वर रिकॉर्ड से जोड़े जाएँगे।</p>';
 groups.forEach(function(g){var ids=[];st.forEach(function(a,i){if(g.test(a,i))ids.push(i)});html+='<details '+(g.name==='गलत प्रश्न'?'open':'')+' style="margin:10px 0;padding:10px;border:1px solid #cbd5e1;border-radius:8px"><summary style="font-weight:700;cursor:pointer">'+g.name+' ('+ids.length+')</summary>';
 ids.forEach(function(i){var a=st[i].a,qq=q[i];html+='<article style="border-top:1px solid #e2e8f0;margin-top:10px;padding-top:10px"><b>प्रश्न '+(i+1)+'</b><div style="margin:8px 0">'+(qq.html|| (qq.q?'<img style="max-width:100%" src="'+qq.q+'">':''))+'</div><p>आपका उत्तर: <b>'+(a<0?'Attempt नहीं किया':'ABCD'[a])+'</b> · सही उत्तर: <b>'+'ABCD'[qq.ans]+'</b></p>'+(qq.sol?'<div>'+qq.sol+'</div>':(qq.s?'<img style="max-width:100%" src="'+qq.s+'">':''))+'</article>'});
 html+='</details>'});
 html+='<button onclick="window.__SAFAL_CBT_UI__.back()" style="width:100%;padding:12px;margin-top:12px;border:0;border-radius:8px;background:#1d4ed8;color:white;font-weight:700">वापस परिणाम पर</button></div>';
 var r=document.getElementById('res');r.innerHTML=html;r.style.display='block';document.getElementById('barL').style.display='none';
}
function showResult(){
 var s=snapshot(),q=s.questions,st=s.answers,c=0,w=0,u=0;
 st.forEach(function(a,i){if(a.a<0)u++;else if(a.a===q[i].ans)c++;else w++});
 var marks=c*s.correctMark-w*s.negativeMark,max=q.length*s.correctMark;
 try{localStorage.setItem(completeKey,JSON.stringify({version:1,savedAt:Date.now(),state:s}));localStorage.removeItem(key)}catch(e){}
 var r=document.getElementById('res');
 r.innerHTML='<div style="padding:14px"><h1>Exam Submitted – Result</h1><p>'+esc(s.title)+'</p><div class="cards"><div class="card"><b>'+marks+' / '+max+'</b><span>Marks</span></div><div class="card g"><b>'+c+'</b><span>Correct</span></div><div class="card r"><b>'+w+'</b><span>Wrong</span></div><div class="card"><b>'+u+'</b><span>Not Attempted</span></div></div><p id="sfs-rank-note">Rank और Percentile लॉगिन/पहली कोशिश के रिकॉर्ड से जुड़ेंगे।</p><button id="sfs-analysis" class="b nav" style="margin:6px">Test Analysis</button><button id="sfs-reattempt" class="b nav" style="margin:6px">Reattempt</button></div>';
 r.style.display='block';
 document.getElementById('sfs-analysis').onclick=analysis;
 document.getElementById('sfs-reattempt').onclick=function(){try{localStorage.removeItem(key);localStorage.removeItem(completeKey)}catch(e){}release();location.reload()};
}
window.__SAFAL_CBT_UI__={back:function(){showResult()}};
api.wrapRender(save);api.wrapTick(save);api.wrapShowResult(showResult);api.wrapSubmit();
if(!takeLock()){
 stop();overlay('यह टेस्ट दूसरे टैब में खुला है','एक ही टेस्ट को एक समय में केवल एक टैब में खोलें। दूसरे टैब को बंद करके यहाँ दोबारा प्रयास करें।',[{label:'ठीक है',primary:true,run:function(){}}]);return;
}
stop();
var completed=read(completeKey);
if(completed&&completed.version===1&&completed.state&&completed.state.done){api.restore(completed.state);api.showResult();stop();}
else {
var saved=read(key);
if(saved&&saved.version===1&&saved.state&&!saved.state.done){
 waiting=true;overlay('आपका टेस्ट सेव है','आपका पिछला progress और बचा हुआ समय सुरक्षित है। Resume करने पर timer वहीं से चलेगा।',[{label:'Resume Test',primary:true,run:function(){waiting=false;api.restore(saved.state);updateTimer();start();save()}},{label:'Start New Test',run:function(){waiting=false;try{localStorage.removeItem(key)}catch(e){}api.reset();updateTimer();start();save()}}]);
}else{start();}
}
document.addEventListener('visibilitychange',function(){if(document.hidden){stop();save()}else{start();}});
window.addEventListener('pagehide',function(){stop();save();release()});
window.addEventListener('beforeunload',function(){stop();save();release()});
window.addEventListener('storage',function(e){if(e.key===lockKey&&e.newValue){var l;try{l=JSON.parse(e.newValue)}catch(x){}if(l&&l.id!==tabId){stop();locked=false;overlay('दूसरा टैब सक्रिय है','इस टेस्ट का नियंत्रण दूसरे टैब में चला गया है। इस टैब को बंद कर दें।',[{label:'ठीक है',primary:true,run:function(){}}])}}});
})();
