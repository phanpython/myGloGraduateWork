const scroll = () => {
  const dialogMenu = document.querySelector(".popup-dialog-menu");
  const menuLinks = dialogMenu.querySelectorAll('a[href*="#"]');
  const lastScreenLink = document.querySelector('.button-footer>a[href*="#"]');

  let scrollSmooth = (link) => {
    const targetId = link.getAttribute("href").substring(1);

    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  lastScreenLink.addEventListener("click", (event) => {
    event.preventDefault();
    scrollSmooth(lastScreenLink);
  });
  menuLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollSmooth(link);
    });
  });
};

export default scroll;
