const sendForm = () => {
  const forms = document.querySelectorAll("form");

  const postData = (data) =>
    fetch("http://localhost:3002/server.php", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    }).then((res) => {
      if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
      return res.json();
    });

  const showMessage = (form, text, isError) => {
    let status = form.querySelector(".form-status");
    if (!status) {
      status = document.createElement("div");
      status.className = "form-status";
      form.append(status);
    }
    status.textContent = text;
    status.style.color = isError ? "red" : "green";
  };

  forms.forEach((form) => {
    const checkbox = form.querySelector('input[type="checkbox"]');
    const inputs = form.querySelectorAll("input, select, textarea");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (checkbox && !checkbox.checked) {
        showMessage(form, "Необходимо согласие на обработку данных", true);
        return;
      }

      const data = {};
      inputs.forEach((field) => {
        if (field.name) {
          if (field.type === "checkbox") {
            data[field.name] = field.checked;
          } else {
            data[field.name] = field.value.trim();
          }
        }
      });

      try {
        const answer = await postData(data);
        showMessage(form, "Заявка отправлена! Мы свяжемся с вами.", false);
        form.reset();
        console.log("Ответ сервера:", answer);
      } catch (error) {
        showMessage(form, error.message, true);
        console.error(error);
      }
    });
  });
};

export default sendForm;
