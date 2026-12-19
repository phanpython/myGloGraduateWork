import { createService, getService, updateService } from "./api";

const getFormData = (form) => ({
  type: form.querySelector('[id="type"]').value.trim(),
  name: form.querySelector('[id="name"]').value.trim(),
  units: form.querySelector('[id="units"]').value.trim(),
  cost: Number(form.querySelector('[id="cost"]').value.trim()),
});

const isFormValid = ({ type, name, units, cost }) =>
  Boolean(type && name && units) && !Number.isNaN(cost);

export const initModal = ({ renderTable }) => {
  const modal = document.getElementById("modal");
  const form = modal?.querySelector("form");
  if (!form) return null;

  const closeBtn = modal.querySelector(".cancel-button");
  const addBtn = document.querySelector(".btn-addItem");

  let editingId = null;

  const closeModal = () => {
    modal.style.display = "none";
  };

  const openModal = () => {
    editingId = null;
    modal.style.display = "flex";
    form.reset();
  };

  const openEditModal = (id) => {
    getService(id)
      .then((item) => {
        editingId = id;

        form.querySelector('[id="type"]').value = item.type;
        form.querySelector('[id="name"]').value = item.name;
        form.querySelector('[id="units"]').value = item.units;
        form.querySelector('[id="cost"]').value = item.cost;

        modal.style.display = "flex";
      })
      .catch((err) => console.error("modal edit:", err));
  };

  if (addBtn) addBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = getFormData(form);

    if (!isFormValid(payload)) {
      alert("Заполните все поля корректно");
      return;
    }

    try {
      const saved = editingId
        ? await updateService(editingId, payload)
        : await createService(payload);

      if (editingId) {
        renderTable((current) =>
          current.map((item) =>
            item.id === editingId ? { ...item, ...saved } : item,
          ),
        );
      } else {
        renderTable((current) => [...current, saved]);
      }

      closeModal();
    } catch (err) {
      console.error("modal submit:", err);
      alert("Не удалось сохранить услугу");
    }
  });

  return { openEditModal };
};
