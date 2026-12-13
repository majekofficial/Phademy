/* Phademy Study Planner. Tasks and goals are saved on this device only (localStorage). */
(function(){
'use strict';
var root=document.getElementById('plan');if(!root)return;
var D=document,KEY='ph.plan';
function h(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++){var c=arguments[i];if(c!=null)p.appendChild(typeof c==='string'?D.createTextNode(c):c)}return p}
function btn(l,c,f){var b=h('button','btn '+(c||'tl'),l);b.type='button';if(f)b.addEventListener('click',f);return b}
function clear(){while(root.firstChild)root.removeChild(root.firstChild)}
function load(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&v.tasks&&v.goals)return v}catch(e){}return {tasks:[],goals:[]}}
var S=load(),ok=true;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));ok=true}catch(e){ok=false}}
var uid=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)};
var pad=function(n){return (n<10?'0':'')+n},ymd=function(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
var parse=function(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2])},addDays=function(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return x};
var monday=function(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());var w=(x.getDay()+6)%7;return addDays(x,-w)};
var fmt=function(d,o){return d.toLocaleDateString('en-GB',o)};
var SUBJECTS=['Chemistry','English Language','Biology','Mathematics','Physics','Other'];
var st={tab:'today',day:ymd(new Date()),wk:monday(new Date()),mo:new Date(new Date().getFullYear(),new Date().getMonth(),1),form:null};
var todayS=function(){return ymd(new Date())};
function tasksOn(d){return S.tasks.filter(function(t){return t.date===d}).sort(function(a,b){return (a.time||'99:99')<(b.time||'99:99')?-1:1})}
function mins(m){return m>=60?Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':''):m+' min'}

function taskRow(t){
  var r=h('div','row'+(t.done?' done':''));var cb=h('input');cb.type='checkbox';cb.checked=!!t.done;cb.className='tk';cb.setAttribute('aria-label','Mark "'+t.title+'" as done');
  cb.addEventListener('change',function(){t.done=cb.checked;save();draw()});
  var d=h('div');var s=h('strong','',t.title);if(t.done)s.style.textDecoration='line-through';d.appendChild(s);
  d.appendChild(h('small','',[t.subj,t.time,t.dur?mins(t.dur):''].filter(Boolean).join(' \u00B7 ')||'No time set'));if(t.notes)d.appendChild(h('small','',t.notes)).style.display='block';
  var e=btn('Edit','out',function(){st.form={id:t.id};draw()});e.style.minHeight='36px';add(r,cb,d,e);return r}
function listFor(date,title){
  var box=h('section','card');var hd=h('div','sec-h');hd.appendChild(h('h2','',title));hd.appendChild(btn('+ Add task','tl',function(){st.form={date:date};draw()}));box.appendChild(hd);
  var ts=tasksOn(date);if(!ts.length)box.appendChild(add(h('div','empty'),add(h('span','ic'),'\u2610'),add(h('p'),h('strong','','No study tasks'),'Plan your first session in under a minute.')));
  ts.forEach(function(t){box.appendChild(taskRow(t))});return box}
function progress(done,total){var w=h('div','pbar');var i=h('i');i.style.width=(total?Math.round(done/total*100):0)+'%';w.appendChild(i);return w}

function form(){
  var f=st.form,t=f.id?S.tasks.filter(function(x){return x.id===f.id})[0]:null,box=h('section','card pform');box.appendChild(h('h2','',t?'Edit task':'New study task'));
  var fm=h('form');fm.noValidate=true;
  function fld(label,el){var l=h('label','fl');l.appendChild(h('span','',label));l.appendChild(el);fm.appendChild(l);return el}
  var ti=h('input','sbox');ti.type='text';ti.maxLength=120;ti.value=t?t.title:'';ti.placeholder='e.g. Revise the mole concept';fld('What will you study?',ti);
  var su=h('select','sbox');SUBJECTS.forEach(function(s){var o=h('option','',s);o.value=s;if(t&&t.subj===s)o.selected=true;su.appendChild(o)});fld('Subject',su);
  var da=h('input','sbox');da.type='date';da.value=t?t.date:(f.date||todayS());fld('Date',da);
  var tm=h('input','sbox');tm.type='time';tm.value=t&&t.time||'';fld('Start time (optional)',tm);
  var du=h('input','sbox');du.type='number';du.min=5;du.max=480;du.step=5;du.placeholder='e.g. 45';du.value=t&&t.dur||'';fld('How long, in minutes (optional)',du);
  var no=h('input','sbox');no.type='text';no.maxLength=200;no.value=t&&t.notes||'';fld('Notes (optional)',no);
  var er=h('p','err');er.setAttribute('role','alert');fm.appendChild(er);
  var bs=h('div','btns');bs.appendChild(btn('Save','tl',function(){
    var title=ti.value.trim();if(!title){er.textContent='Please write what you will study.';ti.focus();return}if(!da.value){er.textContent='Please choose a date.';da.focus();return}
    var dur=du.value?Math.max(5,Math.min(480,parseInt(du.value,10)||0)):0,o={title:title,subj:su.value,date:da.value,time:tm.value||'',dur:dur,notes:no.value.trim()};
    if(t)Object.assign(t,o);else{o.id=uid();o.done=false;S.tasks.push(o)}save();st.form=null;st.day=o.date;draw()}));
  bs.appendChild(btn('Cancel','out',function(){st.form=null;draw()}));
  if(t){var dl=btn('Delete','out',function(){S.tasks=S.tasks.filter(function(x){return x.id!==t.id});save();st.form=null;draw()});dl.style.color='#C0392B';bs.appendChild(dl)}
  fm.appendChild(bs);box.appendChild(fm);return box}

function today(){
  var n=D.createDocumentFragment(),d=todayS(),ts=tasksOn(d),done=ts.filter(function(t){return t.done}).length;
  var c=h('section','card');c.appendChild(h('h2','',fmt(new Date(),{weekday:'long',day:'numeric',month:'long'})));c.appendChild(h('p','copy',ts.length?done+' of '+ts.length+' tasks done today':'Nothing planned for today yet.'));c.appendChild(progress(done,ts.length));n.appendChild(c);
  n.appendChild(listFor(d,'Today'));
  var late=S.tasks.filter(function(t){return !t.done&&t.date<d}).sort(function(a,b){return a.date<b.date?-1:1});
  if(late.length){var o=h('section','card');o.appendChild(h('div','sec-h')).appendChild(h('h2','','Missed or overdue ('+late.length+')'));late.slice(0,8).forEach(function(t){var r=taskRow(t);r.querySelector('small').textContent=fmt(parse(t.date),{weekday:'short',day:'numeric',month:'short'})+' \u00B7 '+t.subj;o.appendChild(r)});n.appendChild(o)}
  return n}
function week(){
  var n=D.createDocumentFragment(),a=st.wk,b=addDays(a,6);
  var nav=h('div','wknav');nav.appendChild(btn('\u2190','out',function(){st.wk=addDays(st.wk,-7);draw()}));nav.appendChild(h('strong','',fmt(a,{day:'numeric',month:'short'})+' to '+fmt(b,{day:'numeric',month:'short',year:'numeric'})));nav.appendChild(btn('\u2192','out',function(){st.wk=addDays(st.wk,7);draw()}));n.appendChild(nav);
  var tot=0,dn=0;for(var i=0;i<7;i++){var d=addDays(a,i),k=ymd(d),ts=tasksOn(k);tot+=ts.length;dn+=ts.filter(function(t){return t.done}).length;
    var c=h('section','card'+(k===todayS()?' tdy':''));var hd=h('div','sec-h');hd.appendChild(h('h2','',fmt(d,{weekday:'long',day:'numeric',month:'short'})));(function(k){hd.appendChild(btn('+','out',function(){st.form={date:k};draw()}))})(k);c.appendChild(hd);
    if(!ts.length)c.appendChild(h('p','copy','Free'));ts.forEach(function(t){c.appendChild(taskRow(t))});n.appendChild(c)}
  n.insertBefore(h('p','copy',dn+' of '+tot+' tasks done this week'),n.children[1]);return n}
function month(){
  var n=D.createDocumentFragment(),m=st.mo,c=h('section','card');
  var nav=h('div','wknav');nav.appendChild(btn('\u2190','out',function(){st.mo=new Date(m.getFullYear(),m.getMonth()-1,1);draw()}));nav.appendChild(h('strong','',fmt(m,{month:'long',year:'numeric'})));nav.appendChild(btn('\u2192','out',function(){st.mo=new Date(m.getFullYear(),m.getMonth()+1,1);draw()}));c.appendChild(nav);
  var g=h('div','cal');['M','T','W','T','F','S','S'].forEach(function(x){g.appendChild(h('span','dh',x))});
  var first=monday(m),last=new Date(m.getFullYear(),m.getMonth()+1,0),cells=Math.ceil(((last-first)/864e5+1)/7)*7;
  for(var i=0;i<cells;i++){var d=addDays(first,i),k=ymd(d),ts=tasksOn(k),b=h('button','cd'+(d.getMonth()!==m.getMonth()?' om':'')+(k===todayS()?' td':'')+(k===st.day?' sel':''),String(d.getDate()));b.type='button';
    b.setAttribute('aria-label',fmt(d,{weekday:'long',day:'numeric',month:'long'})+(ts.length?', '+ts.length+' tasks':''));if(ts.length){var dot=h('i','',String(ts.length));b.appendChild(dot)}
    (function(k){b.addEventListener('click',function(){st.day=k;draw()})})(k);g.appendChild(b)}
  c.appendChild(g);n.appendChild(c);n.appendChild(listFor(st.day,fmt(parse(st.day),{weekday:'long',day:'numeric',month:'long'})));return n}
function goals(){
  var n=D.createDocumentFragment(),a=monday(new Date()),wk=[];for(var i=0;i<7;i++)wk=wk.concat(tasksOn(ymd(addDays(a,i))));
  var wd=wk.filter(function(t){return t.done}),pm=wk.reduce(function(s,t){return s+(t.dur||0)},0),dm=wd.reduce(function(s,t){return s+(t.dur||0)},0);
  var p=h('section','card');p.appendChild(h('div','sec-h')).appendChild(h('h2','','Study progress this week'));
  var gr=h('div','stats');[['Tasks done',wd.length+' / '+wk.length],['Time planned',pm?mins(pm):'0 min'],['Time done',dm?mins(dm):'0 min']].forEach(function(x){add(gr,add(h('div','stat'),h('b','',x[0]==='Tasks done'?x[1]:x[1]),h('small','',x[0])))});p.appendChild(gr);p.appendChild(progress(wd.length,wk.length));n.appendChild(p);
  var c=h('section','card');c.appendChild(h('div','sec-h')).appendChild(h('h2','','Study goals'));
  var fm=h('form','gform');fm.noValidate=true;var gi=h('input','sbox');gi.type='text';gi.maxLength=120;gi.placeholder='e.g. Finish Chemistry SS1 by January';gi.setAttribute('aria-label','New goal');var gd=h('input','sbox');gd.type='date';gd.setAttribute('aria-label','Target date (optional)');
  fm.appendChild(gi);fm.appendChild(gd);fm.appendChild(btn('Add goal','tl',function(){var t=gi.value.trim();if(!t){gi.focus();return}S.goals.push({id:uid(),text:t,date:gd.value||'',done:false});save();draw()}));fm.addEventListener('submit',function(e){e.preventDefault()});c.appendChild(fm);
  if(!S.goals.length)c.appendChild(h('p','copy','No goals yet. A good goal is specific and has a date.'));
  S.goals.forEach(function(g){var r=h('div','row'+(g.done?' done':''));var cb=h('input');cb.type='checkbox';cb.className='tk';cb.checked=!!g.done;cb.setAttribute('aria-label','Mark goal done');cb.addEventListener('change',function(){g.done=cb.checked;save();draw()});
    var d=h('div');var s=h('strong','',g.text);if(g.done)s.style.textDecoration='line-through';d.appendChild(s);if(g.date)d.appendChild(h('small','','Target: '+fmt(parse(g.date),{day:'numeric',month:'short',year:'numeric'})));
    var x=btn('Delete','out',function(){S.goals=S.goals.filter(function(y){return y.id!==g.id});save();draw()});x.style.minHeight='36px';add(r,cb,d,x);c.appendChild(r)});
  if(S.goals.length)c.appendChild(h('p','copy',S.goals.filter(function(g){return g.done}).length+' of '+S.goals.length+' goals completed'));n.appendChild(c);return n}
function backup(){
  var c=h('section','card');c.appendChild(h('div','sec-h')).appendChild(h('h2','','Your data'));
  c.appendChild(h('p','copy','Your plan is saved on this device only. It will not follow you to another phone or computer, and clearing your browser data removes it. Download a backup to keep or move it.'));
  var bs=h('div','btns');bs.appendChild(btn('Download backup','out',function(){var a=h('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='phademy-plan-backup.json';D.body.appendChild(a);a.click();D.body.removeChild(a)}));
  var fi=h('input');fi.type='file';fi.accept='application/json,.json';fi.hidden=true;fi.addEventListener('change',function(){var f=fi.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var v=JSON.parse(r.result);if(!v||!Array.isArray(v.tasks)||!Array.isArray(v.goals))throw 0;S={tasks:v.tasks.filter(function(t){return t&&t.title&&t.date}).map(function(t){return {id:String(t.id||uid()),title:String(t.title).slice(0,120),subj:String(t.subj||'Other'),date:String(t.date),time:String(t.time||''),dur:+t.dur||0,notes:String(t.notes||'').slice(0,200),done:!!t.done}}),goals:v.goals.filter(function(g){return g&&g.text}).map(function(g){return {id:String(g.id||uid()),text:String(g.text).slice(0,120),date:String(g.date||''),done:!!g.done}})};save();draw()}catch(e){alert('That file is not a Phademy planner backup.')}};r.readAsText(f)});
  bs.appendChild(btn('Restore backup','out',function(){fi.click()}));bs.appendChild(fi);c.appendChild(bs);if(!ok)c.appendChild(h('p','err','Your browser blocked saving. Your plan will be lost when you close this page.'));return c}
function draw(){
  clear();var tabs=h('div','filter');tabs.setAttribute('role','tablist');[['today','Today'],['week','Week'],['month','Calendar'],['goals','Goals']].forEach(function(x){var b=h('button','',x[1]);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-pressed',st.tab===x[0]?'true':'false');b.addEventListener('click',function(){st.tab=x[0];st.form=null;draw()});tabs.appendChild(b)});root.appendChild(tabs);
  if(st.form)root.appendChild(form());
  root.appendChild(st.tab==='today'?today():st.tab==='week'?week():st.tab==='month'?month():goals());root.appendChild(backup());
  var cs=root.children;for(var i=1;i<cs.length;i++)cs[i].style.marginTop='16px'}
draw();
})();
