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
const revealTargets=document.querySelectorAll(".product-card,.journal-card,.intro-content,.section-heading,.innovation-copy,.closing-content,.footer-column");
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

const motionSections=document.querySelectorAll(".intro-section,.products-section,.innovation-section,.journal-section,.closing-section");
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
  let resumeAt=0;
  let scrollTimer=null;
  let interactionTimer=null;
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const updateProductProgress=()=>{
    const maxScroll=Math.max(0,productRail.scrollWidth-productRail.clientWidth);
    const progress=maxScroll>0?Math.min(1,productRail.scrollLeft/maxScroll):0;
    productRail.style.setProperty("--rail-progress",String(progress));
    if(indicatorProgress)indicatorProgress.style.transform="scaleX("+Math.max(.035,progress)+")";
    if(productIndicator)productIndicator.classList.toggle("is-at-end",progress>=.985);
  };
  const pauseProductAutoScroll=()=>{
    resumeAt=Date.now()+2000;
    if(productIndicator)productIndicator.classList.add("is-paused");
    window.clearTimeout(interactionTimer);
    interactionTimer=window.setTimeout(()=>{
      if(productIndicator)productIndicator.classList.remove("is-paused");
    },2000);
  };
  ["pointerdown","touchstart","wheel","keydown"].forEach(eventName=>{
    productRail.addEventListener(eventName,pauseProductAutoScroll,{passive:true});
  });
  productRail.addEventListener("scroll",updateProductProgress,{passive:true});
  window.addEventListener("resize",updateProductProgress);
  const moveProductRail=()=>{
    if(reducedMotion||Date.now()<resumeAt)return;
    const cards=Array.from(productRail.querySelectorAll(".product-card"));
    if(cards.length<2)return;
    const railBounds=productRail.getBoundingClientRect();
    const nextCard=cards.find(card=>card.getBoundingClientRect().left>railBounds.left+18);
    const maxScroll=Math.max(0,productRail.scrollWidth-productRail.clientWidth);
    if(maxScroll<=4)return;
    if(!nextCard||productRail.scrollLeft>=maxScroll-12){
      productRail.scrollTo({left:0,behavior:"smooth"});
      return;
    }
    const cardBounds=nextCard.getBoundingClientRect();
    const target=productRail.scrollLeft+(cardBounds.left-railBounds.left);
    productRail.scrollTo({left:Math.min(target,maxScroll),behavior:"smooth"});
  };
  updateProductProgress();
  if(!reducedMotion)scrollTimer=window.setInterval(moveProductRail,2600);
}
