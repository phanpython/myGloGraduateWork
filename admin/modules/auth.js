import { setCookie } from "./cookies";
import { getUsers } from "./api";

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

  const clearInputs = () => {
    nameInput.value = "";
    passInput.value = "";
  };

  hideWarnings();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const pass = passInput.value;

    hideWarnings();

    try {
      const users = await getUsers();
      const user = users.find((u) => u.login === name);

      if (!user) {
        showWarning(nameWarning);
        clearInputs();
        return;
      }

      if (user.password !== pass) {
        showWarning(passWarning);
        clearInputs();
        return;
      }

      setCookie("auth", "true");
      window.location.href = "./table.html";
    } catch (err) {
      console.error("admin: авторизация недоступна", err);
      alert("Сервер авторизации недоступен. Попробуйте позже.");
    }
  });
};
