import data from "./data.js";

const searchInput = document.querySelector(".search__input");
const list = document.querySelector(".list");
const searchMessage = document.querySelector(".search-message");

const renderList = (query) => {
  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(query),
  );

  list.innerHTML =
    filtered.length ?
      filtered
        .map((item) => {
          const lower = item.name.toLowerCase();
          const index = lower.indexOf(query);
          const front = item.name.slice(0, index);
          const middle = item.name.slice(index, index + query.length);
          const end = item.name.slice(index + query.length);

          return `<li class="list__item">
          <span>${front}<mark>${middle}</mark>${end}</span> ${item.price} zł
        </li>`;
        })
        .join("")
    : null;

  if (filtered.length) {
    searchMessage.innerHTML = `Znaleziono <span class="amount">${filtered.length}</span> produktów:`;
  } else {
    searchMessage.textContent = "Nie znaleziono produktów.";
  }
};

const searchItem = (e) => {
  const query = e.target.value.toLowerCase().trim();

  if (query.length === 0) {
    list.textContent = "";
    searchMessage.classList.remove("active");
    return;
  }

  searchMessage.classList.add("active");
  renderList(query);
};

searchInput.addEventListener("input", searchItem);
