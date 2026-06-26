import data from "./data.js";

const searchInput = document.querySelector(".search__input");
const list = document.querySelector(".list");

const renderList = (query) => {
  list.textContent = "";

  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(query),
  );

  list.innerHTML =
    filtered.length ?
      filtered
        .map((item) => {
          const index = item.name.indexOf(query);
          const front = item.name.slice(0, index);
          const middle = item.name.slice(index, index + query.length);
          const end = item.name.slice(index + query.length);

          return `<li class="list__item">
          <span>${front}<mark>${middle}</mark>${end}</span> ${item.price + "zł"}
        </li>`;
        })
        .join("")
    : `<li class="list__item list__empty">Nie znaleziono.</li>`;
};

const searchItem = (e) => {
  const query = e.target.value.toLowerCase().trim();

  if (query.length === 0) {
    list.textContent = "";
    return;
  }
  renderList(query);
};

searchInput.addEventListener("input", searchItem);
