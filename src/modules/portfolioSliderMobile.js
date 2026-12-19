const portfolioSliderMobile = () => {
  const wrap = document.querySelector(".portfolio-slider-wrap");
  const slider = wrap?.querySelector(".portfolio-slider-mobile");
  if (!slider) return;

  const frames = slider.querySelectorAll(".portfolio-slider__slide-frame");
  const arrowLeft = document.getElementById("portfolio-arrow-mobile_left");
  const arrowRight = document.getElementById("portfolio-arrow-mobile_right");
  const counterCurrent = wrap.querySelector(".slider-counter-content__current");
  const counterTotal = wrap.querySelector(".slider-counter-content__total");

  let current = 0;

  const displayQuery = window.matchMedia("(min-width: 575px)");

  const update = () => {
    frames.forEach((frame, i) => {
      frame.style.display = i === current ? "block" : "none";
    });

    if (displayQuery.matches) {
      arrowLeft.style.display = "none";
      arrowRight.style.display = "none";
      return;
    }

    arrowLeft.style.display = current === 0 ? "none" : "flex";
    arrowRight.style.display = current === frames.length - 1 ? "none" : "flex";

    if (counterCurrent) counterCurrent.textContent = current + 1;
    if (counterTotal) counterTotal.textContent = frames.length;
  };

  displayQuery.addEventListener("change", update);

  arrowLeft.addEventListener("click", () => {
    current = Math.max(current - 1, 0);
    update();
  });

  arrowRight.addEventListener("click", () => {
    current = Math.min(current + 1, frames.length - 1);
    update();
  });

  update();
};

export default portfolioSliderMobile;
