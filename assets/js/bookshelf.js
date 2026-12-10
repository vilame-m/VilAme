/* Set each data-book-url in bookshelf/index.html to activate that work button. */
document.querySelectorAll('[data-book-link]').forEach((link)=>{
  const url=(link.dataset.bookUrl||'').trim();
  if(url){
    link.setAttribute('href',url);
    link.closest('.shelf-card')?.removeAttribute('hidden');
    link.removeAttribute('aria-disabled');
    link.removeAttribute('tabindex');
    const status=link.querySelector('[data-book-link-status]');
    if(status) status.textContent='作品を読む';
  }else{
    link.closest('.shelf-card')?.setAttribute('hidden','');
    link.removeAttribute('href');
    link.setAttribute('aria-disabled','true');
    link.setAttribute('tabindex','-1');
  }
});