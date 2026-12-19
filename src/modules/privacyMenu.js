const privacyMenu = () => {
  const privacyMenuBlocks = document.querySelectorAll(
    ".checkbox__descr.checkbox__descr_round-feedback>span",
  );
  const privacyPopup = document.querySelector(".popup-privacy");
  const closePrivacy = privacyPopup.querySelector(".close");

  privacyMenuBlocks.forEach((privacyMenuBlock) => {
    privacyMenuBlock.addEventListener("click", () => {
      privacyPopup.style.visibility = "visible";
    });
  });
  closePrivacy.addEventListener("click", () => {
    privacyPopup.style.visibility = "hidden";
  });
};

export default privacyMenu;
