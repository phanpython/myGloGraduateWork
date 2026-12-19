const tooltip = () => {
  const circles = document.querySelectorAll(".formula-item__icon>span");

  const show = (id, circle) => {
    const tooltipElem = document.querySelector(`.formula-item-popup-${id}`);
    const circleRect = circle.getBoundingClientRect();
    const popupRect = tooltipElem.getBoundingClientRect();

    tooltipElem.classList.add("active-item");
    if (popupRect.height + 20 > circleRect.top) {
      tooltipElem.classList.add("popup-bottom");
    } else {
      tooltipElem.classList.remove("popup-bottom");
    }
  };
  const hide = (id) => {
    const tooltipElem = document.querySelector(`.formula-item-popup-${id}`);
    tooltipElem.classList.remove("active-item");
    tooltipElem.classList.remove("popup-bottom");
  };

  circles.forEach((circle) => {
    circle.addEventListener("mouseenter", () => {
      show(circle.textContent, circle);
    });
    circle.addEventListener("mouseleave", () => {
      hide(circle.textContent);
    });
  });
};

export default tooltip;
