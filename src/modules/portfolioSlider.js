const portfolioSlider = () => {
  const wrap = document.querySelector(".portfolio-slider-wrap");
  const slider = wrap?.querySelector(".portfolio-slider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".portfolio-slider__slide");
  const arrowLeft = document.getElementById("portfolio-arrow_left");
  const arrowRight = document.getElementById("portfolio-arrow_right");
  const counterCurrent = wrap.querySelector(".slider-counter-content__current");
  const counterTotal = wrap.querySelector(".slider-counter-content__total");

  const visible = 3;
  const maxIndex = slides.length - visible;
  let current = 0;

  const update = () => {
    slides.forEach((slide, i) => {
      slide.style.display =
        i >= current && i < current + visible ? "flex" : "none";
    });

    arrowLeft.style.display = current === 0 ? "none" : "flex";
    arrowRight.style.display = current === maxIndex ? "none" : "flex";

    if (counterCurrent) counterCurrent.textContent = current + 1;
    if (counterTotal) counterTotal.textContent = maxIndex + 1;
  };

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
