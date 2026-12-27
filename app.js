(()=> {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');};
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  document.getElementById('year').textContent=new Date().getFullYear();
  const cards=Array.from(document.querySelectorAll('.products .product'));
  const filters=Array.from(document.querySelectorAll('[data-filter]'));
  const toolbar=document.getElementById('catalogue-toolbar');
  toolbar.hidden=false;
  const applyFilter=family=>{
    let shown=0;
    cards.forEach(card=>{
      const visible=family==='all'||card.dataset.family===family;
      card.hidden=!visible;
      if(visible)shown++;
    });
    filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===family)));
    document.getElementById('catalogue-count').textContent=shown+' '+(shown===1?'product':'products');
  };
  filters.forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter)));
  const dialog=document.getElementById('product-dialog');
  const dialogPhoto=document.getElementById('dialog-photo');
  const dialogImage=document.getElementById('dialog-image');
  let current=null;
  cards.forEach(card=>{
    const button=card.querySelector('[data-product]');
    button.addEventListener('click',()=>{
      const image=card.querySelector('.product-photo img');
      const pack=card.dataset.pack;
      current={name:card.querySelector('h3').textContent,formulation:card.querySelector('.formulation').textContent};
      document.getElementById('dialog-title').textContent=current.name;
      document.getElementById('dialog-formulation').textContent=current.formulation;
      document.getElementById('dialog-body').textContent=pack?'Pack size: '+pack+'.':'Contact our team for confirmed product packaging and information.';
      dialogPhoto.hidden=!image;
      if(image){
        dialogImage.src=image.getAttribute('src');
        dialogImage.alt=image.alt;
        dialogPhoto.classList.toggle('tall',image.parentElement.classList.contains('tall'));
      }else{
        dialogImage.removeAttribute('src');
        dialogImage.alt='';
        dialogPhoto.classList.remove('tall');
      }
      dialog.showModal();
    });
  });
  document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const form=document.getElementById('enquiry-form');
  document.getElementById('product-enquiry').addEventListener('click',()=>{
    if(!current)return;
    form.elements.type.value=current.name+' product enquiry';
    dialog.close();
    document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    form.elements.name.focus({preventScroll:true});
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const type=data.get('type');
    const recipient=type==='General enquiry'?'contactus@reepinorlifescience.com':'sales@reepinorlifescience.com';
    const subject='Reepinor Lifescience: '+type;
    const content='Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nEnquiry: '+type+'\n\n'+data.get('message');
    const url='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(content);
    const status=document.getElementById('form-status');
    status.hidden=false;status.textContent='Your message is ready. Send it from your email app when it opens.';
    window.location.href=url;
  });
})();

/* Keep motion progressive, responsive, and respectful of OS accessibility settings. */
(()=>{
  const header=document.getElementById('header');
  const syncHeader=()=>header.classList.toggle('scrolled',window.scrollY>24);
  syncHeader();
  window.addEventListener('scroll',syncHeader,{passive:true});
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.15});
  document.querySelectorAll('.feature-grid,.about-image,.about-copy,.section-heading,.product,.commitment-intro,.value-list,.ethics-inner,.contact-info,.contact-form').forEach(el=>observer.observe(el));
})();
