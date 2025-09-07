document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav ul");
  navToggle.addEventListener("click", () => {
    mainNav.style.display = mainNav.style.display === "flex" ? "none" : "flex";
  });

  let slideIndex = 0;
  const slides = document.querySelectorAll(".slide");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  let autoSlide;

  function showSlides(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    slides.forEach(slide => slide.style.display = "none");
    slides[slideIndex].style.display = "block";
  }

  function autoSlides() {
    slideIndex++;
    showSlides(slideIndex);
    autoSlide = setTimeout(autoSlides, 4000);
  }

  // Initialize
  showSlides(slideIndex);
  autoSlides();

  // Manual controls
  next.addEventListener("click", () => {
    clearTimeout(autoSlide);
    slideIndex++;
    showSlides(slideIndex);
    autoSlides();
  });

  prev.addEventListener("click", () => {
    clearTimeout(autoSlide);
    slideIndex--;
    showSlides(slideIndex);
    autoSlides();
  });
});
