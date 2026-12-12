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