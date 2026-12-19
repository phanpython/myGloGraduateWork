const transparencySlider = () => {
  const wrap = document.querySelector(".transparency-slider-wrap");

  const items = wrap.querySelectorAll(".transparency-item");
  const arrowLeft = document.getElementById("transparency-arrow_left");
  const arrowRight = document.getElementById("transparency-arrow_right");

  let current = 0;

  const update = (index) => {
    items[current].classList.toggle("slide-active");
    if (index >= items.length) {
      current = 0;
    } else if (index < 0) {
      current = items.length - 1;
    } else {
      current = index;
    }
    items[current].classList.toggle("slide-active");
  };

  arrowLeft?.addEventListener("click", () => {
    update(current - 1);
  });

  arrowRight?.addEventListener("click", () => {
    update(current + 1);
  });

  items[current].classList.toggle("slide-active");
};

export default transparencySlider;
