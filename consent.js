/* Phademy cookie choice and Google Analytics for the platform pages.
   Same Analytics ID and same saved choice ("consent" in localStorage) as the calculator pages, so a visitor decides once for the whole site.
   Analytics storage stays denied until the visitor accepts. */
(function(){
'use strict';
var GA_ID='G-94F924B79M',D=document,R=D.documentElement.getAttribute('data-root')||'';
var ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
window.dataLayer=window.dataLayer||[];
if(!window.gtag){window.gtag=function(){dataLayer.push(arguments)}}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
if(ls.get('consent')==='yes')gtag('consent','update',{analytics_storage:'granted'});
gtag('js',new Date());
var am=(matchMedia('(display-mode:standalone)').matches||navigator.standalone)?'installed_app':'browser';
gtag('set','user_properties',{app_mode:am});gtag('config',GA_ID,{app_mode:am});
var s=D.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;D.head.appendChild(s);
function banner(){
  if(D.getElementById('cbanner'))return;
  var d=D.createElement('div');d.id='cbanner';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choices');
  var p=D.createElement('p');p.appendChild(D.createTextNode('We use cookies to understand how Phademy is used and to improve it. You can accept or decline. '));
  var a=D.createElement('a');a.href=R+'privacy.html';a.textContent='Privacy Policy';p.appendChild(a);
  var b=D.createElement('div');b.className='cb';
  function mk(id,t,v){var x=D.createElement('button');x.type='button';x.id=id;x.textContent=t;x.addEventListener('click',function(){ls.set('consent',v);try{gtag('consent','update',{analytics_storage:v==='yes'?'granted':'denied'})}catch(e){}d.remove()});return x}
  b.appendChild(mk('cno','Decline','no'));b.appendChild(mk('cyes','Accept','yes'));d.appendChild(p);d.appendChild(b);D.body.appendChild(d)}
function init(){
  var f=D.querySelector('.foot');
  if(f&&!D.getElementById('cookie-settings')){var l=D.createElement('a');l.href='#';l.id='cookie-settings';l.textContent='Cookie settings';l.addEventListener('click',function(e){e.preventDefault();banner()});var row=f.querySelectorAll('div')[1]||f;row.appendChild(l)}
  if(!ls.get('consent'))banner()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();
