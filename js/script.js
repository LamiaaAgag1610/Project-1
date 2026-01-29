// ===================== USER INFO & LOGOUT =====================
var userInfo = document.querySelector("#user_info");
var userData = document.querySelector("#user");
var links = document.querySelector("#links");
var badge = document.querySelector(".badge");
var cartProductDiv = document.querySelector(".carts-products div");

if (localStorage.getItem("firstName")) {
  if (links) links.remove();
  if (userInfo) userInfo.style.display = "flex";
  if (userData) userData.innerHTML = localStorage.getItem("firstName");
}

var logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
  logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
      window.location = "login.html";
    }, 1500);
  });
}

// ===================== SEARCH ELEMENTS =====================
const select = document.getElementById("select");
const searchInput = document.getElementById("search");

// ===================== PRODUCTS DATA (9 items as original) =====================
// ===================== جميع السيارات من كل البراندات =====================
var product = [
  // ==== Tesla ====
  {
    imageUrl: "images/tesla_model_y_white_01-600x400.webp",
    id: 1,
    title: "Tesla Model Y White",
    price: "Engine power:299 hp",
    category: "Color:White",
    speed:"0-100 km/h:6.9 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:217 km/h",
    from:"from 255 to 385 AED daily"
  },
  {
    imageUrl: "images/tesla_cybertruck_silver_01-600x400.jpg",
    id: 2,
    title: "Tesla Cybertruck Silver",
    price: "Engine power:601 hp",
    category: "Color:Silver",
    speed:"0-100 km/h:4.3 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:180 km/h",
    from:"from 820 to 1490 AED daily"
  },
  // ==== BMW ====
  {
    imageUrl: "images/bmw_x5_black.jpg",
    id: 101,
    title: "BMW X5 Black",
    price: "Engine power:335 hp",
    category: "Color:Black",
    speed:"0-100 km/h:5.3 sec",
    color:"Interior Color:Beige",
    seats:"Seats:5",
    maxspeed:"Max speed:245 km/h",
    from:"from 400 to 700 AED daily"
  },
  {
    imageUrl: "images/bmw_3series_white.jpg",
    id: 102,
    title: "BMW 3 Series White",
    price: "Engine power:255 hp",
    category: "Color:White",
    speed:"0-100 km/h:5.8 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:230 km/h",
    from:"from 350 to 600 AED daily"
  },
  // ==== Audi ====
  {
    imageUrl: "images/audi_q7_grey.jpg",
    id: 201,
    title: "Audi Q7 Grey",
    price: "Engine power:333 hp",
    category: "Color:Grey",
    speed:"0-100 km/h:5.9 sec",
    color:"Interior Color:Black",
    seats:"Seats:7",
    maxspeed:"Max speed:245 km/h",
    from:"from 450 to 750 AED daily"
  },
  {
    imageUrl: "images/audi_a4_white.jpg",
    id: 202,
    title: "Audi A4 White",
    price: "Engine power:201 hp",
    category: "Color:White",
    speed:"0-100 km/h:6.8 sec",
    color:"Interior Color:Beige",
    seats:"Seats:5",
    maxspeed:"Max speed:210 km/h",
    from:"from 300 to 550 AED daily"
  },
  // ==== Mercedes ====
  {
    imageUrl: "images/mercedes_glc_black.jpg",
    id: 301,
    title: "Mercedes GLC Black",
    price: "Engine power:255 hp",
    category: "Color:Black",
    speed:"0-100 km/h:6.2 sec",
    color:"Interior Color:Beige",
    seats:"Seats:5",
    maxspeed:"Max speed:230 km/h",
    from:"from 400 to 680 AED daily"
  },
  {
    imageUrl: "images/mercedes_eclass_white.jpg",
    id: 302,
    title: "Mercedes E-Class White",
    price: "Engine power:258 hp",
    category: "Color:White",
    speed:"0-100 km/h:6.3 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:250 km/h",
    from:"from 380 to 650 AED daily"
  },
  // ==== Porsche ====
  {
    imageUrl: "images/porsche_cayenne_red.jpg",
    id: 401,
    title: "Porsche Cayenne Red",
    price: "Engine power:335 hp",
    category: "Color:Red",
    speed:"0-100 km/h:5.9 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:245 km/h",
    from:"from 500 to 850 AED daily"
  },
  {
    imageUrl: "images/porsche_911_white.jpg",
    id: 402,
    title: "Porsche 911 White",
    price: "Engine power:379 hp",
    category: "Color:White",
    speed:"0-100 km/h:4.4 sec",
    color:"Interior Color:Black",
    seats:"Seats:4",
    maxspeed:"Max speed:308 km/h",
    from:"from 600 to 900 AED daily"
  },
  // ==== Lexus ====
  {
    imageUrl: "images/lexus_rx_black.jpg",
    id: 501,
    title: "Lexus RX Black",
    price: "Engine power:295 hp",
    category: "Color:Black",
    speed:"0-100 km/h:7.0 sec",
    color:"Interior Color:Beige",
    seats:"Seats:5",
    maxspeed:"Max speed:210 km/h",
    from:"from 350 to 600 AED daily"
  },
  {
    imageUrl: "images/lexus_es_white.jpg",
    id: 502,
    title: "Lexus ES White",
    price: "Engine power:302 hp",
    category: "Color:White",
    speed:"0-100 km/h:6.5 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:230 km/h",
    from:"from 330 to 580 AED daily"
  },
  // ==== Nissan ====
  {
    imageUrl: "images/nissan_patrol_black.jpg",
    id: 601,
    title: "Nissan Patrol Black",
    price: "Engine power:400 hp",
    category: "Color:Black",
    speed:"0-100 km/h:6.8 sec",
    color:"Interior Color:Beige",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
    from:"from 350 to 700 AED daily"
  },
  {
    imageUrl: "images/nissan_altima_white.jpg",
    id: 602,
    title: "Nissan Altima White",
    price: "Engine power:270 hp",
    category: "Color:White",
    speed:"0-100 km/h:7.5 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:200 km/h",
    from:"from 280 to 500 AED daily"
  },
  // ==== Toyota ====
  {
    imageUrl: "images/toyota_prado_white.jpg",
    id: 701,
    title: "Toyota Prado White",
    price: "Engine power:270 hp",
    category: "Color:White",
    speed:"0-100 km/h:7.5 sec",
    color:"Interior Color:Beige",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
    from:"from 350 to 650 AED daily"
  },
  {
    imageUrl: "images/toyota_camry_black.jpg",
    id: 702,
    title: "Toyota Camry Black",
    price: "Engine power:203 hp",
    category: "Color:Black",
    speed:"0-100 km/h:7.5 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:210 km/h",
    from:"from 300 to 550 AED daily"
  },
  // ==== Ford ====
  {
    imageUrl: "images/ford_explorer_black.jpg",
    id: 801,
    title: "Ford Explorer Black",
    price: "Engine power:300 hp",
    category: "Color:Black",
    speed:"0-100 km/h:7.0 sec",
    color:"Interior Color:Beige",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
    from:"from 340 to 620 AED daily"
  },
  {
    imageUrl: "images/ford_mustang_red.jpg",
    id: 802,
    title: "Ford Mustang Red",
    price: "Engine power:450 hp",
    category: "Color:Red",
    speed:"0-100 km/h:4.8 sec",
    color:"Interior Color:Black",
    seats:"Seats:4",
    maxspeed:"Max speed:250 km/h",
    from:"from 500 to 850 AED daily"
  }
];

