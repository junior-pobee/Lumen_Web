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
const revealTargets=document.querySelectorAll(".product-card,.journal-card,.intro-content,.section-heading,.innovation-copy,.closing-content,.footer-column,.motion-heading,.motion-panel,.motion-bottomline,.innovation-art,.intro-rule,.motion-gallery-heading,.motion-gallery-card");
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

const featureRail=document.querySelector(".feature-rail");
if(featureRail){
  const featureSlides=Array.from(featureRail.querySelectorAll(".feature-slide"));
  const previousButton=document.querySelector(".feature-prev");
  const nextButton=document.querySelector(".feature-next");
  const countLabel=document.querySelector(".feature-count");
  const progressFill=document.querySelector(".feature-progress span");
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIndex=0;
  let autoTimer=null;
  let resumeTimer=null;
  let interactionTimer=null;
  let paused=false;
  let pointerInside=false;
  const clampIndex=index=>Math.max(0,Math.min(featureSlides.length-1,index));
  const updateCarousel=()=>{
    const railBounds=featureRail.getBoundingClientRect();
    let nearest=0;
    let distance=Infinity;
    featureSlides.forEach((slide,index)=>{
      const current=Math.abs(slide.getBoundingClientRect().left-railBounds.left);
      if(current<distance){distance=current;nearest=index;}
    });
    activeIndex=nearest;
    if(countLabel)countLabel.textContent=String(activeIndex+1).padStart(2,"0")+" — "+String(featureSlides.length).padStart(2,"0");
    if(progressFill)progressFill.style.width=((activeIndex+1)/featureSlides.length*100)+"%";
  };
  const clearAuto=()=>{
    if(autoTimer!==null)window.clearTimeout(autoTimer);
    autoTimer=null;
  };
  const scheduleAuto=(delay=5200)=>{
    clearAuto();
    if(reducedMotion||paused||pointerInside)return;
    autoTimer=window.setTimeout(()=>{
      const next=activeIndex>=featureSlides.length-1?0:activeIndex+1;
      goToFeature(next,"auto");
    },delay);
  };
  const goToFeature=(index,source="manual")=>{
    const target=clampIndex(index);
    const slide=featureSlides[target];
    const railBounds=featureRail.getBoundingClientRect();
    const slideBounds=slide.getBoundingClientRect();
    featureRail.scrollTo({left:featureRail.scrollLeft+slideBounds.left-railBounds.left,behavior:reducedMotion?"auto":"smooth"});
    activeIndex=target;
    if(source==="manual")pauseForInteraction();
    updateCarousel();
    scheduleAuto(source==="auto"?5800:5800);
  };
  const pauseForInteraction=()=>{
    paused=true;
    clearAuto();
    if(resumeTimer!==null)window.clearTimeout(resumeTimer);
    if(interactionTimer!==null)window.clearTimeout(interactionTimer);
    interactionTimer=window.setTimeout(()=>{
      if(!pointerInside){
        paused=false;
        scheduleAuto(900);
      }
    },5000);
  };
  previousButton?.addEventListener("click",()=>goToFeature(activeIndex<=0?featureSlides.length-1:activeIndex-1));
  nextButton?.addEventListener("click",()=>goToFeature(activeIndex>=featureSlides.length-1?0:activeIndex+1));
  featureRail.addEventListener("scroll",()=>{
    updateCarousel();
    if(!paused&& !pointerInside)scheduleAuto(6000);
  },{passive:true});
  featureRail.addEventListener("pointerdown",pauseForInteraction,{passive:true});
  featureRail.addEventListener("touchstart",pauseForInteraction,{passive:true});
  featureRail.addEventListener("wheel",pauseForInteraction,{passive:true});
  featureRail.addEventListener("keydown",pauseForInteraction);
  featureRail.addEventListener("pointerenter",()=>{
    pointerInside=true;
    paused=true;
    clearAuto();
    if(interactionTimer!==null)window.clearTimeout(interactionTimer);
  });
  featureRail.addEventListener("pointerleave",()=>{
    pointerInside=false;
    if(interactionTimer!==null)window.clearTimeout(interactionTimer);
    interactionTimer=window.setTimeout(()=>{
      paused=false;
      scheduleAuto(1200);
    },5000);
  });
  window.addEventListener("resize",updateCarousel,{passive:true});
  updateCarousel();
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
