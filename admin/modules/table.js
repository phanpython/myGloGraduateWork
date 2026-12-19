import { getServices, deleteService } from "./api";
import { getCookie } from "./cookies";
import { initModal } from "./modal";

export const initTablePage = () => {
  const table = document.getElementById("table");
  if (!table) return;

  if (getCookie("auth") !== "true") {
    window.location.replace("./index.html");
    return;
  }

  const tbody = table.querySelector("tbody");
  const typeFilter = document.getElementById("typeItem");

  let items = [];

  const renderRow = (item) => `
    <tr data-id="${item.id}">
      <td class="table__id">${item.id}</td>
      <td class="table__type">${item.type || ""}</td>
      <td class="table__name">${item.name}</td>
      <td class="table__unit">${item.units || item.unit || ""}</td>
      <td class="table__cost">${item.cost} руб.</td>
      <td>
        <div class="table__actions table__cell">
          <button class="button action-change"><span class="svg_ui"><svg class="action-icon_change"><use xlink:href="./img/sprite.svg#change"></use></svg></span><span>Изменить</span></button>
          <button class="button action-remove"><span class="svg_ui"><svg class="action-icon_remove"><use xlink:href="./img/sprite.svg#remove"></use></svg></span><span>Удалить</span></button>
        </div>
      </td>
    </tr>`;

  const renderTable = (transform) => {
    if (typeof transform === "function") items = transform(items);
    tbody.innerHTML = items.map(renderRow).join("");
  };

  const fillFilter = () => {
    if (!typeFilter) return;

    const uniqueTypes = [...new Set(items.map((item) => item.type))];

    typeFilter.innerHTML = '<option value="">Все типы</option>';
    uniqueTypes.forEach((type) => {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = type;
      typeFilter.append(option);
    });
  };

  const removeItem = async (id) => {
    try {
      await deleteService(id);
      renderTable((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      console.error("remove:", err);
      alert("Не удалось удалить услугу");
    }
  };

  getServices()
    .then((data) => {
      items = data;
      fillFilter();
      renderTable();
    })
    .catch((err) => console.error("table:", err));

  if (typeFilter) {
    typeFilter.addEventListener("change", () => {
      const selected = typeFilter.value;
      const list = selected
        ? items.filter((item) => item.type === selected)
        : items;

      tbody.innerHTML = list.map(renderRow).join("");
    });
  }

  const modalApi = initModal({ renderTable });

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const row = btn.closest("tr");
    if (!row) return;

    const id = row.dataset.id;

    if (btn.classList.contains("action-change")) {
      modalApi?.openEditModal(id);
    } else if (btn.classList.contains("action-remove")) {
      removeItem(id);
    }
  });
};