// ===================== LOAD localStorage =====================
let addItem = JSON.parse(localStorage.getItem("productsItem")) || [];
let favoriteItems = JSON.parse(localStorage.getItem("favoriteItems")) || [];

// ===================== DRAW PRODUCTS (main page) =====================
var allProduct = document.querySelector(".product");

function drawItems() {
  if (!allProduct) return;
  let y = product.map((item) => {
    const isFav = favoriteItems.some((f) => f.id === item.id);
    const inCart = addItem.some((c) => c.id === item.id);

    return `
      <div class="product-item" data-id="${item.id}">
        <div class="item-img">
          <img src="${item.imageUrl}">
        </div>
        <div class="produt-contant">
          <h3 class="name">${item.title}</h3>
          <span class="power">${item.price}</span>
          <span class="category">${item.category}</span>
          <br>
          <span class="speed">${item.speed}</span>
          <span class="color">${item.color}</span>
          <br>
          <span class="seats">${item.seats}</span>
          <span class="maxspeed">${item.maxspeed}</span>
          <br>
          <h2 class="from">${item.from}</h2>
<div class="reserve">
<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart favorite" data-id="${item.id}" style="color: green;"></i>
<button class="btn border-success text-success ms-2 addcart" data-id="${item.id}" ${inCart ? 'style="background-color: green !important; color: white !important;"' : ''}>
  ${inCart ? "Remove from Cart" : "reserve"}
</button>
</div>
        </div>
      </div>
    `;
  });
  allProduct.innerHTML = y.join("");

  // attach listeners AFTER DOM elements are created
  document.querySelectorAll(".favorite").forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleFavorite(+this.dataset.id, this);
    });
  });

  document.querySelectorAll(".addcart").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      addToCart(+this.dataset.id);
    });
  });
}

