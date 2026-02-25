let LANG="en";
let lenisInstance=null;

const I18N={
  en:{
    loadTitle:"Loading CLS 63",
    loadHint:"Preparing experience",
    heroTitle:"CLS 63 Experience",
    heroSub:"Interactive 3D Portfolio",
    heroBtn:"Enter Experience",
    hint:"Scroll to explore",
    dragBtn:"Drag 3D",
    dragBtnOff:"Exit Drag",
    nav1:"Performance",
    nav2:"Details",
    nav3:"CLS Power",
    nav4:"Contact",
    topBtn:"Top",
    k1:"Performance",
    t1:"Power meets clean design",
    d1:"I build UI/UX and web experiences that feel fast, smooth, and premium.",
    k2:"Details",
    t2:"Focus on the small things",
    d2:"Micro-interactions, typography, spacing, motion — everything matters.",
    k3:"Project",
    t3:"CLS Power",
    d3:"A clean, cinematic 3D experience focused on a performance sedan.",
    csSpec:"Key specs",
    csSpecText:"V8 power, aggressive stance, premium interior, and refined comfort.",
    csDetails:"Details I highlight",
    csDetailsText:"Front lights, wheels & brakes, body lines, and the overall silhouette.",
    csWhy:"Why this project",
    csWhyText:"To show my ability to combine UI/UX, typography, motion, and a 3D scene into one premium landing experience.",
    k4:"Contact",
    t4:"Let’s work together",
    d4:"Ready for freelance or full-time opportunities.",
    email:"Email",
    github:"GitHub",
    behance:"Behance",
    instagram:"Instagram",
  },
  ka:{
    loadTitle:"იტვირთება CLS 63",
    loadHint:"ვამზადებთ გამოცდილებას",
    heroTitle:"CLS 63 — გამოცდილება",
    heroSub:"ინტერაქტიული 3D პორტფოლიო",
    heroBtn:"შესვლა გამოცდილებაში",
    hint:"ჩამოსქროლე",
    dragBtn:"3D ტრიალი",
    dragBtnOff:"დაბრუნება",
    nav1:"წარმადობა",
    nav2:"დეტალები",
    nav3:"CLS Power",
    nav4:"კონტაქტი",
    topBtn:"ზემოთ",
    k1:"წარმადობა",
    t1:"ძალა და სუფთა დიზაინი",
    d1:"ვქმნი UI/UX დიზაინს და ვებ-გამოცდილებებს, რომლებიც არის სწრაფი, გლუვი და პრემიუმ.",
    k2:"დეტალები",
    t2:"ყურადღება პატარა რამეებზე",
    d2:"მიკრო-ინტერაქციები, ტიპოგრაფია, დაშორებები, მოძრაობა — ყველაფერს აქვს მნიშვნელობა.",
    k3:"პროექტი",
    t3:"CLS Power",
    d3:"სუფთა და კინემატოგრაფიული 3D გამოცდილება, რომელიც ფოკუსირებულია ძლიერ სედანზე.",
    csSpec:"ძირითადი მახასიათებლები",
    csSpecText:"V8 ძალა, აგრესიული სილუეტი, პრემიუმ ინტერიერი და კომფორტი.",
    csDetails:"რა დეტალებზე ვაკეთებ აქცენტს",
    csDetailsText:"ფარები, დისკები და მუხრუჭები, კორპუსის ხაზები და მთლიანად სილუეტი.",
    csWhy:"რატომ ეს პროექტი",
    csWhyText:"იმისთვის, რომ ვაჩვენო როგორ ვაერთიანებ UI/UX-ს, ტიპოგრაფიას, motion-ს და 3D სცენას ერთ პრემიუმ ლენდინგში.",
    k4:"კონტაქტი",
    t4:"მოდი ერთად ვიმუშაოთ",
    d4:"მზად ვარ ფრილანსისთვის ან სრულ განაკვეთზე სამუშაოსთვის.",
    email:"ემეილი",
    github:"გითჰაბი",
    behance:"ბიჰანსი",
    instagram:"ინსტაგრამი",
  }
};

function applyLang(){
  const dict=I18N[LANG];
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(dict[key]) el.textContent=dict[key];
  });
  const langBtn=document.getElementById("langBtn");
  if(langBtn) langBtn.textContent=(LANG==="en")?"KA":"EN";
  const dragOn=document.body.classList.contains("dragOn");
  const dragBtn=document.getElementById("dragBtn");
  if(dragBtn) dragBtn.textContent=dragOn?dict.dragBtnOff:dict.dragBtn;
}

