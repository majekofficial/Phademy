/* Phademy platform script: theme, menu, reading tools, local progress, search. No external libraries. */
(function(){
'use strict';
var D=document,H=D.documentElement,R=H.getAttribute('data-root')||'',B=D.body;
var $=function(s,c){return (c||D).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))};
var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var jget=function(k,d){try{var v=JSON.parse(ls.get(k));return v==null?d:v}catch(e){return d}};
var el=function(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

/* theme (shares the "theme" key with the calculator pages) */
function setTheme(t){H.setAttribute('data-theme',t);ls.set('theme',t)}
$$('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){setTheme(H.getAttribute('data-theme')==='dark'?'light':'dark')})});

/* drawer menu */
var mb=$('#openMenu');
function menu(open){B.classList.toggle('open',open);if(mb)mb.setAttribute('aria-expanded',open?'true':'false');if(open){var c=$('#closeMenu');if(c)c.focus()}else if(mb)mb.focus()}
if(mb){mb.addEventListener('click',function(){menu(true)});['#closeMenu','.ov'].forEach(function(s){var x=$(s);if(x)x.addEventListener('click',function(){menu(false)})});
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&B.classList.contains('open'))menu(false)})}

/* recent lessons + continue card */
function recents(){return jget('ph.recent',[])}
function saveRecent(item){var r=recents().filter(function(x){return x.u!==item.u});r.unshift(item);ls.set('ph.recent',JSON.stringify(r.slice(0,8)))}
function link(item){var a=el('a','row');a.href=R+item.u;var n=el('span','num','\u25B6');var d=el('div');d.appendChild(el('strong','',item.t));d.appendChild(el('small','',item.s+' \u00B7 '+item.c+(item.p?' \u00B7 '+item.p+'% read':'')));a.appendChild(n);a.appendChild(d);return a}
var cont=$('#cont');
if(cont){var r=recents();if(r.length){cont.textContent='';r.slice(0,cont.getAttribute('data-n')==='all'?8:1).forEach(function(i){cont.appendChild(link(i))})}}

/* reading page */
if(B.getAttribute('data-page')==='chapter'){
 var u=B.getAttribute('data-u'),item={u:u,t:B.getAttribute('data-t'),s:B.getAttribute('data-s'),c:B.getAttribute('data-c'),p:0};
 var bar=$('#rp'),prev=(recents().filter(function(x){return x.u===u})[0]||{}).p||0;item.p=prev;saveRecent(item);
 var tick=false;function prog(){tick=false;var h=H.scrollHeight-H.clientHeight,p=h>0?Math.min(100,Math.round(H.scrollTop/h*100)):0;if(bar)bar.style.width=p+'%';if(p>item.p){item.p=p;saveRecent(item)}}
 addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});prog();
 var sv=parseFloat(ls.get('ph.fs3'))||0,rd=$('.reader'),fs=sv||(rd?parseFloat(getComputedStyle(rd).fontSize):14.5)||14.5,dn=$('#fdn'),up=$('#fup');
 function setFs(n,keep){fs=Math.max(12.5,Math.min(20,Math.round(n*2)/2));H.style.setProperty('--fs',fs+'px');if(keep)ls.set('ph.fs3',String(fs));if(dn)dn.disabled=fs<=12.5;if(up)up.disabled=fs>=20}
 if(sv)setFs(sv);else{if(dn)dn.disabled=fs<=12.5;if(up)up.disabled=fs>=20}
 if(dn)dn.addEventListener('click',function(){setFs(fs-1,true)});if(up)up.addEventListener('click',function(){setFs(fs+1,true)});
 var done=$('#markdone');function isDone(){return jget('ph.done',[]).indexOf(u)>-1}
 function paint(){if(done){var d=isDone();done.setAttribute('aria-pressed',d?'true':'false');done.textContent=d?'\u2713 Completed':'Mark as completed'}}
 if(done){done.addEventListener('click',function(){var a=jget('ph.done',[]),i=a.indexOf(u);if(i>-1)a.splice(i,1);else a.push(u);ls.set('ph.done',JSON.stringify(a));paint()});paint()}
}
/* subject page ticks */
$$('.row[data-u]').forEach(function(r){if(jget('ph.done',[]).indexOf(r.getAttribute('data-u'))>-1)r.classList.add('done')});


