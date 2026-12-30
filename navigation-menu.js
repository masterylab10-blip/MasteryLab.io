/* Main menu fallback for pages that do not load script.js. */
'use strict';
document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.navbar .nav-links[aria-label="Main navigation"]');
  const button=document.querySelector('.navbar .mobile-menu-btn');
  if(!nav||!button||button.hasAttribute('aria-controls'))return;
  nav.id ||= 'site-navigation';
  button.setAttribute('aria-controls',nav.id);
  button.setAttribute('aria-expanded','false');
  const close=()=>{nav.classList.remove('is-open');button.setAttribute('aria-expanded','false');};
  button.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',event=>{if(event.target.closest('a'))close();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('is-open')){close();button.focus();}});
  matchMedia('(min-width:1280px)').addEventListener('change',close);
});
