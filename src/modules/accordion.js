const accordion = () => {
  const acc = document.querySelector(".accordion");
  if (!acc) return;

  const items = acc.querySelectorAll(".title_block");

  const accordionOpen = (e) => {
    const title = e.target.closest("h2");
    if (!title) return;

    const isOpen = title.classList.contains("msg-active");

    items.forEach((item) => item.classList.remove("msg-active"));

    if (!isOpen) {
      title.classList.add("msg-active");

      setTimeout(() => {
        title.scrollIntoView({
          block: "start",
          behavior: "smooth",
        });
      }, 500);
    }
  };

  acc.addEventListener("click", accordionOpen);
};

export default accordion;
