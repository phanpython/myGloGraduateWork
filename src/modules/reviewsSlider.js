const reviewsSlider = () => {
  const reviews = document.getElementById("reviews");
  const sliderArrowLeft = document.getElementById("reviews-arrow_left");
  const sliderArrowRigth = document.getElementById("reviews-arrow_right");
  const slides = reviews.querySelectorAll(".reviews-slider__slide");
  const activeSlide = "reviews-slider__slide-active";

  let current = 0;

  const sliderReviews = (index) => {
    slides[current].classList.remove(activeSlide);
    current = (index + slides.length) % slides.length;
    slides[current].classList.add(activeSlide);
  };

  sliderArrowLeft.addEventListener("click", () => {
    sliderReviews(current - 1);
  });
  sliderArrowRigth.addEventListener("click", () => {
    sliderReviews(current + 1);
  });
};
export default reviewsSlider;
