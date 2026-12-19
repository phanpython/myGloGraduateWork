import { setCookie } from "./cookies";

export const initLoginPage = () => {
  const form = document.querySelector(".main-form form");
  if (!form) return;

  const nameInput = form.querySelector("#name");
  const passInput = form.querySelector("#type");

  if (!nameInput || !passInput) {
    console.error("логин: не найдены поля #name / #type");
    return;
  }

  const nameWarning = form.querySelectorAll(".text-warning")[0];
  const passWarning = form.querySelectorAll(".text-warning")[1];

  const showWarning = (el) => el && (el.style.display = "block");
  const hideWarnings = () => {
    if (nameWarning) nameWarning.style.display = "none";
    if (passWarning) passWarning.style.display = "none";
  };

  hideWarnings();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const pass = passInput.value;

    hideWarnings();

    fetch("http://localhost:4545/users")
      .then((r) => {
        if (!r.ok) throw new Error("Сервер авторизации недоступен");
        return r.json();
      })
      .then((users) => {
        const user = users.find((u) => u.login === name);

        if (!user) {
          showWarning(nameWarning);
          nameInput.value = "";
          passInput.value = "";
          return;
        }

        if (user.password !== pass) {
          showWarning(passWarning);
          nameInput.value = "";
          passInput.value = "";
          return;
        }

        setCookie("auth", "true");
        window.location.href = "./table.html";
      })
      .catch((err) => console.error("admin: авторизация недоступна", err));
  });
};
