const formulaSlider = ({
  wrap = ".wrapper_small.desktop-hide",
  slide = ".formula-slider__slide",
  slideActive = "formula-slide-active",
  auto = true,
  timeInterval = 2000,
} = {}) => {
  const sliderBlock = document.querySelector(wrap);
  if (!sliderBlock) return;

  const slides = sliderBlock.querySelectorAll(slide);
  if (!slides.length) return;

  let currentSlide = 0;
  let interval;
  const mediaQuery = window.matchMedia("(max-width: 1024px)");

  const goTo = (index) => {
    slides[currentSlide].classList.remove(slideActive);
    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add(slideActive);
  };

  const autoSlide = () => {
    goTo(currentSlide + 1);
  };

  const startSlide = (timer = timeInterval) => {
    if (auto) {
      interval = setInterval(autoSlide, timer);
    }
  };

  const stopSlide = () => {
    clearInterval(interval);
  };
  sliderBlock.addEventListener("click", (e) => {
    if (!mediaQuery.matches) return;
    if (!e.target.closest(".slider-arrow")) return;

    stopSlide();

    if (e.target.closest("#formula-arrow_left")) {
      goTo(currentSlide - 1);
    } else if (e.target.closest("#formula-arrow_right")) {
      goTo(currentSlide + 1);
    }

    startSlide();
  });

  const enableSlider = () => {
    goTo(0);
  };

  const disableSlider = () => {
    stopSlide();
    slides.forEach((slide) => slide.classList.remove(slideActive));
    currentSlide = 0;
  };

  mediaQuery.addEventListener("change", (e) => {
    if (e.matches) {
      enableSlider();
    } else {
      disableSlider();
    }
  });

  if (mediaQuery.matches) {
    enableSlider();
  }
};

export default formulaSlider;
