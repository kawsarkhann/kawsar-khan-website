const menu=document.getElementById('menu');const nav=document.getElementById('nav');const lang=document.getElementById('lang');let current='en';
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
lang.addEventListener('click',()=>{current=current==='en'?'bn':'en';document.documentElement.lang=current;document.querySelectorAll('[data-en][data-bn]').forEach(el=>{el.innerHTML=el.dataset[current];});lang.textContent=current==='en'?'বাংলা':'English';});
document.getElementById('year').textContent=new Date().getFullYear();