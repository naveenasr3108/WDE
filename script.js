const products = [
  { name: "Cosmic Hoodie", price: "₹1299", image: "cosmic_hoodie.webp" },
  { name: "Stellar Denim", price: "₹1799", image: "stellar_denim.webp" },
  { name: "Luna Top", price: "₹899", image: "luna_tops.avif" },
  { name: "Galaxy Sneakers", price: "₹1999", image: "galaxy_sneakers.webp" },
  { name: "Orbit Jacket", price: "₹2499", image: "orbit_jacket.webp" },
  { name: "Nebula Shirt", price: "₹1199", image: "nebula_shirt.webp" },
  { name: "Comet Cap", price: "₹499", image: "comet_cap.jpg" },
  { name: "Aurora Scarf", price: "₹799", image: "aurora_scarf.jpg" }
];
if (document.getElementById("productList")) {
  const productList = document.getElementById("productList");

  function displayProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
      productList.innerHTML += `
        <div class="product-card">
          <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/200'">
          <h3>${p.name}</h3>
          <p>${p.price}</p>
          <button onclick="addToWishlist('${p.name}')">Add to Wishlist</button>
        </div>`;
    });
  }

  displayProducts(products);
  const searchBar = document.getElementById("searchBar");
  searchBar.addEventListener("keyup", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(filtered);
  });
}
function addToWishlist(name) {
  alert(`${name} added to your wishlist!`);
}
function addComment() {
  const name = document.getElementById("reviewer").value.trim();
  const comment = document.getElementById("comment").value.trim();
  if (name && comment) {
    const list = document.getElementById("reviewList");
    const li = document.createElement("li");
    li.textContent = `${name}: ${comment}`;
    list.appendChild(li);
    document.getElementById("reviewer").value = "";
    document.getElementById("comment").value = "";
  } else {
    alert("Please enter both name and comment!");
  }
}
function validateLogin() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let valid = true;

  if (!email.includes("@")) {
    document.getElementById("loginEmailError").textContent = "Invalid email.";
    valid = false;
  } else document.getElementById("loginEmailError").textContent = "";

  if (password.length < 6) {
    document.getElementById("loginPasswordError").textContent = "Password must be 6+ chars.";
    valid = false;
  } else document.getElementById("loginPasswordError").textContent = "";

  if (valid) alert("Login Successful!");
  return valid;
}

function validateRegister() {
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();
  let valid = true;

  if (name === "") { document.getElementById("regNameError").textContent = "Enter name."; valid = false; }
  else document.getElementById("regNameError").textContent = "";

  if (!email.includes("@")) { document.getElementById("regEmailError").textContent = "Invalid email."; valid = false; }
  else document.getElementById("regEmailError").textContent = "";

  if (password.length < 6) { document.getElementById("regPasswordError").textContent = "At least 6 characters."; valid = false; }
  else document.getElementById("regPasswordError").textContent = "";

  if (valid) alert("Registration Successful!");
  return valid;
}

function validateContact() {
  let name = document.getElementById("contactName").value.trim();
  let email = document.getElementById("contactEmail").value.trim();
  let msg = document.getElementById("contactMsg").value.trim();
  if (name === "" || email === "" || msg === "") {
    alert("All fields required!");
    return false;
  }
  alert("Message sent successfully!");
  return true;
}
