document.addEventListener("DOMContentLoaded", function () {
    const burger = document.querySelector(".hamburger");
    const menu = document.querySelector(".nav-links");
  
    burger.addEventListener("click", function () {
      menu.classList.toggle("active");
    });
  });