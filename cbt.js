/* Phademy CBT and practice engine. Runs fully in the browser. Guest progress is saved on the device only. */
(function(){
'use strict';
var root=document.getElementById('cbt');if(!root)return;
var D=document,B=D.body,R=D.documentElement.getAttribute('data-root')||'';
var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}},del:function(k){try{localStorage.removeItem(k)}catch(e){}}};
var jget=function(k,d){try{var v=JSON.parse(ls.get(k));return v==null?d:v}catch(e){return d}};
function h(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++){var c=arguments[i];if(c!=null)p.appendChild(typeof c==='string'?D.createTextNode(c):c)}return p}
function btn(label,cls,fn){var b=h('button','btn '+(cls||'tl'),label);b.type='button';if(fn)b.addEventListener('click',fn);return b}
function clear(){while(root.firstChild)root.removeChild(root.firstChild)}
function top(){window.scrollTo(0,0)}
var SK='ph.cbt.sess',HK='ph.cbt.hist',IDX=null,CACHE={},tick=null;
var SUBJ_ICON={chemistry:'flask',english:'pen',biology:'leaf',mathematics:'sigma',physics:'zap'};
function icon(n){var s=D.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');var u=D.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#'+n);s.appendChild(u);return s}
function load(subject){if(CACHE[subject])return Promise.resolve(CACHE[subject]);return fetch(R+'data/questions/'+subject+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){CACHE[subject]=j;return j})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function fmt(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x}
function dur(s){s=Math.round(s);return s<60?s+' sec':Math.floor(s/60)+' min '+(s%60?(s%60)+' sec':'')}
function srcLabel(q){var s=q.src||{};if(s.type==='past')return [s.body,s.year,q.s&&q.s.charAt(0).toUpperCase()+q.s.slice(1),s.number?'Question '+s.number:''].filter(Boolean).join(' | ');return s.label||'Phademy original practice'}
function pretty(s){return s==='english'?'English Language':s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- configuration screen ---------- */
var cfg={cat:'general',subject:'chemistry',cls:'All',topic:'All',diff:'All',n:10,time:'none',mode:'practice'};
function chip(label,on,fn,dis){var b=h('button','',label);b.type='button';b.setAttribute('aria-pressed',on?'true':'false');if(dis){b.disabled=true;b.style.opacity='.45'}else b.addEventListener('click',fn);return b}
function group(title,kids){var d=h('div','cfg');d.appendChild(h('h3','',title));var f=h('div','filter');kids.forEach(function(k){f.appendChild(k)});d.appendChild(f);return d}
function pool(){var all=CACHE[cfg.subject]||[];return all.filter(function(q){return (cfg.cls==='All'||q.c===cfg.cls)&&(cfg.topic==='All'||String(q.n)===String(cfg.topic))&&(cfg.diff==='All'||q.d===cfg.diff)})}
function home(keep){
  keep=keep===true;var y=window.pageYOffset;if(!keep)top();clear();B.classList.remove('cbt-run');if(tick){clearInterval(tick);tick=null}
  var s=jget(SK,null);
  if(s&&s.ids){var ans=Object.keys(s.ans).length,left=s.end?Math.max(0,(s.end-Date.now())/1000):null;
    var c=h('section','card resume');c.appendChild(h('h2','','Resume your test'));
    c.appendChild(h('p','',pretty(s.subject)+' \u00B7 '+ans+' of '+s.ids.length+' answered'+(left!=null?' \u00B7 '+fmt(left)+' left':'')));
    var bs=h('div','btns');add(bs,btn('Resume','pri',function(){run(s)}),btn('Discard','out',function(){ls.del(SK);home()}));c.appendChild(bs);root.appendChild(c)}
  var card=h('section','card');card.appendChild(h('div','sec-h')).appendChild(h('h2','','Set up your practice'));
  var sq=h('div','sq');
  [['Syllabus Practice','Original questions',true],['UTME-Style Practice','Original questions',false],['SSCE Mock Practice','Original questions',false]].forEach(function(x){
    var t=h(x[2]?'button':'div','tile '+(x[2]?'tl-teal':'tl-soon'));if(x[2]){t.type='button';t.setAttribute('aria-pressed','true')}
    if(!x[2])add(t,add(h('span','badge'),'Soon'));add(t,add(h('span','ic'),icon(x[2]?'target':'doc')),add(h('span'),h('strong','',x[0]),h('small','',x[1])));sq.appendChild(t)});
  var cg=h('div','cfg');cg.appendChild(h('h3','','Category'));cg.appendChild(sq);card.appendChild(cg);
  var subs=IDX.subjects,sg=h('div','sq');
  ['chemistry','english','biology','mathematics','physics'].forEach(function(k){var live=!!subs[k],t=h(live?'button':'div','tile '+(live?'tl-teal':'tl-soon'));
    if(live){t.type='button';t.setAttribute('aria-pressed',cfg.subject===k?'true':'false');t.addEventListener('click',function(){cfg.subject=k;cfg.cls='All';cfg.topic='All';cfg.n=10;screen()})}else add(t,add(h('span','badge'),'Soon'));
    add(t,add(h('span','ic'),icon(SUBJ_ICON[k])),add(h('span'),h('strong','',live?subs[k].name:pretty(k)),h('small','',live?subs[k].total+' questions':'Coming soon')));sg.appendChild(t)});
  var sgw=h('div','cfg');sgw.appendChild(h('h3','','Subject'));sgw.appendChild(sg);card.appendChild(sgw);
  var info=subs[cfg.subject],classes=Object.keys(info.classes).sort();
  card.appendChild(group('Class',['All'].concat(classes).map(function(c){return chip(c==='All'?'All classes':c,cfg.cls===c,function(){cfg.cls=c;cfg.topic='All';screen()})})));
  var sel=h('select','sbox');sel.setAttribute('aria-label','Topic');sel.appendChild(add(h('option'),'All topics'));sel.firstChild.value='All';
  info.topics.filter(function(t){return cfg.cls==='All'||t.c===cfg.cls}).forEach(function(t){var o=h('option','',t.c+' \u00B7 Ch '+t.n+': '+t.title+' ('+t.count+')');o.value=t.n;if(String(cfg.topic)===String(t.n))o.selected=true;sel.appendChild(o)});
  sel.addEventListener('change',function(){cfg.topic=sel.value;screen()});var tg=h('div','cfg');tg.appendChild(h('h3','','Topic'));tg.appendChild(sel);card.appendChild(tg);
  card.appendChild(group('Difficulty',['All','easy','medium','hard'].map(function(d){return chip(d==='All'?'Any':d.charAt(0).toUpperCase()+d.slice(1),cfg.diff===d,function(){cfg.diff=d;screen()})})));
  var avail=pool().length;if(cfg.n>avail)cfg.n=avail;
  var ns=[5,10,20,40].filter(function(n){return n<avail}).map(function(n){return chip(String(n),cfg.n===n,function(){cfg.n=n;screen()})});ns.push(chip('All '+avail,cfg.n===avail,function(){cfg.n=avail;screen()},avail===0));
  card.appendChild(group('Number of questions',ns));
  card.appendChild(group('Timer',[['none','No timer'],['auto','1 min each'],['15','15 min'],['30','30 min'],['60','60 min']].map(function(t){return chip(t[1],cfg.time===t[0],function(){cfg.time=t[0];screen()})})));
  card.appendChild(group('Mode',[['practice','Practice: see each answer'],['exam','Exam: answers at the end']].map(function(m){return chip(m[1],cfg.mode===m[0],function(){cfg.mode=m[0];screen()})})));
  var go=h('div','btns');var st=btn(avail?'Start ('+cfg.n+' questions)':'No questions match','pri',function(){start(null)});if(!avail){st.disabled=true;st.style.opacity='.5'}go.appendChild(st);card.appendChild(go);
  if(!avail)card.appendChild(h('p','copy','Try another class, topic or difficulty. The question bank is growing with every update.'));
  root.appendChild(card);
  var hist=jget(HK,[]);
  if(hist.length){var hc=h('section','card');hc.appendChild(h('div','sec-h')).appendChild(h('h2','','Your recent results'));
    hist.forEach(function(a,i){var r=h('div','row');var n=h('span','num',a.pct+'%');var d=h('div');add(d,h('strong','',pretty(a.subject)+' \u00B7 '+a.correct+'/'+a.total),h('small','',new Date(a.ts).toLocaleDateString()+' \u00B7 '+dur(a.time)+' \u00B7 '+(a.mode==='exam'?'Exam':'Practice')));
      var b=btn('Review','out',function(){review(a,'all')});b.style.minHeight='38px';add(r,n,d,b);hc.appendChild(r)});
    var cb=btn('Clear history','out',function(){ls.del(HK);home()});cb.style.marginTop='8px';hc.appendChild(cb);root.appendChild(hc)}
  var n2=h('section','card');n2.appendChild(h('div','sec-h')).appendChild(h('h2','','Coming soon'));
  var ch=h('div','chips');['UTME-Style Practice','SSCE Mock Practice','Mathematics and Physics'].forEach(function(t){add(ch,add(h('span','chip'),t))});n2.appendChild(ch);root.appendChild(n2);if(keep)window.scrollTo(0,y)}
function screen(){load(cfg.subject).then(function(){home(true)}).catch(function(){clear();root.appendChild(h('p','card','Questions could not load. Please check your connection and refresh.'))})}

/* ---------- starting and running a test ---------- */
function start(ids,over){
  var qs=pool(),chosen;
  if(ids)chosen=ids;else chosen=shuffle(qs).slice(0,cfg.n).map(function(q){return q.id});
  if(!chosen.length)return;
  var o=over||{},mins=o.time!==undefined?o.time:(cfg.time==='none'?0:cfg.time==='auto'?chosen.length:parseInt(cfg.time,10));
  var s={subject:cfg.subject,ids:chosen,ans:{},flag:{},i:0,t0:Date.now(),end:mins?Date.now()+mins*60000:null,mins:mins,mode:o.mode||cfg.mode,fb:{}};
  ls.set(SK,JSON.stringify(s));run(s)}
function save(s){ls.set(SK,JSON.stringify(s))}
function byId(sub){var m={};(CACHE[sub]||[]).forEach(function(q){m[q.id]=q});return m}
function run(s){
  load(s.subject).then(function(){var M=byId(s.subject),qs=s.ids.map(function(i){return M[i]}).filter(Boolean);s.ids=qs.map(function(q){return q.id});draw(s,qs)}).catch(function(){clear();root.appendChild(h('p','card','Questions could not load. Please refresh.'))})}
function draw(s,qs){
  top();B.classList.add('cbt-run');if(tick)clearInterval(tick);
  var q=qs[s.i];clear();
  var bar=h('div','cbt-bar');var left=h('span','cbt-q','Question '+(s.i+1)+' of '+qs.length);var tm=h('span','cbt-t');
  add(bar,left,tm);root.appendChild(bar);
  var pr=h('div','cbt-pr');var pf=h('i');pf.style.width=Math.round(Object.keys(s.ans).length/qs.length*100)+'%';pr.appendChild(pf);root.appendChild(pr);
  function upd(){if(!s.end){tm.textContent=s.mode==='exam'?'Exam':'Practice';return}var l=(s.end-Date.now())/1000;tm.textContent='\u23F1 '+fmt(l);tm.className='cbt-t'+(l<60?' low':'');if(l<=0){clearInterval(tick);submit(s,qs,true)}}
  upd();if(s.end)tick=setInterval(upd,1000);
  var card=h('section','card cbt-card');
  card.appendChild(h('p','cbt-meta',q.t+' \u00B7 '+q.c+' \u00B7 '+q.d));card.appendChild(h('h2','cbt-text',q.q));
  var locked=s.mode==='practice'&&s.fb[q.id],ul=h('div','opts');ul.setAttribute('role','radiogroup');ul.setAttribute('aria-label','Answer choices');
  q.o.forEach(function(opt,k){var lab=h('label','opt');var inp=h('input');inp.type='radio';inp.name='a';inp.value=k;inp.checked=s.ans[q.id]===k;if(locked)inp.disabled=true;
    var key=h('b','',String.fromCharCode(65+k));var tx=h('span','',opt);add(lab,inp,key,tx);
    if(locked){if(k===q.a)lab.classList.add('ok');else if(s.ans[q.id]===k)lab.classList.add('bad')}
    inp.addEventListener('change',function(){s.ans[q.id]=k;if(s.mode==='practice')s.fb[q.id]=1;save(s);draw(s,qs)});ul.appendChild(lab)});
  card.appendChild(ul);
  if(locked){var fb=h('div','fb '+(s.ans[q.id]===q.a?'good':'wrong'));fb.setAttribute('role','status');fb.appendChild(h('strong','',s.ans[q.id]===q.a?'Correct':'Not quite. The answer is '+String.fromCharCode(65+q.a)+'.'));fb.appendChild(h('p','',q.e));
    if(q.st&&q.st.length){var ol=h('ol');q.st.forEach(function(x){ol.appendChild(h('li','',x))});fb.appendChild(ol)}card.appendChild(fb)}
  root.appendChild(card);
  var nav=h('div','cbt-nav');
  var pv=btn('\u2190 Back','out',function(){s.i--;save(s);draw(s,qs)});if(s.i===0)pv.disabled=true;
  var fl=btn(s.flag[q.id]?'\u2691 Flagged':'\u2690 Flag','out',function(){if(s.flag[q.id])delete s.flag[q.id];else s.flag[q.id]=1;save(s);draw(s,qs)});
  var last=s.i===qs.length-1,nx=btn(last?'Finish':'Next \u2192','pri',function(){if(last)confirm(s,qs);else{s.i++;save(s);draw(s,qs)}});
  add(nav,pv,fl,nx);root.appendChild(nav);
  var det=h('details','cbt-grid');det.appendChild(h('summary','','All questions ('+Object.keys(s.ans).length+' answered)'));var g=h('div','grid');
  qs.forEach(function(x,k){var b=h('button','gq'+(s.ans[x.id]!==undefined?' a':'')+(s.flag[x.id]?' f':'')+(k===s.i?' c':''),String(k+1));b.type='button';b.setAttribute('aria-label','Question '+(k+1)+(s.ans[x.id]!==undefined?', answered':', not answered')+(s.flag[x.id]?', flagged':''));b.addEventListener('click',function(){s.i=k;save(s);draw(s,qs)});g.appendChild(b)});
  det.appendChild(g);var sb=btn('Submit now','out',function(){confirm(s,qs)});sb.style.marginTop='10px';det.appendChild(sb);root.appendChild(det);
  var ex=btn('Leave test (progress is saved)','out',function(){home()});ex.style.margin='14px 0 0';root.appendChild(ex)}
function confirm(s,qs){
  var un=qs.filter(function(q){return s.ans[q.id]===undefined}).length,fl=Object.keys(s.flag).length;
  var p=h('div','card cbt-confirm');p.setAttribute('role','alertdialog');p.appendChild(h('h2','','Submit your test?'));
  p.appendChild(h('p','',(un?'You have '+un+' unanswered question'+(un>1?'s':'')+'.':'You have answered every question.')+(fl?' '+fl+' flagged for review.':'')));
  var b=h('div','btns');add(b,btn('Submit','pri',function(){submit(s,qs,false)}),btn('Keep working','out',function(){draw(s,qs)}));p.appendChild(b);root.appendChild(p);p.scrollIntoView({block:'center'});b.firstChild.focus()}
function submit(s,qs,timeUp){
  if(tick){clearInterval(tick);tick=null}
  var items=qs.map(function(q){return {id:q.id,a:s.ans[q.id]===undefined?-1:s.ans[q.id]}}),c=0,w=0,u=0;
  items.forEach(function(it,k){if(it.a<0)u++;else if(it.a===qs[k].a)c++;else w++});
  var spent=Math.min((Date.now()-s.t0)/1000,s.mins?s.mins*60:1e9);
  var att={ts:Date.now(),subject:s.subject,mode:s.mode,total:qs.length,correct:c,wrong:w,un:u,pct:Math.round(c/qs.length*100),time:spent,items:items,timeUp:!!timeUp};
  var hist=jget(HK,[]);hist.unshift(att);ls.set(HK,JSON.stringify(hist.slice(0,10)));ls.del(SK);results(att)}

/* ---------- results and review ---------- */
function results(a){
  top();B.classList.remove('cbt-run');clear();
  load(a.subject).then(function(){var M=byId(a.subject);
    var sc=h('section','card score');sc.appendChild(h('h2','',a.timeUp?'Time is up. Here are your results':'Your results'));
    sc.appendChild(h('div','big',a.pct+'%'));sc.appendChild(h('p','',a.correct+' out of '+a.total+' correct'));
    var msg=a.pct>=70?'Strong work. Keep practising to stay sharp.':a.pct>=50?'Good progress. Review the questions you missed.':'You are building a base. Read the lessons below, then try again.';sc.appendChild(h('p','sum',msg));root.appendChild(sc);
    var st=h('div','stats');[['Total',a.total],['Correct',a.correct],['Incorrect',a.wrong],['Unanswered',a.un],['Time',dur(a.time)],['Score',a.correct+' / '+a.total]].forEach(function(x){var d=h('div','stat');add(d,h('b','',String(x[1])),h('small','',x[0]));st.appendChild(d)});root.appendChild(st);
    var T={};a.items.forEach(function(it){var q=M[it.id];if(!q)return;var t=T[q.n]||(T[q.n]={q:q,r:0,n:0});t.n++;if(it.a===q.a)t.r++});
    var tc=h('section','card');tc.appendChild(h('div','sec-h')).appendChild(h('h2','','Performance by topic'));var weak=[];
    Object.keys(T).sort(function(x,y){return T[x].r/T[x].n-T[y].r/T[y].n}).forEach(function(k){var t=T[k],p=Math.round(t.r/t.n*100),row=h('div','tp');
      add(row,h('div','tpt',t.q.t+' \u00B7 '+t.r+'/'+t.n),(function(){var bar=h('div','tbar');var f=h('i');f.style.width=p+'%';if(p<60)f.className='lo';bar.appendChild(f);return bar})());
      if(p<60){weak.push(t);var l=h('a','tpl','Revise: read this lesson \u2192');l.href=R+t.q.u;row.appendChild(l)}tc.appendChild(row)});root.appendChild(tc);
    if(!weak.length)root.appendChild(add(h('p','copy'),'No weak topics in this test. Well done.'));
    var acts=h('div','btns act');add(acts,btn('Review answers','pri',function(){review(a,'all')}));
    var miss=a.items.filter(function(it){return M[it.id]&&it.a!==M[it.id].a}).map(function(it){return it.id});
    if(miss.length)add(acts,btn('Practise '+miss.length+' missed again','tl',function(){cfg.subject=a.subject;start(miss,{mode:'practice',time:0})}));
    add(acts,btn('New test','out',home));root.appendChild(acts)})}
function review(a,filter){
  top();B.classList.remove('cbt-run');clear();
  load(a.subject).then(function(){var M=byId(a.subject);
    var hd=h('section','card');hd.appendChild(h('h2','','Review: '+pretty(a.subject)+' \u00B7 '+a.correct+'/'+a.total));
    var f=h('div','filter');[['all','All'],['wrong','Incorrect'],['un','Unanswered'],['ok','Correct']].forEach(function(x){f.appendChild(chip(x[1],filter===x[0],function(){review(a,x[0])}))});hd.appendChild(f);root.appendChild(hd);
    var shown=0;a.items.forEach(function(it,k){var q=M[it.id];if(!q)return;var st=it.a<0?'un':it.a===q.a?'ok':'wrong';if(filter!=='all'&&filter!==st)return;shown++;
      var c=h('article','card rv '+st);c.appendChild(h('p','cbt-meta','Question '+(k+1)+' \u00B7 '+q.t+' \u00B7 '+q.c));
      c.appendChild(add(h('span','tag'+(st==='ok'?'':' soon'),st==='ok'?'Correct':st==='wrong'?'Incorrect':'Unanswered')));c.appendChild(h('h3','cbt-text',q.q));
      var ul=h('div','opts');q.o.forEach(function(opt,j){var l=h('div','opt'+(j===q.a?' ok':'')+(it.a===j&&j!==q.a?' bad':''));add(l,h('b','',String.fromCharCode(65+j)),h('span','',opt));if(j===q.a)l.appendChild(h('em','',' \u2713 Correct answer'));else if(it.a===j)l.appendChild(h('em','',' Your answer'));ul.appendChild(l)});c.appendChild(ul);
      if(it.a>=0&&it.a===q.a)c.appendChild(h('p','you','Your answer: '+String.fromCharCode(65+it.a)+' (correct)'));else if(it.a<0)c.appendChild(h('p','you','You did not answer this question.'));
      var ex=h('div','fb good');ex.appendChild(h('strong','','Explanation'));ex.appendChild(h('p','',q.e));if(q.st&&q.st.length){var ol=h('ol');q.st.forEach(function(x){ol.appendChild(h('li','',x))});ex.appendChild(ol)}c.appendChild(ex);
      var meta=h('p','src',srcLabel(q)+' \u00B7 '+q.id+' \u00B7 ');var l=h('a','','Read the lesson \u2192');l.href=R+q.u;meta.appendChild(l);c.appendChild(meta);root.appendChild(c)});
    if(!shown)root.appendChild(h('p','card','No questions in this view.'));
    var acts=h('div','btns act');add(acts,btn('Back to results','out',function(){results(a)}),btn('New test','pri',home));root.appendChild(acts)})}

/* ---------- boot ---------- */
fetch(R+'data/questions/index.json').then(function(r){return r.json()}).then(function(j){IDX=j;var s=jget(SK,null);if(s&&s.subject)cfg.subject=s.subject;load(cfg.subject).then(function(){home();if(s&&s.ids&&location.hash==='#resume')run(s)})}).catch(function(){clear();root.appendChild(h('p','card','The practice system could not load. Please refresh the page.'))});
})();
