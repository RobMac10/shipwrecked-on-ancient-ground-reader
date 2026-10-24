(function(){
var K='sw-reader',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
var r=document.documentElement;function fs(v){st.fs=Math.max(.9,Math.min(1.6,v));r.style.setProperty('--fs',st.fs+'rem');save()}
if(st.fs)r.style.setProperty('--fs',st.fs+'rem');
var a=document.getElementById('fsm'),b=document.getElementById('fsp');
if(a){a.onclick=function(){fs((st.fs||1.12)-.08)};b.onclick=function(){fs((st.fs||1.12)+.08)}}
var m=document.getElementById('menu'),t=document.getElementById('toc');
if(m){m.onclick=function(){var o=t.hidden;t.hidden=!o;m.setAttribute('aria-expanded',o)};document.addEventListener('keydown',function(e){if(e.key==='Escape'){t.hidden=true;m.setAttribute('aria-expanded',false)}})}
var rd=document.getElementById('read'),bar=document.getElementById('bar');
if(rd&&rd.dataset.slug){var slug=rd.dataset.slug,tk;
 if(st.page===slug&&st.y>0){requestAnimationFrame(function(){window.scrollTo(0,st.y*(document.documentElement.scrollHeight-innerHeight))})}
 st.page=slug;save();
 addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight,f=h>0?scrollY/h:0;bar.style.width=(f*100)+'%';clearTimeout(tk);tk=setTimeout(function(){st.page=slug;st.y=f;save()},200)},{passive:true})}
var rs=document.getElementById('resume');if(rs&&st.page){rs.href=st.page+'/';rs.hidden=false}
var pop=document.getElementById('glpop');
document.addEventListener('click',function(e){var g=e.target.closest('.gl');if(g){var k=g.dataset.k;document.getElementById('glt').textContent=k;document.getElementById('gld').textContent=GL[k]||'';pop.hidden=false;pop.querySelector('.x').focus();return}
 if(!e.target.closest('#glpop'))pop.hidden=true});
pop.querySelector('.x').onclick=function(){pop.hidden=true};
var maps=document.querySelectorAll('.map');var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(red||!('IntersectionObserver' in window))maps.forEach(function(x){x.classList.add('done')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('go');io.unobserve(en.target)}})},{threshold:.35});maps.forEach(function(x){io.observe(x)})}
})();