// ===================== FILTER PRODUCTS (search) =====================
function filterProducts() {
  const productsDOM = document.querySelectorAll(".product-item");
  const searchType = (select && select.value ? select.value : "").toLowerCase();
  const searchValue = (searchInput && searchInput.value ? searchInput.value : "").toLowerCase().trim();

  productsDOM.forEach((item) => {
    const nameEl = item.querySelector(".name");
    const catEl = item.querySelector(".category");
    const name = nameEl ? nameEl.textContent.toLowerCase() : "";
    const categoryText = catEl ? catEl.textContent.toLowerCase() : "";
    const category = categoryText.replace("category:", "").trim();

    let match = false;
    if (searchType.includes("product")) {
      match = name.includes(searchValue);
    } else if (searchType.includes("category")) {
      match = category.includes(searchValue);
    }

    item.style.display = match || searchValue === "" ? "block" : "none";
  });
}

if (searchInput) searchInput.addEventListener("input", filterProducts);
if (select) select.addEventListener("change", filterProducts);

// ===================== FAVORITE TOGGLE =====================
function toggleFavorite(id, iconElement) {
  if (!localStorage.getItem("firstName")) {
    window.location = "login.html";
    return;
  }

  const existing = favoriteItems.find((f) => f.id === id);
  if (existing) {
    favoriteItems = favoriteItems.filter((f) => f.id !== id);
    if (iconElement) {
      iconElement.classList.remove("fa-solid");
      iconElement.classList.add("fa-regular");
      iconElement.style.color = "green";
    }
  } else {
    const prod = product.find((p) => p.id === id);
    if (prod) {
      favoriteItems.push({
        id: prod.id,
        title: prod.title,
        imageUrl: prod.imageUrl,
        category: prod.category,
      });
      if (iconElement) {
        iconElement.classList.remove("fa-regular");
        iconElement.classList.add("fa-solid");
        iconElement.style.color = "green";
      }
    }
  }
  localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
}

// ===================== ADD TO CART =====================
function addToCart(id) {
  if (!localStorage.getItem("firstName")) {
    window.location = "login.html";
    return;
  }

  const choosenItem = product.find((p) => p.id === id);
  if (!choosenItem) return;

  let existingItem = addItem.find((x) => x.id === id);
  const mainBtn = document.querySelector(`.product-item[data-id="${id}"] .addcart`);

  if (existingItem) {
    // المنتج موجود → نحذفه من السلة ونرجّع الزرار
    addItem = addItem.filter((x) => x.id !== id);
    if (mainBtn) {
      mainBtn.textContent = "reserve";
      mainBtn.style.backgroundColor = "";
       mainBtn.style.color = "green"; // ✅ يرجّع لون النص للأخضر
    }
  } else {
    // المنتج مش موجود → نضيفه للسلة
    const toAdd = { ...choosenItem, quantity: 1 };
    addItem.push(toAdd);
    if (mainBtn) {
      mainBtn.textContent = "Remove from Cart";
mainBtn.setAttribute("style", "background-color: green !important; color: white !important;");
    }
  }

  localStorage.setItem("productsItem", JSON.stringify(addItem));
  updateBadge();
  renderCartDropdown();
}

