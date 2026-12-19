const popupTransparency = () => {
  const popup = document.querySelector(".popup-transparency");
  const slider = popup?.querySelector(".popup-transparency-slider");
  if (!popup || !slider) return;

  const slides = slider.querySelectorAll(".popup-transparency-slider__slide");
  const arrowLeft = popup.querySelector(".popup-arrow_transparency_left");
  const arrowRight = popup.querySelector(".popup-arrow_transparency_right");
  const counterCurrent = popup.querySelector(
    ".slider-counter-content__current",
  );
  const counterTotal = popup.querySelector(".slider-counter-content__total");

  const docs = document.querySelectorAll(".transparency-item");

  let current = 0;

  const goTo = (index) => {
    slides[current]?.classList.remove("slide-active");
    current =
      index >= slides.length ? 0 : index < 0 ? slides.length - 1 : index;
    slides[current].classList.add("slide-active");
    if (counterCurrent) counterCurrent.textContent = current + 1;
    if (counterTotal) counterTotal.textContent = slides.length;
  };

  const openAt = (i) => {
    goTo(i);
    popup.classList.add("popup-active");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    popup.classList.remove("popup-active");
    document.body.style.overflow = "";
  };

  docs.forEach((doc, i) => doc.addEventListener("click", () => openAt(i)));

  arrowLeft?.addEventListener("click", () => goTo(current - 1));
  arrowRight?.addEventListener("click", () => goTo(current + 1));

  popup
    .querySelector(".close, .mobile-close")
    ?.addEventListener("click", close);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!popup.classList.contains("popup-active")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  goTo(0);
};

export default popupTransparency;
