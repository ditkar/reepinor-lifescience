(()=> {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');};
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  document.getElementById('year').textContent=new Date().getFullYear();
  const products = {
    alfanorm: {name:'Alfanorm',formulation:'Alpha Keto Analogue Tablet',body:'Alfanorm is an alpha keto analogue formulation featured in Reepinor Lifescience’s nephrology portfolio. Please request the approved product literature from our team for complete information, including indications and usage.'},
    prefiber: {name:'Prefiber',formulation:'Pre-Probiotics',body:'Prefiber is a pre- and probiotic formulation focused on gut microbiota support. Please contact our team for complete product information, including approved details and availability.'},
    rerome: {name:'Rerome',formulation:'400 mg / 800 mg Tablets',body:'Rerome is a phosphate binder in our nephrology portfolio, available in the 400 mg and 800 mg tablet strengths listed on the company website. Please request approved product literature for prescribing information.'}
  };
  const dialog=document.getElementById('product-dialog');
  let current=null;
  document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{
    current=products[button.dataset.product];
    document.getElementById('dialog-title').textContent=current.name;
    document.getElementById('dialog-formulation').textContent=current.formulation;
    document.getElementById('dialog-body').textContent=current.body;
    dialog.showModal();
  }));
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
