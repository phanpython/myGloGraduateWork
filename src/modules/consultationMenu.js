const consultationMenu = () => {
  const buttonsWide = document.querySelectorAll(".button_wide");
  const popupConsultation = document.querySelector(".popup.popup-consultation");
  const closePopup = popupConsultation.querySelector(
    ".close.close-consultation",
  );
  buttonsWide.forEach((buttonWide) => {
    buttonWide.addEventListener("click", () => {
      popupConsultation.classList.add("popup-consultation-active");
    });
  });
  closePopup.addEventListener("click", () => {
    popupConsultation.classList.remove("popup-consultation-active");
  });
};
export default consultationMenu;
