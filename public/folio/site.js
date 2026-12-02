(() => {
  const menu=document.querySelector('#menu'), toggle=document.querySelector('#menuButton');
  function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(menu.classList.toggle('open'))));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.classList.contains('open')){closeMenu();toggle.focus();}});
  document.addEventListener('click',e=>{if(e.target.closest('a') || !e.target.closest('.bar'))closeMenu();});
  const navLinks=[...menu.querySelectorAll('a')];
  function markSection(){
    let current;
    for(const link of navLinks){
      const rect=document.querySelector(link.hash).getBoundingClientRect();
      if(rect.top<=160 && rect.bottom>=160)current=link;
    }
    navLinks.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  }
  let scheduled=false;
  window.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;markSection();});},{passive:true});
  markSection();
  const index=document.querySelector('#proyekLain');
  function openIndex(){if(location.hash==='#proyekLain')index.open=true;}
  window.addEventListener('hashchange',openIndex);openIndex();
  document.querySelector('a[href="#proyekLain"]').addEventListener('click',()=>{index.open=true;});
  const time=document.querySelector('#localTime');
  const clock=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function updateClock(){time.textContent=clock.format(new Date())+' WIB';}
  updateClock();setInterval(updateClock,30000);
  const photos=[...document.querySelectorAll('[data-photo]')];
  photos.forEach(button=>button.addEventListener('click',()=>{
    const portrait=document.querySelector('#portrait');portrait.src=button.dataset.photo;portrait.alt=button.dataset.alt;
    photos.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
  }));
  const viewer=document.querySelector('#viewer');
  const viewerLink=document.querySelector('#viewerLink');
  let openedBy;
  for(const card of document.querySelectorAll('[data-detail]'))card.addEventListener('click',()=>{
    openedBy=card;
    const original=card.querySelector('img'),large=document.querySelector('#viewerImage');
    large.src=original.currentSrc||original.src;large.alt=original.alt;
    document.querySelector('#viewerLabel').textContent=card.dataset.label;
    document.querySelector('#viewerTitle').textContent=card.querySelector('h3').textContent;
    document.querySelector('#viewerDescription').textContent=card.dataset.detail;
    viewerLink.hidden=card.classList.contains('illustrated');
    if(card.dataset.link){
      viewerLink.textContent='Lihat repositori di GitHub';viewerLink.href=card.dataset.link;
      viewerLink.target='_blank';viewerLink.removeAttribute('download');
    }else{
      viewerLink.textContent='Unduh gambar';viewerLink.href=large.src;viewerLink.target='_self';
      viewerLink.download=card.querySelector('h3').textContent+'.webp';
    }
    viewer.showModal();viewer.scrollTop=0;viewer.querySelector('button').focus({preventScroll:true});
  });
  viewer.querySelector('.x').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{
    if(e.target!==viewer)return;
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)viewer.close();
  });
  viewer.addEventListener('close',()=>openedBy?.focus({preventScroll:true}));
  const archive=[...document.querySelectorAll('.archiveCard')],filters=[...document.querySelectorAll('[data-filter]')];
  const search=document.querySelector('#searchArchive'),more=document.querySelector('#showMore');
  let category='Semua',limit=6;
  function render(){
    const term=search.value.trim().toLocaleLowerCase('id');
    const matches=archive.filter(card=>(category==='Semua'||card.dataset.group===category) &&
      (card.textContent+' '+card.dataset.detail).toLocaleLowerCase('id').includes(term));
    const visible=new Set(matches.slice(0,limit));
    archive.forEach(card=>{card.hidden=!visible.has(card);});
    document.querySelector('#archiveCount').textContent=visible.size+' dari '+matches.length+' entri';
    document.querySelector('#empty').hidden=matches.length>0;
    more.hidden=matches.length<=limit;
  }
  filters.forEach(button=>button.addEventListener('click',()=>{
    category=button.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));limit=6;render();
  }));
  search.addEventListener('input',()=>{limit=6;render();});
  more.addEventListener('click',()=>{
    const firstNew=archive.filter(x=>x.hidden);limit+=6;render();
    firstNew.find(x=>!x.hidden)?.focus({preventScroll:true});
  });
  render();
})();
