import { getServices } from "./api";

const popupRepairTypes = () => {
  const popup = document.querySelector(".popup-repair-types");
  if (!popup) return;

  const navList = popup.querySelector(".nav-list-popup-repair");
  const title = popup.querySelector(
    ".popup-repair-types-content__head-title, h3",
  );
  const table = popup.querySelector(".popup-repair-types-content-table");
  const listLinkOpen = document.getElementById("link-open-list");
  const repearPopup = document.querySelector(".popup.popup-repair-types");

  const close = () => {
    popup.classList.remove("popup-repair-active");
    document.body.style.overflow = "";
    repearPopup.style.visibility = "hidden";
  };

  const renderTable = (type, rows) => {
    if (title) title.textContent = type;

    const body = table.querySelector("tbody");

    body.innerHTML = rows
      .map(
        (item) => `
          <tr>
            <td>${item.name}</td>
            <td class="unit">${item.units}</td>
            <td class="cost">${item.cost} руб.</td>
          </tr>`,
      )
      .join("");
  };

  const groupByType = (services) => {
    const grouped = [];

    services.forEach((item) => {
      let group = grouped.find((g) => g.type === item.type);
      if (!group) {
        group = { type: item.type, list: [] };
        grouped.push(group);
      }
      group.list.push(item);
    });

    return grouped;
  };

  const setActiveButton = (navList, activeBtn) => {
    navList
      .querySelectorAll(".popup-repair-types-nav__item")
      .forEach((b) => b.classList.remove("popup-repair-active"));
    activeBtn.classList.add("popup-repair-active");
  };

  const initRepairTypes = async (navList, renderTable) => {
    try {
      const data = await getServices();
      const grouped = groupByType(data);

      if (!grouped.length) return;

      navList.innerHTML = "";

      grouped.forEach((group) => {
        const btn = document.createElement("button");
        btn.className = "button_o popup-repair-types-nav__item";
        btn.textContent = group.type;
        btn.addEventListener("click", () => {
          setActiveButton(navList, btn);
          renderTable(group.type, group.list);
        });
        navList.append(btn);
      });

      setActiveButton(navList, navList.querySelector("button"));
      renderTable(grouped[0].type, grouped[0].list);
    } catch (error) {
      console.error("popup-repair-types:", error);
    }
  };

  initRepairTypes(navList, renderTable);

  popup
    .querySelector(".close, .mobile-close")
    ?.addEventListener("click", close);

  popup.addEventListener("click", (e) => {
    if (e.target === popup) close();
  });

  listLinkOpen.addEventListener("click", () => {
    repearPopup.style.visibility = "visible";
  });
};

export default popupRepairTypes;