// ===================== CART DROPDOWN RENDER =====================
function renderCartDropdown() {
  if (!cartProductDiv) cartProductDiv = document.querySelector(".carts-products div");
  if (!cartProductDiv) return;

  if (addItem.length === 0) {
    cartProductDiv.innerHTML = ""; // keep empty as original
    return;
  }

  cartProductDiv.innerHTML = addItem
    .map((it) => {
      return `
      <div class="cart-item" id="cart-item-${it.id}">
        <h3>${it.title}</h3>
        <p>${it.price}</p>
        <div class="quantity">
          <button onclick="decreaseQuantity(${it.id}, event)">-</button>
          <span id="qty-${it.id}">${it.quantity || 1}</span>
          <button onclick="increaseQuantity(${it.id}, event)">+</button>
        </div>
      </div>
    `;
    })
    .join("");
}

// ===================== QUANTITY HELPERS =====================
function increaseQuantity(id, event) {
  if (event) event.stopPropagation();
  const item = addItem.find((x) => x.id === id);
  if (item) {
    item.quantity = (item.quantity || 1) + 1;
    const el = document.getElementById(`qty-${id}`);
    if (el) el.textContent = item.quantity;
    localStorage.setItem("productsItem", JSON.stringify(addItem));
    updateBadge();
    renderCartDropdown();
  }
}

function decreaseQuantity(id, event) {
  if (event) event.stopPropagation();
  const item = addItem.find((x) => x.id === id);
  if (!item) return;
  if ((item.quantity || 1) > 1) {
    item.quantity = item.quantity - 1;
    const el = document.getElementById(`qty-${id}`);
    if (el) el.textContent = item.quantity;
  } else {
    addItem = addItem.filter((x) => x.id !== id);
    const el = document.getElementById(`cart-item-${id}`);
    if (el) el.remove();
    // reset main button
    const mainBtn = document.querySelector(`.product-item[data-id="${id}"] .addcart`);
    if (mainBtn) {
      mainBtn.textContent = "Add to Cart";
      mainBtn.style.backgroundColor = "";
    }
  }
  localStorage.setItem("productsItem", JSON.stringify(addItem));
  updateBadge();
  renderCartDropdown();
}

// ===================== BADGE UPDATE =====================
function updateBadge() {
  if (!badge) badge = document.querySelector(".badge");
  if (!badge) return;
  const total = addItem.reduce((sum, it) => sum + (it.quantity || 1), 0);
  badge.textContent = total;
}

// ===================== CART ICON TOGGLE =====================
let shoppingCartIcon = document.querySelector(".shopping-cart");
let cartsProducts = document.querySelector(".carts-products");
if (shoppingCartIcon) {
  shoppingCartIcon.addEventListener("click", () => {
    if (!cartsProducts) return;
    if (cartProductDiv && cartProductDiv.innerHTML !== "") {
      cartsProducts.style.display = cartsProducts.style.display === "block" ? "none" : "block";
    }
  });
}

// ===================== INITIALIZE ON LOAD =====================
window.addEventListener("load", () => {
  drawItems();
  renderCartDropdown();
  updateBadge();

  // make sure favorites hearts are red for saved favorites
//   favoriteItems.forEach((f) => {
//     const heart = document.querySelector(`.product-item[data-id="${f.id}"] .favorite`);
//     if (heart) heart.style.color = "red";
//   });
// make sure favorites hearts are green for saved favorites
favoriteItems.forEach((f) => {
  const heart = document.querySelector(`.product-item[data-id="${f.id}"] .favorite`);
  if (heart) {
    heart.classList.remove("fa-regular");
    heart.classList.add("fa-solid");
    heart.style.color = "green";
  }
});

});


// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
const toggleBtn = document.getElementById("ai-toggle-btn");
const aiForm = document.getElementById("car-ai-form");
const getCarBtn = document.getElementById("get-car-btn");
const carResult = document.getElementById("car-result");

toggleBtn.addEventListener("click", () => {
  aiForm.classList.toggle("hidden");
  carResult.innerHTML = ""; // مسح أي نتيجة قديمة
});

const cars = [
  { title: "BMW 430i xDrive Convertible Blue", color:"Blue", seats:4, budgetMin:315, budgetMax:550, usage:"personal", imageUrl:"images/bmw_430_convertible_blue_01-1-600x400.webp" },
  { title: "BMW X5 Sun Stone", color:"Sun Stone", seats:5, budgetMin:470, budgetMax:540, usage:"family", imageUrl:"images/bmw-x5-sun-stone-2-600x400.webp" },
  { title: "BMW M4 Yellow", color:"Yellow", seats:4, budgetMin:540, budgetMax:690, usage:"personal", imageUrl:"images/bmw-m4-yellow-2-600x400.webp" },
  { title: "BMW 520 New Gen Blue", color:"Blue", seats:5, budgetMin:420, budgetMax:480, usage:"family", imageUrl:"images/bmw-520-blue-7-1-600x400.webp" },
  { title: "BMW X7 New Gen White", color:"White", seats:6, budgetMin:890, budgetMax:990, usage:"family", imageUrl:"images/bmw-x7-new-2023-600x400.webp" },
  { title: "BMW XM Green Matte", color:"Green Matte", seats:5, budgetMin:1109, budgetMax:1300, usage:"personal", imageUrl:"images/bmw_xm_green_01-1-600x400.webp" },
  { title: "BMW X7 Dark Blue", color:"Blue", seats:7, budgetMin:566, budgetMax:655, usage:"family", imageUrl:"images/BMW-X7-blue-600x400.webp" },
  { title: "BMW 520i New Gen Grey", color:"Grey", seats:5, budgetMin:420, budgetMax:480, usage:"family", imageUrl:"images/bmw_520_grey_01-600x400.webp" },
  { title: "BMW X5M Convertible Green", color:"Green", seats:5, budgetMin:972, budgetMax:1100, usage:"personal", imageUrl:"images/bmw_x5_m_competition_green_01-600x400.webp" },
  { title: "BMW M850I Grey Matte", color:"Grey", seats:4, budgetMin:281, budgetMax:310, usage:"personal", imageUrl:"images/bmw_330_grey_01-600x400.webp" },
  { title: "BMW 520i Black", color:"Black", seats:5, budgetMin:219, budgetMax:270, usage:"family", imageUrl:"images/bmw_520_black_01-600x400.webp" },
  { title: "BMW 330 New Gen Grey", color:"Grey", seats:5, budgetMin:710, budgetMax:790, usage:"family", imageUrl:"images/bmw-m850i-grey-1-600x400.webp" },
  { title: "BMW 740i Individual Blue", color:"Blue", seats:5, budgetMin:773, budgetMax:840, usage:"family", imageUrl:"images/bmw_740_blue_01-1-600x400.webp" },
  { title: "BMW X6M Competition Grey", color:"Grey", seats:5, budgetMin:943, budgetMax:1030, usage:"personal", imageUrl:"images/bmw_x6_m_competition_grey_01-600x400.webp" },
  { title: "BMW 430 Convertible Blue", color:"Blue", seats:4, budgetMin:473, budgetMax:550, usage:"personal", imageUrl:"images/bmw_430_convertible_blue_01-600x400.webp" },
  
  // ===== Cadillac =====
  { title: "Cadillac Escalade Black", color:"White", seats:7, budgetMin:570, budgetMax:990, usage:"family", imageUrl:"images/Cadillac-escalade-black-1-600x400.webp" },
  { title: "Cadillac Escalade White", color:"Black", seats:7, budgetMin:570, budgetMax:990, usage:"family", imageUrl:"images/Cadillac-Escalade-white-main-600x400.webp" },
  { title: "Cadillac Escalade Black", color:"Black", seats:7, budgetMin:570, budgetMax:990, usage:"family", imageUrl:"images/cadillac_escalade_black_01-600x400.webp" },

  // ===== Ferrari =====
  { title: "Ferrari F8 Tributo Red", color:"Red", seats:2, budgetMin:1390, budgetMax:3240, usage:"personal", imageUrl:"images/ferrari-f8-tributo-1-600x400.webp" },
  { title: "Ferrari F8 Tributo Spider White", color:"White", seats:2, budgetMin:1690, budgetMax:3540, usage:"personal", imageUrl:"images/ferrari-f8-8-600x400.webp" },
  { title: "Ferrari SF90 Purple", color:"Purple", seats:2, budgetMin:5698, budgetMax:8690, usage:"personal", imageUrl:"images/ferrari-sf90-purple-1-600x400.webp" },
  { title: "Ferrari Purosangue Green", color:"Green", seats:4, budgetMin:3900, budgetMax:5500, usage:"family", imageUrl:"images/Ferrari-Purosangue-green-4-600x400.webp" },
  { title: "Ferrari Purosangue Blue", color:"Blue", seats:4, budgetMin:5690, budgetMax:7810, usage:"family", imageUrl:"images/ferrari-purosangue-blue-4-600x400.jpg" },
  { title: "Ferrari Roma Grey", color:"Grey", seats:2, budgetMin:1690, budgetMax:3540, usage:"personal", imageUrl:"images/ferrari-roma-grey-2-600x400.jpg" },
  { title: "Ferrari F8 Tributo Spider Yellow", color:"Yellow", seats:2, budgetMin:1690, budgetMax:3540, usage:"personal", imageUrl:"images/ferrari-f8-yellow-600x400.jpg" },
  { title: "Ferrari Roma Red", color:"Red", seats:4, budgetMin:1690, budgetMax:3540, usage:"family", imageUrl:"images/ferrari-roma-600x400.jpg" },
  { title: "Ferrari SF90 Red", color:"Red", seats:2, budgetMin:5698, budgetMax:8690, usage:"personal", imageUrl:"images/ferrari-sf90-red-1-600x400.jpg" },

  // ===== Lamborghini =====
  { title: "Lamborghini Huracan EVO Yellow", color:"Yellow", seats:2, budgetMin:990, budgetMax:2890, usage:"personal", imageUrl:"images/lamborghini-huracan-evo-yellow-600x400.webp" },
  { title: "Lamborghini Urus Dark Blue", color:"Blue", seats:4, budgetMin:1090, budgetMax:2650, usage:"family", imageUrl:"images/lamborghini-urus-dark-blue-1-600x400 (1).webp" },
  { title: "Lamborghini Urus Black", color:"Black", seats:4, budgetMin:1290, budgetMax:2850, usage:"family", imageUrl:"images/lamborghini-urus-black-600x400.webp" },
  { title: "Lamborghini Urus Grey Matte", color:"Grey Matte", seats:4, budgetMin:1290, budgetMax:2850, usage:"family", imageUrl:"images/lamborghini_urus_grey_matte_02-600x400.webp" },
  { title: "Lamborghini Urus Red", color:"Red", seats:4, budgetMin:1290, budgetMax:2850, usage:"family", imageUrl:"images/lamborghini-urus-red-1-600x400.webp" },
  { title: "Lamborghini Urus Carbon Orange", color:"Orange", seats:4, budgetMin:1290, budgetMax:2850, usage:"family", imageUrl:"images/1-min-1-600x400.webp" },
  { title: "Lamborghini Huracan EVO Orange", color:"Orange", seats:2, budgetMin:1290, budgetMax:3190, usage:"personal", imageUrl:"images/OTR08247-min-600x400.webp" },
  { title: "Lamborghini Huracan STO Black Matt", color:"Grey", seats:2, budgetMin:3885, budgetMax:5925, usage:"personal", imageUrl:"images/lamborghini-huracan-sto-black-matt-3-600x400.webp" },
  { title: "Lamborghini Huracan LP610 Evo Spyder", color:"Orange", seats:2, budgetMin:1690, budgetMax:3290, usage:"personal", imageUrl:"images/lamborghini-huracan-orange-1-600x400.webp" },

  // ===== Mercedes =====
  { title: "Mercedes C200 Convertible Black", color:"Black", seats:4, budgetMin:295, budgetMax:490, usage:"personal", imageUrl:"images/mercedes-C200-black-15-600x400.webp" },
  { title: "Mercedes G63 AMG Black Matte", color:"Black", seats:5, budgetMin:995, budgetMax:1610, usage:"personal", imageUrl:"images/mercedes-g63-amg-black-matte-1-600x400.jpg" },
  { title: "Mercedes A200 White", color:"White", seats:5, budgetMin:200, budgetMax:310, usage:"personal", imageUrl:"images/mercedes_benz_a200_white_01-600x400.jpg" },
  { title: "Mercedes G-Class Brabus G800", color:"White Carbon", seats:5, budgetMin:1150, budgetMax:1645, usage:"personal", imageUrl:"images/mercedes_brabus_g800_amg_white_01-600x400.jpg" },
  { title: "Mercedes G63 AMG Green Matte", color:"Green", seats:5, budgetMin:995, budgetMax:1610, usage:"personal", imageUrl:"images/mercedes-g63-amg-green-matte-1-600x400.jpg" },
  { title: "Mercedes E53 AMG Convetible Blue", color:"Blue", seats:4, budgetMin:550, budgetMax:770, usage:"personal", imageUrl:"images/mercedes_benz_e53_amg_convertible_blue_matte_01-600x400.jpg" },
  { title: "Mercedes-Maybach GLS 600 Blue", color:"Blue", seats:5, budgetMin:680, budgetMax:1490, usage:"family", imageUrl:"images/mercedes-maybach-gls-600-1-600x400.jpg" },
  { title: "Mercedes GLC43 AMG Grey", color:"Grey", seats:5, budgetMin:315, budgetMax:580, usage:"family", imageUrl:"images/mercedes_benz_glc43_amg_greyyellow_01-600x400.jpg" },
  { title: "Mercedes S450L Black", color:"Black", seats:5, budgetMin:480, budgetMax:875, usage:"family", imageUrl:"images/mercedes-s450l-black-600x400.jpg" },

  // ===== Nissan =====
  { title: "Nissan Patrol Black", color:"Black", seats:7, budgetMin:290, budgetMax:490, usage:"family", imageUrl:"images/nissan_patrol_black_01-600x400.webp" },
  { title: "Nissan Patrol White", color:"White", seats:7, budgetMin:290, budgetMax:490, usage:"family", imageUrl:"images/patrol1-min-600x400.webp" },
  { title: "Nissan X-Terra Silver", color:"Silver", seats:7, budgetMin:120, budgetMax:160, usage:"family", imageUrl:"images/nissan-x-terra-9-600x400.webp" },
  { title: "Nissan Patrol New Gen Black", color:"Black", seats:8, budgetMin:390, budgetMax:660, usage:"family", imageUrl:"images/nissan_patrol_new_gen_black_01-1-600x400.webp" },
  { title: "Nissan GT-R Black", color:"Black", seats:2, budgetMin:540, budgetMax:850, usage:"personal", imageUrl:"images/photo_2022-08-12_15-04-12-2-600x400.webp" },
  { title: "Nissan Qashqai Black", color:"Black", seats:5, budgetMin:150, budgetMax:190, usage:"personal", imageUrl:"images/Nissan-Qashqai-black-5-600x400.webp" },
  { title: "Nissan Patrol Black", color:"Black", seats:7, budgetMin:290, budgetMax:490, usage:"family", imageUrl:"images/nissan-patrol-black-1-600x400.webp" },
  { title: "Nissan Patrol Super Safari", color:"White", seats:7, budgetMin:290, budgetMax:490, usage:"family", imageUrl:"images/nissan-patrol-safari-3-600x400.webp" },
  { title: "Nissan Patrol Black", color:"Black", seats:8, budgetMin:290, budgetMax:490, usage:"family", imageUrl:"images/nissan_patrol_black_01-600x400 (1).webp" },

  // ===== Porsche =====
  { title: "Porsche Cayman White", color:"White", seats:2, budgetMin:490, budgetMax:715, usage:"personal", imageUrl:"images/porsche_cayman_white_01-1-600x400.webp" },
  { title: "Porsche 911 Turbo S Black", color:"Black", seats:4, budgetMin:770, budgetMax:2390, usage:"personal", imageUrl:"images/porsche-turbos-600x400 (1).webp" },
  { title: "Porsche Panamera 4 Hybrid Orange", color:"Orange", seats:5, budgetMin:540, budgetMax:830, usage:"family", imageUrl:"images/porsche_panamera_4_orange_01-600x400.webp" },
  { title: "Porsche Macan White", color:"White", seats:5, budgetMin:360, budgetMax:560, usage:"family", imageUrl:"images/porsche_macan_white_01-1-600x400.webp" },
  { title: "Porsche Taycan Grey Matte", color:"Grey Matte", seats:5, budgetMin:550, budgetMax:890, usage:"family", imageUrl:"images/porsche_taycan_grey_matte_01-600x400.webp" },
  { title: "Porsche Cayenne Coupe", color:"Black", seats:5, budgetMin:515, budgetMax:860, usage:"family", imageUrl:"images/porsche_cayenne_matte_black_01-600x400.webp" },
  { title: "Porsche 911 Carrera Cabriolet", color:"Grey Matte", seats:4, budgetMin:795, budgetMax:1570, usage:"personal", imageUrl:"images/porsche_911_carrera_cabriolet_grey_03-600x400.webp" },
  { title: "Porsche Macan Red", color:"Red", seats:5, budgetMin:360, budgetMax:560, usage:"family", imageUrl:"images/porsche_macan_red_07-600x400.webp" },
  { title: "Porsche Boxster Black", color:"Black/Red", seats:2, budgetMin:540, budgetMax:850, usage:"personal", imageUrl:"images/porsche_boxter_black_01-1-600x400.webp" }
];

