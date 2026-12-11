
// AI Smart Hub - Main JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Welcome message in browser console
  console.log("Welcome to AI Smart Hub!");

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

});
