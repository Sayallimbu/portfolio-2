const hamburger = document.querySelector(".mobileNav");
const mobileNavbar = document.querySelector(".mobileNavbar")
const cross = document.querySelector("#cross")
const bar = document.querySelector("#bar")

function openMobileNav(){
mobileNavbar.classList.toggle("active");
bar.classList.toggle("active")
cross.classList.toggle("active")
}
hamburger.addEventListener("click",  openMobileNav);


const currentYear = new Date().getFullYear();
document.getElementById("year").innerHTML = currentYear;