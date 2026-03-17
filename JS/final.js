// ===== DATA =====
let categories = [];
let products = [];
let editCategoryIndex = -1;
let editProductIndex = -1;

// ===== LOAD DATA =====
window.addEventListener("load", () => {
  const c = JSON.parse(localStorage.getItem("categories"));
  const p = JSON.parse(localStorage.getItem("products"));

  if (c) categories = c;
  if (p) products = p;

  displayCategories();
  displayProducts();
  updateCategoryDropdown();
  updateDashboardCounts();
});

// ===== SECTION SWITCH =====
function showSection(id, link) {
  document
    .querySelectorAll(".section")
    .forEach((sec) => sec.classList.add("d-none"));
  document.getElementById(id).classList.remove("d-none");

  document
    .querySelectorAll(".nav-link")
    .forEach((nav) => nav.classList.remove("active", "bg-secondary"));
  link.classList.add("active", "bg-secondary");
}

// ===== CATEGORY =====
function saveCategory() {
  const input = document.getElementById("categoryName");
  const name = input.value.trim();

  if (!name) {
    alert("Enter category name");
    return;
  }

  if (editCategoryIndex === -1) {
    categories.push(name);
  } else {
    categories[editCategoryIndex] = name;
    editCategoryIndex = -1;
  }

  localStorage.setItem("categories", JSON.stringify(categories));
  input.value = "";

  displayCategories();
  updateCategoryDropdown();
}

function displayCategories() {
  const dash = document.getElementById("categoryTable");
  const menu = document.getElementById("categoryTableMenu");

  dash.innerHTML = "";
  menu.innerHTML = "";

  categories.forEach((c, i) => {
    const row = `
        <tr>
            <td>${i + 1}</td>
            <td>${c}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editCategory(${i})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteCategory(${i})">Delete</button>
            </td>
        </tr>`;
    dash.innerHTML += row;
    menu.innerHTML += row;
  });

  updateDashboardCounts();
}

function editCategory(i) {
  document.getElementById("categoryName").value = categories[i];
  editCategoryIndex = i;
}

function deleteCategory(i) {
  if (confirm("Delete category?")) {
    categories.splice(i, 1);
    localStorage.setItem("categories", JSON.stringify(categories));
    displayCategories();
    updateCategoryDropdown();
  }
}

function updateCategoryDropdown() {
  const select = document.getElementById("category");
  select.innerHTML = `<option value="">Select Category</option>`;
  categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  });
}

// ===== PRODUCT =====
function saveProduct() {
  const product = {
    name: document.getElementById("name").value.trim(),
    price: document.getElementById("price").value,
    qty: document.getElementById("qty").value,
    category: document.getElementById("category").value,
    desc: document.getElementById("desc").value.trim(),
    
  };
  

  if (!product.name || !product.price || !product.qty || !product.category) {
    alert("Fill all fields");
    return;
  }

  if (editProductIndex === -1) {
    products.push(product);
  } else {
    products[editProductIndex] = product;
    editProductIndex = -1;
  }

  localStorage.setItem("products", JSON.stringify(products));
  clearProductForm();
  displayProducts();
}
function displayProducts() {
  const dash = document.getElementById("productTable");
  const menu = document.getElementById("productTableMenu");

  dash.innerHTML = "";
  menu.innerHTML = "";

  products.forEach((p, i) => {

    // calculate amount
    const amount = Number(p.price) * Number(p.qty);

    // format currency
    const currency = amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

    const row = `
        <tr>
            <td>${i + 1}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>${p.qty}</td>
            <td>${currency}</td>
            <td>${p.category}</td>
            <td>${p.desc}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editProduct(${i})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button>
            </td>
        </tr>`;

    dash.innerHTML += row;
    menu.innerHTML += row;
  });

  updateDashboardCounts();
}
function editProduct(i) {
  const p = products[i];
  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("qty").value = p.qty;
  document.getElementById("category").value = p.category;
  document.getElementById("desc").value = p.desc;
  editProductIndex = i;
}

function deleteProduct(i) {
  if (confirm("Delete product?")) {
    products.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
  }
}

function clearProductForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("category").value = "";
  document.getElementById("desc").value = "";
}

// ===== DASHBOARD =====
//CARD
function updateDashboardCounts() {
  const c1 = document.querySelector(".card1 .card-title");
  const c2 = document.querySelector(".card2 .card-title");
  // const c3 = document.querySelector(".card3 .card-title");

  if (c1) c1.textContent = `Categories (${categories.length})`;
  if (c2) c2.textContent = `Products (${products.length})`;
  // if (c3) c3.textContent = `Employees (0)`;
}

//login
function Login() {
  let username = document.getElementById("Username").value.trim();
  let password = document.getElementById("Password").value.trim();

  if (username === "" || password === "") {
    alert("Please enter username and password");
    return;
  }

  // Get registered data
  let savedUsername = localStorage.getItem("regUsername");
  let savedPassword = localStorage.getItem("regPassword");
  if (username === "CHAISUNG" && password === "1414") {
    alert("Login success!");
    sessionStorage.setItem("islogin", "true");
    window.location.replace("final.html");
  } else if (username === savedUsername && password === savedPassword) {
    sessionStorage.setItem("islogin", "true");
    alert("Login success!");
    window.location.replace("final.html");
  } else {
    document.getElementById("Username").value = "";
    document.getElementById("Password").value = "";
    alert("Username or password incorrect");
  }
}

function ChangeIcon() {
  const passwordInput = document.getElementById("Password");
  const toggleIcon = document.getElementById("toggle");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleIcon.classList.remove("fa-eye-slash");
    toggleIcon.classList.add("fa-eye");
  } else {
    passwordInput.type = "password";
    toggleIcon.classList.remove("fa-eye");
    toggleIcon.classList.add("fa-eye-slash");
  }
}

function togglePassword(inputId, iconId) {
  let input = document.getElementById(inputId);
  let icon = document.getElementById(iconId);

  if (input.type === "password") {
    input.type = "text";
    icon.className = "fa-solid fa-eye";
  } else {
    input.type = "password";
    icon.className = "fa-solid fa-eye-slash";
  }
}

// function admin() {
//   if (sessionStorage.getItem("islogin") !== "true") {
//     employee.remove;
//   }
// }
