const restaurants = [
  {
    name: "Meghana Foods",
    cuisine: "north indian",
    dishes: "Biryani, Kebabs",
    cost: "₹400 for one",
    time: "28 min",
    rating: "4.4",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Trattoria Roma",
    cuisine: "italian",
    dishes: "Pasta, Pizza",
    cost: "₹550 for one",
    time: "34 min",
    rating: "4.2",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Wok Express",
    cuisine: "chinese",
    dishes: "Noodles, Manchurian",
    cost: "₹300 for one",
    time: "24 min",
    rating: "4.1",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Sweet Cravings",
    cuisine: "desserts",
    dishes: "Cakes, Sundaes",
    cost: "₹250 for one",
    time: "21 min",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Tandoori Tales",
    cuisine: "north indian",
    dishes: "Rolls, Curry",
    cost: "₹380 for one",
    time: "31 min",
    rating: "4.3",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Dragon Bowl",
    cuisine: "chinese",
    dishes: "Dim Sum, Rice Bowl",
    cost: "₹320 for one",
    time: "26 min",
    rating: "4.0",
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4f4ff1b84?auto=format&fit=crop&w=1200&q=80",
  },
];

const grid = document.getElementById("restaurant-grid");
const filters = document.querySelectorAll(".filter");
const searchInput = document.getElementById("search-input");
const searchForm = document.getElementById("search-form");

function renderCards(items) {
  grid.innerHTML = "";

  if (!items.length) {
    grid.innerHTML = '<p>No restaurants match your search.</p>';
    return;
  }

  items.forEach((restaurant) => {
    const card = document.createElement("article");
    card.className = "restaurant-card";
    card.innerHTML = `
      <img class="food-image" src="${restaurant.image}" alt="${restaurant.name} food" loading="lazy" />
      <div class="card-content">
        <div class="top-row">
          <h3>${restaurant.name}</h3>
          <span class="rating">${restaurant.rating} ★</span>
        </div>
        <div class="meta">
          <span>${restaurant.dishes}</span>
          <span>${restaurant.cost}</span>
        </div>
        <div class="meta">
          <span>${restaurant.cuisine}</span>
          <span>${restaurant.time}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function getFilteredRestaurants() {
  const activeFilter = document.querySelector(".filter.active")?.dataset.filter || "all";
  const term = searchInput.value.trim().toLowerCase();

  return restaurants.filter((restaurant) => {
    const cuisineMatch = activeFilter === "all" || restaurant.cuisine === activeFilter;
    const searchMatch =
      !term ||
      restaurant.name.toLowerCase().includes(term) ||
      restaurant.dishes.toLowerCase().includes(term) ||
      restaurant.cuisine.toLowerCase().includes(term);

    return cuisineMatch && searchMatch;
  });
}

function refreshView() {
  renderCards(getFilteredRestaurants());
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    refreshView();
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  refreshView();
});

searchInput.addEventListener("input", refreshView);

refreshView();
