/* ---------------- To-Do List ---------------- */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => { removeTask(index); };
    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() !== "") {
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    input.value = "";
  }
}

function removeTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

/* ---------------- Product Listing ---------------- */
const products = [
  { name: "Smartphone", category: "electronics", price: 20000, rating: 4.5 },
  { name: "Laptop", category: "electronics", price: 55000, rating: 4.8 },
  { name: "T-Shirt", category: "clothing", price: 500, rating: 4.0 },
  { name: "Novel Book", category: "books", price: 300, rating: 4.2 },
  { name: "Headphones", category: "electronics", price: 1500, rating: 4.3 },
  { name: "Jeans", category: "clothing", price: 1200, rating: 4.1 },
];

function renderProducts(list) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";
  list.forEach(p => {
    let div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `<h3>${p.name}</h3>
                     <p>Category: ${p.category}</p>
                     <p>Price: ₹${p.price}</p>
                     <p>Rating: ⭐ ${p.rating}</p>`;
    productList.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  let filtered = category === "all" ? products : products.filter(p => p.category === category);
  renderProducts(filtered);
}

function sortProducts() {
  const option = document.getElementById("sortOption").value;
  let sorted = [...products];

  if (option === "priceLow") sorted.sort((a,b) => a.price - b.price);
  if (option === "priceHigh") sorted.sort((a,b) => b.price - a.price);
  if (option === "ratingHigh") sorted.sort((a,b) => b.rating - a.rating);

  renderProducts(sorted);
}

renderProducts(products);