function toggleLang(){
  LANG=(LANG==="en")?"ka":"en";
  applyLang();
}

function startSite(){
  document.getElementById("start")?.classList.add("hidden");
  window.scrollTo({top:window.innerHeight*0.15,behavior:"smooth"});
}

function toggleDrag(){
  document.body.classList.toggle("dragOn");
  applyLang();
}

function scrollToId(id){
  const el=document.getElementById(id);
  if(!el) return;
  if(lenisInstance) lenisInstance.scrollTo(el,{duration:1.05,offset:0});
  else el.scrollIntoView({behavior:"smooth",block:"start"});
}

document.querySelectorAll(".navBtn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const id=btn.getAttribute("data-go");
    if(id) scrollToId(id);
  });
});

const revealEls=document.querySelectorAll(".reveal");
const io=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show");});},{threshold:.2});
revealEls.forEach(el=>io.observe(el));

const hint=document.getElementById("hint");
let hintHidden=false;
window.addEventListener("scroll",()=>{if(!hintHidden&&window.scrollY>120){hint.classList.add("hide");hintHidden=true;}});

const viewer=document.querySelector(".viewer");
const overlay=document.querySelector(".overlay");
function cinematic(){
  const maxScroll=document.body.scrollHeight-window.innerHeight;
  const p=maxScroll>0?Math.min(1,window.scrollY/maxScroll):0;
  const scale=1+p*0.12;
  if(viewer) viewer.style.transform=`scale(${scale})`;
  if(overlay) overlay.style.opacity=(0.9+p*0.1).toString();
}
window.addEventListener("scroll",cinematic,{passive:true});
cinematic();

function startLoader(){
  const loader=document.getElementById("loader");
  const fill=document.getElementById("loaderFill");
  const pct=document.getElementById("loaderPct");
  const frame=document.getElementById("sketchfabFrame");
  let v=0;
  const timer=setInterval(()=>{
    v=Math.min(95, v + Math.random()*7);
    if(fill) fill.style.width=v.toFixed(0)+"%";
    if(pct) pct.textContent=v.toFixed(0)+"%";
  },120);
  function finish(){
    clearInterval(timer);
    if(fill) fill.style.width="100%";
    if(pct) pct.textContent="100%";
    setTimeout(()=>{ loader?.classList.add("hide"); },250);
    setTimeout(()=>{ loader?.remove(); },1100);
  }
  frame?.addEventListener("load",finish);
  setTimeout(finish,4000);
}
startLoader();

const topBtn=document.getElementById("topBtn");
function goTop(){
  if(lenisInstance) lenisInstance.scrollTo(0,{duration:1.1});
  else window.scrollTo({top:0,behavior:"smooth"});
}
topBtn?.addEventListener("click",goTop);

function updateTopBtn(){
  if(!topBtn) return;
  if(window.scrollY>600) topBtn.classList.add("show");
  else topBtn.classList.remove("show");
}
window.addEventListener("scroll",updateTopBtn,{passive:true});
updateTopBtn();

const navBtns=[...document.querySelectorAll(".navBtn")];
function setActive(id){
  navBtns.forEach(b=>b.classList.toggle("active",b.getAttribute("data-go")===id));
}
const sections=["s1","s2","s3","s4"].map(id=>document.getElementById(id)).filter(Boolean);
const secIO=new IntersectionObserver((entries)=>{
  let best=null;
  entries.forEach(e=>{
    if(e.isIntersecting){
      if(!best || e.intersectionRatio>best.intersectionRatio) best=e;
    }
  });
  if(best && best.target?.id) setActive(best.target.id);
},{threshold:[0.25,0.4,0.55,0.7]});
sections.forEach(s=>secIO.observe(s));
setActive("s1");

const progressBar=document.getElementById("progressBar");
function updateProgress(){
  if(!progressBar) return;
  const max=document.body.scrollHeight-window.innerHeight;
  const p=max>0?(window.scrollY/max):0;
  progressBar.style.width=(Math.min(1,Math.max(0,p))*100).toFixed(1)+"%";
}
window.addEventListener("scroll",updateProgress,{passive:true});
updateProgress();

document.getElementById("enterBtn")?.addEventListener("click",startSite);
document.getElementById("langBtn")?.addEventListener("click",toggleLang);
document.getElementById("dragBtn")?.addEventListener("click",toggleDrag);

applyLang();

if(typeof Lenis!=="undefined"){
  lenisInstance=new Lenis();
  function raf(time){
    lenisInstance.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}