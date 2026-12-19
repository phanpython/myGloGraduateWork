const repairSlider = () => {
  const wrapRepair = document.querySelector(".nav-wrap-repair");
  const wrap = document.querySelector(".repair-types-slider-wrap");
  const typesRepair = wrap.querySelectorAll(".types-repair");
  const buttonsBlock = document.querySelector(".nav-wrap.nav-wrap-repair");
  const buttons = buttonsBlock.querySelectorAll(
    ".button_o.repair-types-nav__item",
  );
  const counterBlock = document.querySelector(
    ".slider-counter.slider-counter-repair.slider-counter-responsive",
  );
  const counter = counterBlock.querySelector(
    ".slider-counter-content__current",
  );
  const counterTotal = counterBlock.querySelector(
    ".slider-counter-content__total",
  );

  const buttonsArrowLeft = document.getElementById(
    "nav-arrow-repair-left_base",
  );

  const buttonsArrowRigth = document.getElementById(
    "nav-arrow-repair-right_base",
  );

  const track = document.querySelector(".nav-list-repair");

  const sliderArrowLeft = document.getElementById("repair-types-arrow_left");
  const sliderArrowRigth = document.getElementById("repair-types-arrow_right");
  const nav = document.querySelector(".repair-types-nav");

  let currentSlide = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };
  let index = 0;

  const getVisible = () => {
    const pad = getComputedStyle(wrapRepair);
    return (
      nav.clientWidth -
      (parseFloat(pad.paddingLeft) + parseFloat(pad.paddingRight))
    );
  };

  const update = () => {
    const offset = Math.min(
      buttons[index].offsetLeft,
      Math.max(0, track.scrollWidth - getVisible()),
    );
    track.style.transform = `translateX(${-offset}px)`;
  };

  const changeSlider = (id) => {
    const currentTypesRepair = wrap.querySelector(`.types-repair${id}`);
    typesRepair.forEach((typeRepair) => {
      typeRepair.classList.remove("types-repair-active");
    });
    const slidesInCurrentRepair = currentTypesRepair.querySelectorAll(
      ".repair-types-slider__slide",
    );
    counter.textContent = currentSlide[id] + 1;
    counterTotal.textContent = slidesInCurrentRepair.length;
    currentTypesRepair.classList.add("types-repair-active");
  };

  const prevSlide = () => {
    const currentBlock = document.querySelector(
      ".types-repair.types-repair-active",
    );
    const id = Number(currentBlock.className.match(/types-repair(\d+)/)[1]);

    const slides = currentBlock.querySelectorAll(".repair-types-slider__slide");
    slides[currentSlide[id]].classList.remove("slide-active");
    currentSlide[id] = (currentSlide[id] + -1 + slides.length) % slides.length;
    counter.textContent = currentSlide[id] + 1;
    slides[currentSlide[id]].classList.add("slide-active");
  };

  const nextSlide = () => {
    const currentBlock = document.querySelector(
      ".types-repair.types-repair-active",
    );
    const id = Number(currentBlock.className.match(/types-repair(\d+)/)[1]);

    const slides = currentBlock.querySelectorAll(".repair-types-slider__slide");
    slides[currentSlide[id]].classList.remove("slide-active");
    currentSlide[id] = (currentSlide[id] + 1 + slides.length) % slides.length;
    counter.textContent = currentSlide[id] + 1;
    slides[currentSlide[id]].classList.add("slide-active");
  };

  sliderArrowLeft.addEventListener("click", prevSlide);
  sliderArrowRigth.addEventListener("click", nextSlide);

  buttonsBlock.addEventListener("click", (e) => {
    if (e.target.closest(".button_o.repair-types-nav__item")) {
      const currentBtn = e.target.closest(".button_o.repair-types-nav__item");
      const idBtn = currentBtn.className.match(
        /repair-types-nav__item-(\d+)/,
      )[1];
      buttons.forEach((button) => {
        button.classList.remove("active");
      });
      currentBtn.classList.add("active");

      changeSlider(idBtn);
    }
  });

  buttonsArrowLeft.addEventListener("click", () => {
    index = index - 1 <= 0 ? 0 : index - 1;
    update();
  });

  buttonsArrowRigth.addEventListener("click", () => {
    console.log(12);

    index = Math.min(index + 1, buttons.length - 1);
    update();
  });

  window.addEventListener("resize", () => {
    index = 0;
    update();
  });
};

export default repairSlider;
