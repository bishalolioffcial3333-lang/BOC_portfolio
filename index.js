

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});




var typed = new Typed(".typing", {

  strings: [
    "Frontend Developer",
    "Computer Engineer",
    "UI/UX Designer",
    "JavaScript Developer"
  ],

  typeSpeed: 80,
  backSpeed: 50,
  loop: true

});




const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    themeBtn.classList.replace("fa-moon","fa-sun");
  }
  else{
    themeBtn.classList.replace("fa-sun","fa-moon");
  }

});




const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});




AOS.init({
  duration:1000,
  once:true
});




window.addEventListener("scroll",()=>{

  const header = document.querySelector("header");

  header.classList.toggle("sticky",window.scrollY > 50);

});