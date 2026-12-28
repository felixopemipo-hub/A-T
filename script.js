const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const toggle=$("#menuToggle"),nav=$("#nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});$$("a",nav).forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));const ci=$("#checkin"),co=$("#checkout"),d=new Date(),today=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);ci.min=today;co.min=today;ci.addEventListener("change",()=>{co.min=ci.value||today;if(co.value&&co.value<=ci.value)co.value=""});$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),name=String(f.get("name")||"").trim(),a=String(f.get("checkin")||""),b=String(f.get("checkout")||""),s=$("#formStatus");if(!name||!a||!b){s.textContent="Please complete your name and both dates.";return}if(b<=a){s.textContent="Your check-out date must be after your check-in date.";co.focus();return}const msg=["Hello A&T Presidential Hotel, I would like to make a room enquiry.",`Name: ${name}`,`Check-in: ${a}`,`Check-out: ${b}`,`Guests: ${f.get("guests")}`,`Room preference: ${f.get("room")}`,f.get("notes")?`Additional details: ${String(f.get("notes")).trim()}:"":""].filter(Boolean).join("\n");const whatsappNumber=""; // Add hotel's WhatsApp number in international format, digits only.
if(whatsappNumber){window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,"_blank","noopener");s.textContent="Your enquiry is ready in WhatsApp. Please send it to the hotel.";return}const link=document.createElement("a");link.href=`mailto:?subject=${encodeURIComponent("Room enquiry - A&T Presidential Hotel")}&body=${encodeURIComponent(msg)}`;link.textContent="Open your email app to send the enquiry";link.className="underlined-link";s.textContent="Your enquiry details are ready. Add the hotel's WhatsApp number in script.js to enable direct WhatsApp sending, or ";s.appendChild(link)});const items=$$(".gallery-item"),box=$("#lightbox"),photo=$("#lightboxImage"),caption=$("#lightboxCaption");let active=0,back=null;function show(i){active=(i+items.length)%items.length;photo.src=items[active].dataset.full;photo.alt=items[active].querySelector("img").alt;caption.textContent=items[active].dataset.caption}function open(i){back=document.activeElement;show(i);box.classList.add("open");box.setAttribute("aria-hidden","false");$("#lightboxClose").focus();document.body.style.overflow="hidden"}function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");document.body.style.overflow="";if(back)back.focus()}items.forEach((item,i)=>item.addEventListener("click",()=>open(i)));$("#lightboxClose").addEventListener("click",close);$("#lightboxPrev").addEventListener("click",()=>show(active-1));$("#lightboxNext").addEventListener("click",()=>show(active+1));box.addEventListener("click",e=>{if(e.target===box)close()});document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(active-1);if(e.key==="ArrowRight")show(active+1)});$("#year").textContent=new Date().getFullYear();
// Pointer-responsive 3D hero scene and scroll-in depth reveals.
const depthScene = document.querySelector('.hero-depth');
const heroScene = document.querySelector('.hero');
if (depthScene && heroScene && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroScene.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = heroScene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    depthScene.style.transform = `rotateY(${x * 13}deg) rotateX(${-y * 10}deg) translate3d(${x * 9}px,${y * 8}px,0)`;
  });
  heroScene.addEventListener('pointerleave', () => { depthScene.style.transform = ''; });
}
const revealTargets = document.querySelectorAll('.intro-photo,.gallery-item,.facility-list article,.location-card');
revealTargets.forEach((element) => element.classList.add('reveal-3d'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    });
  }, { threshold: .12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('in-view'));
}
