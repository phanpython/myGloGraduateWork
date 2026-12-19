const portfolioSlider = () => {
  const wrap = document.querySelector(".portfolio-slider-wrap");
  const slider = wrap?.querySelector(".portfolio-slider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".portfolio-slider__slide");
  const arrowLeft = document.getElementById("portfolio-arrow_left");
  const arrowRight = document.getElementById("portfolio-arrow_right");

  const visible = 3;
  const maxIndex = slides.length - visible;
  let current = 0;

  const mobileQuery = window.matchMedia("(max-width: 575px)");

  const update = () => {
    slides.forEach((slide, i) => {
      slide.style.display =
        i >= current && i < current + visible ? "flex" : "none";
    });

    if (mobileQuery.matches) {
      arrowLeft.style.display = "none";
      arrowRight.style.display = "none";
      return;
    }

    arrowLeft.style.display = current === 0 ? "none" : "flex";
    arrowRight.style.display = current === maxIndex ? "none" : "flex";
  };

  mobileQuery.addEventListener("change", update);

  arrowLeft.addEventListener("click", () => {
    current = Math.max(current - 1, 0);
    update();
  });

  arrowRight.addEventListener("click", () => {
    current = Math.min(current + 1, maxIndex);
    update();
  });

  update();
};

export default portfolioSlider;
