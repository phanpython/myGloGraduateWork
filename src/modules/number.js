const openNumber = () => {
  const numberBlock = document.querySelector("#number-accord");
  if (!numberBlock) return;
  const numberAccord = numberBlock.querySelector("a");
  const numberWrap = document.querySelector("#number-wrap");

  let isOpen = false;

  const arrow = document.querySelector(".header-contacts__arrow");
  numberWrap.style.transition = "0.5s";
  numberBlock.style.top = "30px";
  arrow.addEventListener("click", () => {
    if (isOpen) {
      numberWrap.style.height = "30px";
      numberAccord.style.opacity = "0";
      isOpen = !isOpen;
    } else {
      numberWrap.style.height = 30 + numberBlock.scrollHeight + "px";
      numberAccord.style.opacity = "1";
      isOpen = !isOpen;
    }
  });
};

export default openNumber;