document.getElementById("get-car-btn").addEventListener("click", function() {
  const usage = document.getElementById("usage").value.trim().toLowerCase();
  const color = document.getElementById("color").value.trim().toLowerCase();
  const budgetInput = document.getElementById("budget").value.trim();
  const seatsInput = document.getElementById("seats").value.trim();

  const budget = budgetInput ? parseInt(budgetInput) : null;
  const seats = seatsInput ? parseInt(seatsInput) : null;

  const filtered = cars.filter(car => {
    let match = true;

    // نوع الاستخدام
    if (usage && car.usage.toLowerCase() !== usage) match = false;

    // اللون
    if (color && car.color.toLowerCase() !== color) match = false;

    // المقاعد
    if (seats && car.seats !== seats) match = false;

    // الميزانية
    if (budget && (budget < car.budgetMin || budget > car.budgetMax)) match = false;

    return match;
  });

  const resultDiv = document.getElementById("car-result");
  resultDiv.innerHTML = ""; // نمسح أي نتيجة قديمة

  if (filtered.length === 0) {
    resultDiv.innerHTML = "<p>لا توجد سيارات مطابقة لاختياراتك.</p>";
  } else {
    filtered.forEach(car => {
      const card = document.createElement("div");
      card.classList.add("car-card");
      card.innerHTML = `
        <img src="${car.imageUrl}" alt="${car.title}" width="150">
        <br>
        <div class="car-info">
          <h3>${car.title}</h3>
          <p>Color: ${car.color}</p>
          <p>Seats: ${car.seats}</p>
          <p>form: ${car.budgetMin} - ${car.budgetMax} AED</p>
        </div>
      `;
      resultDiv.appendChild(card);
    });
  }
});