/* home: today's plan summary (reads the planner's local data) */
var tpn=$('#todayplan');
if(tpn){try{var pl=JSON.parse(ls.get('ph.plan')||'null'),d=new Date(),k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),ts=((pl&&pl.tasks)||[]).filter(function(t){return t.date===k});
 if(ts.length){tpn.textContent='';var dn=ts.filter(function(t){return t.done}).length;ts.slice(0,3).forEach(function(t){var r=el('a','row');r.href=R+'planner.html';var n=el('span','num',t.done?'\u2713':'\u2022');var x=el('div');x.appendChild(el('strong','',t.title));x.appendChild(el('small','',[t.subj,t.time].filter(Boolean).join(' \u00B7 ')));r.appendChild(n);r.appendChild(x);if(t.done)r.classList.add('done');tpn.appendChild(r)});
  tpn.appendChild(el('p','',dn+' of '+ts.length+' done today'))}}catch(e){}}

/* calculators filter */
var cf=$('#cfilter');
if(cf){var items=$$('[data-name]'),secs=$$('[data-sec]');cf.addEventListener('input',function(){var q=cf.value.trim().toLowerCase();items.forEach(function(i){i.hidden=q&&i.getAttribute('data-name').indexOf(q)<0});secs.forEach(function(s){s.hidden=!$$('[data-name]:not([hidden])',s).length});var e=$('#cempty');if(e)e.hidden=!!$$('[data-name]:not([hidden])').length})}

/* search page */
var sp=$('#sresults');
if(sp){
 var inp=$('#sq'),chips=$('#schips'),cat='All',data=null,cats=['All','Lessons','Calculators','Subjects','Pages'];
 var norm=function(s){return (s||'').toLowerCase().replace(/[^a-z0-9\u2080-\u2089\s]/g,' ')};
 function score(e,t){var T=norm(e[0]),S=norm(e[3]),sc=0;for(var i=0;i<t.length;i++){var w=t[i],p=T.indexOf(w);if(p<0&&S.indexOf(w)<0)return 0;sc+=p<0?1:(p===0||T.charAt(p-1)===' '?6:3)}if(T.trim()===t.join(' '))sc+=8;return sc}
 function show(){
  var q=inp.value.trim();sp.textContent='';
  if(!q){var m=el('p','','Type a topic, subject or calculator name.');m.style.color='var(--muted)';sp.appendChild(m);return}
  var t=norm(q).split(/\s+/).filter(Boolean),out=[];
  data.forEach(function(e){if(cat!=='All'&&e[2]!==cat)return;var s=score(e,t);if(s)out.push([s,e])});
  out.sort(function(a,b){return b[0]-a[0]||(a[1][0]<b[1][0]?-1:1)});
  if(!out.length){var c=el('div','card empty');var ic=el('span','ic','?');var d=el('div');d.appendChild(el('strong','','No results for \u201C'+q+'\u201D'));d.appendChild(el('p','','Check the spelling, try a shorter word such as \u201Cmole\u201D, \u201Cnoun\u201D or \u201Cpercentage\u201D, or browse Learn, Library and Calculators.'));c.appendChild(ic);c.appendChild(d);sp.appendChild(c);return}
  var box=el('div','card res');out.slice(0,40).forEach(function(o){var e=o[1],a=el('a');a.href=R+e[1];var d=el('div');d.appendChild(el('strong','',e[0]));if(e[3])d.appendChild(el('small','',e[3]));a.appendChild(d);a.appendChild(el('span','tag',e[2]));box.appendChild(a)});
  sp.appendChild(box);if(out.length>40){var m2=el('p','','Showing the best 40 of '+out.length+' results. Add another word to narrow them down.');m2.style.color='var(--muted)';sp.appendChild(m2)}
 }
 cats.forEach(function(c){var b=el('button','',c);b.type='button';b.setAttribute('aria-pressed',c==='All'?'true':'false');b.addEventListener('click',function(){cat=c;$$('button',chips).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});if(data)show()});chips.appendChild(b)});
 var q0=new URLSearchParams(location.search).get('q');if(q0)inp.value=q0;
 inp.addEventListener('input',function(){if(history.replaceState)history.replaceState(null,'',inp.value?'?q='+encodeURIComponent(inp.value):location.pathname);if(data)show()});
 fetch(R+'search.json').then(function(r){return r.json()}).then(function(j){data=j;show()}).catch(function(){sp.textContent='Search could not load. Please refresh the page.'});
}
})();
