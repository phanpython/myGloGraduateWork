const popupPortfolio = () => {
  const popup = document.querySelector(".popup-portfolio");
  const popupSlider = popup?.querySelector(".popup-portfolio-slider");
  if (!popup || !popupSlider) return;

  const slides = popupSlider.querySelectorAll(".popup-portfolio-slider__slide");
  const arrowLeft = document.getElementById("popup_portfolio_left");
  const arrowRight = document.getElementById("popup_portfolio_right");
  const closeBtn = popup.querySelector(".popup-portfolio__close, .close");
  const textBlocks = popup.querySelectorAll(".popup-portfolio-text");

  const portfolioSlides = document.querySelectorAll(".portfolio-slider__slide");

  let current = 0;

  const changeSlide = (index) => {
    slides[current]?.classList.remove("slide-active");
    textBlocks[current].style.display = "none";
    if (index >= slides.length) {
      current = 0;
    } else if (index < 0) {
      current = slides.length - 1;
    } else {
      current = index;
    }
    slides[current].classList.add("slide-active");
    textBlocks[current].style.display = "flex";
  };

  portfolioSlides.forEach((slide, i) => {
    slide.addEventListener("click", () => {
      changeSlide(i);
      popup.classList.add("popup-active");
      document.body.style.overflow = "hidden";
    });
  });

  const close = () => {
    popup.classList.remove("popup-active");
    document.body.style.overflow = "";
  };

  arrowLeft?.addEventListener("click", () => changeSlide(current - 1));
  arrowRight?.addEventListener("click", () => changeSlide(current + 1));

  closeBtn?.addEventListener("click", close);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!popup.classList.contains("popup-active")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") changeSlide(current - 1);
    if (e.key === "ArrowRight") changeSlide(current + 1);
  });
};

export default popupPortfolio;
