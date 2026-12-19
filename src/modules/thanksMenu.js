const thanksMenu = () => {
  const popup = document.querySelector(".popup-thank");
  const closeBtn = popup.querySelector(".close, .mobile-close");
  if (!popup) return;

  const forms = document.querySelectorAll("form");

  const close = () => {
    popup.classList.remove("active");
    document.body.style.overflow = "";
  };

  forms.forEach((form) => {
    const checkbox = form.querySelector('input[type="checkbox"]');
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (checkbox && !checkbox.checked) {
        return;
      }
      popup.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn.addEventListener("click", close);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!popup.classList.contains("active")) return;
    if (e.key === "Escape") close();
  });
};

export default thanksMenu;
