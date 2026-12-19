const menuSlider = () => {
  const popup = document.querySelector(".popup-dialog-repair-types");
  const arrowLeft = document.getElementById("nav-arrow-popup-repair_left");
  const arrowRight = document.getElementById("nav-arrow-popup-repair_right");
  const nav = popup?.querySelector(".nav-popup-repair-types");
  const menuPopup = document.querySelector(".popup-repair-types");
  if (!popup || !arrowLeft || !arrowRight || !nav) return;

  let index = 0;

  const getButtons = () => [
    ...popup.querySelectorAll(".popup-repair-types-nav__item"),
  ];

  const getVisible = () => {
    const pad = getComputedStyle(nav);
    return (
      nav.clientWidth -
      (parseFloat(pad.paddingLeft) + parseFloat(pad.paddingRight))
    );
  };

  const getOffset = (btn, track) =>
    btn.getBoundingClientRect().left - track.getBoundingClientRect().left;

  const getMaxIndex = () => {
    const buttons = getButtons();
    if (!buttons.length) return 0;
    const track = buttons[0].parentElement;
    const maxOffset = Math.max(0, track.scrollWidth - getVisible());
    let maxIndex = 0;
    buttons.forEach((btn, i) => {
      if (getOffset(btn, track) <= maxOffset) maxIndex = i;
    });
    return maxIndex;
  };

  const update = () => {
    const buttons = getButtons();
    if (!buttons.length) return;

    const track = buttons[0].parentElement;
    index = Math.min(index, buttons.length - 1);

    const maxOffset = Math.max(0, track.scrollWidth - getVisible());
    const offset = Math.max(
      0,
      Math.min(getOffset(buttons[index], track), maxOffset),
    );

    track.style.transform = `translateX(${-offset}px)`;

    arrowLeft.style.display = index === 0 ? "none" : "flex";
    arrowRight.style.display = index >= getMaxIndex() ? "none" : "flex";
  };

  arrowLeft.addEventListener("click", () => {
    index = Math.max(0, index - 1);
    update();
  });

  arrowRight.addEventListener("click", () => {
    index = Math.min(index + 1, getMaxIndex());
    update();
  });

  popup.addEventListener("click", (e) => {
    if (e.target.closest(".close")) {
      menuPopup.style.visibility = "hidden";
    }
  });
};

export default menuSlider;
