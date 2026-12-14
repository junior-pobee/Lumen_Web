const menuButton=document.querySelector(".menu-toggle");
const mobileMenu=document.querySelector(".mobile-menu");
if(menuButton&&mobileMenu){
  menuButton.addEventListener("click",()=>{
    const open=menuButton.getAttribute("aria-expanded")==="true";
    menuButton.setAttribute("aria-expanded",String(!open));
    menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");
    mobileMenu.classList.toggle("is-open",!open);
  });
  mobileMenu.querySelectorAll("a").forEach(link=>{
    link.addEventListener("click",()=>{
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open navigation");
      mobileMenu.classList.remove("is-open");
    });
  });
}
const year=document.querySelector("#year");
if(year)year.textContent=String(new Date().getFullYear());
const revealTargets=document.querySelectorAll(".product-card,.journal-card,.intro-content,.section-heading,.innovation-copy,.closing-content,.footer-column,.motion-heading,.motion-panel,.stage-core,.stage-note,.motion-bottomline,.innovation-art,.intro-rule");
revealTargets.forEach(element=>element.classList.add("reveal"));
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  revealTargets.forEach(element=>observer.observe(element));
}else{
  revealTargets.forEach(element=>element.classList.add("is-visible"));
}

const motionSections=document.querySelectorAll(".intro-section,.products-section,.innovation-section,.ecosystem-motion,.journal-section,.closing-section");
motionSections.forEach(section=>section.classList.add("motion-ready"));
if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("motion-in");
        sectionObserver.unobserve(entry.target);
      }
    });
  },{threshold:.14});
  motionSections.forEach(section=>sectionObserver.observe(section));
}else{
  motionSections.forEach(section=>section.classList.add("motion-in"));
}
const heroArt=document.querySelector(".hero-art");
if(heroArt&&window.matchMedia("(hover: hover) and (pointer: fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  heroArt.addEventListener("pointermove",event=>{
    const bounds=heroArt.getBoundingClientRect();
    const x=(event.clientX-bounds.left)/bounds.width-.5;
    const y=(event.clientY-bounds.top)/bounds.height-.5;
    heroArt.style.setProperty("--hero-shift-x",String(x*12)+"px");
    heroArt.style.setProperty("--hero-shift-y",String(y*12)+"px");
  });
  heroArt.addEventListener("pointerleave",()=>{
    heroArt.style.setProperty("--hero-shift-x","0px");
    heroArt.style.setProperty("--hero-shift-y","0px");
  });
}

const productRail=document.querySelector(".product-grid");
const productIndicator=document.querySelector(".product-scroll-indicator");
if(productRail){
  const indicatorProgress=productIndicator?.querySelector(".scroll-indicator-progress");
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let autoTimer=null;
  let resumeTimer=null;
  let paused=false;
  const updateProductProgress=()=>{
    const maxScroll=Math.max(0,productRail.scrollWidth-productRail.clientWidth);
    const progress=maxScroll>0?Math.min(1,productRail.scrollLeft/maxScroll):0;
    if(indicatorProgress)indicatorProgress.style.transform="scaleX("+Math.max(.035,progress)+")";
    if(productIndicator)productIndicator.classList.toggle("is-at-end",progress>=.985);
  };
  const clearAutoTimer=()=>{
    if(autoTimer!==null)window.clearTimeout(autoTimer);
    autoTimer=null;
  };
  const scheduleAuto=(delay=4600)=>{
    clearAutoTimer();
    if(reducedMotion||paused)return;
    autoTimer=window.setTimeout(moveProductRail,delay);
  };
  const pauseProductAutoScroll=()=>{
    paused=true;
    clearAutoTimer();
    if(productIndicator)productIndicator.classList.add("is-paused");
    if(resumeTimer!==null)window.clearTimeout(resumeTimer);
    resumeTimer=window.setTimeout(()=>{
      paused=false;
      if(productIndicator)productIndicator.classList.remove("is-paused");
      scheduleAuto(3600);
    },2000);
  };
  function moveProductRail(){
    if(reducedMotion||paused)return;
    const cards=Array.from(productRail.querySelectorAll(".product-card"));
    const maxScroll=Math.max(0,productRail.scrollWidth-productRail.clientWidth);
    if(cards.length<2||maxScroll<=4)return;
    const railBounds=productRail.getBoundingClientRect();
    const nextCard=cards.find(card=>card.getBoundingClientRect().left>railBounds.left+18);
    if(!nextCard||productRail.scrollLeft>=maxScroll-12){
      productRail.scrollTo({left:0,behavior:"smooth"});
    }else{
      const cardBounds=nextCard.getBoundingClientRect();
      const target=Math.min(productRail.scrollLeft+cardBounds.left-railBounds.left,maxScroll);
      productRail.scrollTo({left:target,behavior:"smooth"});
    }
    scheduleAuto(5200);
  }
  ["pointerdown","touchstart","wheel","keydown"].forEach(eventName=>{
    productRail.addEventListener(eventName,pauseProductAutoScroll,{passive:true});
  });
  productRail.addEventListener("pointerenter",pauseProductAutoScroll,{passive:true});
  productRail.addEventListener("scroll",updateProductProgress,{passive:true});
  window.addEventListener("resize",updateProductProgress,{passive:true});
  updateProductProgress();
  scheduleAuto(5200);
}

const motionStage=document.querySelector("[data-motion-stage]");
if(motionStage&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&window.matchMedia("(hover: hover) and (pointer: fine)").matches){
  motionStage.addEventListener("pointermove",event=>{
    const bounds=motionStage.getBoundingClientRect();
    const x=(event.clientX-bounds.left)/bounds.width-.5;
    const y=(event.clientY-bounds.top)/bounds.height-.5;
    motionStage.style.setProperty("--pointer-x",String(x));
    motionStage.style.setProperty("--pointer-y",String(y));
  });
  motionStage.addEventListener("pointerleave",()=>{
    motionStage.style.setProperty("--pointer-x","0");
    motionStage.style.setProperty("--pointer-y","0");
  });
}
