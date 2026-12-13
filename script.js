const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const menu=$('.menu'),nav=$('#nav'),story=$('.story');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rise').forEach(el=>io.observe(el))}
if(story){const draw=()=>{const b=story.getBoundingClientRect();story.style.setProperty('--draw',Math.min(1,Math.max(0,(innerHeight*.8-b.top)/b.height)))};addEventListener('scroll',draw,{passive:true});draw()}
if(window.AMENIA_FA){const els=$$('[data-i18n]'),en=new Map([...els].map(el=>[el,el.innerHTML])),title=document.title;
const set=l=>{const fa=l==='fa';document.documentElement.lang=l;document.documentElement.dir=fa?'rtl':'ltr';els.forEach(el=>el.innerHTML=(fa&&AMENIA_FA[el.dataset.i18n])||en.get(el));document.title=fa?'امنیا | زعفران ایرانی':title;$$('.lang').forEach(b=>{b.classList.toggle('active',b.dataset.lang===l);b.setAttribute('aria-pressed',b.dataset.lang===l)});try{localStorage.setItem('amenia-language',l)}catch(e){}};
$$('.lang').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));let l='en';try{l=localStorage.getItem('amenia-language')==='fa'?'fa':'en'}catch(e){}set(l)}
