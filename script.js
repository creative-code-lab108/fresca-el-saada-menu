const slides=[...document.querySelectorAll(".slide")],dotsWrap=document.querySelector(".slider-dots");let current=0;
function showSlide(index){current=(index+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle("active",i===current));[...dotsWrap.children].forEach((d,i)=>d.classList.toggle("active",i===current));}
slides.forEach((_,i)=>{const d=document.createElement("button");d.type="button";d.setAttribute("aria-label",`عرض الصورة ${i+1}`);d.addEventListener("click",()=>showSlide(i));dotsWrap.appendChild(d);});
document.querySelector(".prev").addEventListener("click",()=>showSlide(current-1));document.querySelector(".next").addEventListener("click",()=>showSlide(current+1));showSlide(0);
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
