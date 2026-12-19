const reviewsSlider = () => {
  const reviews = document.getElementById("reviews");
  const arrowLeft = document.getElementById("reviews-arrow_left");
  const arrowRight = document.getElementById("reviews-arrow_right");
  const slides = reviews.querySelectorAll(".reviews-slider__slide");
  const dots = reviews.querySelectorAll(".dot-reviews");
  const dotsBlock = reviews.querySelector(".slider-dots-reviews");
  const sliderBlock = reviews.querySelector(".reviews-slider-wrap");

  const activeSlide = "reviews-slider__slide-active";
  const activeDot = "dot_active";
  const timeInterval = 2000;

  let current = 0;
  let interval;

  const sliderReviews = (index) => {
    dots[current].classList.remove(activeDot);
    slides[current].classList.remove(activeSlide);
    current = (index + slides.length) % slides.length;
    dots[current].classList.add(activeDot);
    slides[current].classList.add(activeSlide);
  };

  const stopSlide = () => clearInterval(interval);

  const startSlide = (timer = timeInterval) => {
    stopSlide();
    interval = setInterval(() => sliderReviews(current + 1), timer);
  };

  arrowLeft.addEventListener("click", () => sliderReviews(current - 1));
  arrowRight.addEventListener("click", () => sliderReviews(current + 1));

  dotsBlock.addEventListener("click", (e) => {
    e.preventDefault();
    const dot = e.target.closest(".dot");
    if (!dot) return;
    sliderReviews([...dots].indexOf(dot));
  });

  sliderBlock.addEventListener("mouseenter", stopSlide);
  sliderBlock.addEventListener("mouseleave", () => startSlide());

  startSlide();
};

export default reviewsSlider;
