const menu = () => {
  const menuBtn = document.querySelector(".menu__icon");
  const popup = document.querySelector(".popup.popup-menu");
  const dialog = popup?.querySelector(".popup-dialog-menu");
  if (!popup || !dialog) return;
  const repearPopup = document.querySelector(".popup.popup-repair-types");
  const repairClose = repearPopup?.querySelector(".close");
  const repairLinkList = document.querySelector(".link-list-menu");

  const handleMenu = () => {
    popup.style.visibility = "visible";
    dialog.style.transform = "translate3d(0, 0, 0)";
  };

  const getClosedTransform = () => {
    if (window.innerWidth <= 576) {
      return "translate3d(0, -100vh, 0)";
    }
    return "translate3d(645px, 0, 0)";
  };

  repairLinkList.addEventListener("click", () => {
    repearPopup.style.visibility = "visible";
  });

  repearPopup.addEventListener("click", (e) => {
    if (e.target === repairClose) {
      repearPopup.style.visibility = "hidden";
    }
  });

  menuBtn.addEventListener("click", handleMenu);

  dialog.addEventListener("click", (e) => {
    if (
      e.target.closest(".close.close-menu") ||
      e.target.closest(".popup-menu-nav__item") ||
      e.target.closest(".link-list-menu")
    ) {
      popup.style.visibility = "hidden";
      dialog.style.transform = getClosedTransform();
    }
    if (e.target.closest(".link-list.link-list-menu")) {
      repearPopup.style.visibility = "visible";
    }
  });
};

export default menu;
