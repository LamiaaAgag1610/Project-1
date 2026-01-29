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
var product = [
  {
    imageUrl:
      "images/nissan_patrol_black_01-600x400.webp",
    id: 1,
    title: "Nissan Patrol Black",
    price: "Engine power:405 hp",
    category: "Color:Black",
    speed:"0-100 km/h:6.6 sec",
    color:"Interior Color:Red/Black",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
    from:"from 290 to 490 AED daily<br>8700 AED monthly",

  },
  {
    imageUrl: "images/patrol1-min-600x400.webp",
    id: 2,
    title: "Nissan Patrol White",
    price: "Engine power:405 hp",
    category: "Color:White",
    speed:"0-100 km/h:6.6 sec",
    color:"Interior Color:Orange",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
    from:"from 290 to 490 AED daily<br>8700 AED monthly",
  },
  {
    imageUrl: "images/nissan-x-terra-9-600x400.webp",
    id: 3,
    title: "Nissan X-Terra Silver",
    price: "Engine power:165 hp",
    category: "Color:Silver",
    speed:"0-100 km/h:12 sec",
    color:"Interior Color:Black",
    seats:"Seats:7",
    maxspeed:"Max speed:160 km/h",
    from:"from 120 to 160 AED daily<br>3600 AED monthly",
  },
  {
    imageUrl: "images/nissan_patrol_new_gen_black_01-1-600x400.webp",
    id: 4,
    title: "Nissan Patrol New Gen Black",
    price: "Engine power:316 hp",
    category: "Color:Black",
    speed:"0-100 km/h:6.6 sec",
    color:"Interior Color:Black",
    seats:"Seats:8",
    maxspeed:"Max speed:250 km/h",
    from:"from 390 to 660 AED daily<br>11700 AED monthly",
  },
  {
    imageUrl: "images/photo_2022-08-12_15-04-12-2-600x400.webp",
    id: 5,
    title: "Nissan GT-R Black",
    price: "Engine power:570 hp",
    category: "Color:Black",
    speed:"0-100 km/h:2.8 sec",
    color:"Interior Color:Black",
    seats:"Seats:2",
    maxspeed:"Max speed:315 km/h",
        from:"from 540 to 850 AED daily<br>16200 AED monthly",
  },
  {
     imageUrl: "images/Nissan-Qashqai-black-5-600x400.webp",
    id: 6,
    title: "Nissan Qashqai Black",
    price: "Engine power:140 hp",
    category: "Color:Black",
    speed:"0-100 km/h:10 sec",
    color:"Interior Color:Black",
    seats:"Seats:5",
    maxspeed:"Max speed:200 km/h",
        from:"from 150 to 190 AED daily<br>4500 AED monthly",
  },
  {
    imageUrl:"images/nissan-patrol-black-1-600x400.webp",
    id: 7,
    title: "Nissan Patrol Black",
    price: "Engine power:405 hp",
    category: "Color:Black",
    speed:"0-100 km/h:6.6 sec",
    color:"Interior Color:Black",
    seats:"Seats:7",
    maxspeed:"Max speed:210 km/h",
        from:"from 290 to 490 AED daily<br>8700 AED monthly",
  },
  {
    imageUrl:"images/nissan-patrol-safari-3-600x400.webp",
    id: 8,
    title: "Nissan Patrol Super Safari",
    price: "Engine power:280 hp",
    category: "Color:White",
    speed:"0-100 km/h:10.1 sec",
    color:"Interior Color:Brown",
    seats:"Seats:7",
    maxspeed:"Max speed:155 km/h",
        from:"from 290 to 490 AED daily<br>8700 AED monthly",
  },
  {
    imageUrl:"images/nissan_patrol_black_01-600x400 (1).webp",
    id: 9,
    title: "Nisaan Patrol Black ",
    price: "Engine power:275 hp",
    category: "Color:Black",
    speed:"0-100 km/h:11.5 sec",
    color:"Interior Color:Black",
    seats:"Seats:8",
    maxspeed:"Max speed:250 km/h",
        from:"from 290 to 490 AED daily<br>8700 AED monthly",
  },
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
<a href="tel:+97142536700" class="cull-us">
  <i class="fa-solid fa-phone"></i> Call Us
</a>
<button class="Reserve-btn" data-id="${item.id}">
  <i class="fa-regular fa-calendar"></i> Reserve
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
// ///////////////////////////////////////////
const modal = document.getElementById("reserveModal");
const closeModal = document.querySelector(".close-modal");
const modalCarImg = document.getElementById("modalCarImg");
const modalCarTitle = document.getElementById("modalCarTitle");

document.addEventListener("click", function (e) {
  const reserveBtn = e.target.closest(".Reserve-btn");
  if (!reserveBtn) return;

  const id = +reserveBtn.dataset.id;
  const car = product.find((p) => p.id === id);
  if (!car) return;

  modalCarImg.src = car.imageUrl;
  modalCarTitle.innerHTML = `${car.title}`;

  modal.style.display = "flex";
});

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
// // ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
const sendBtn = document.querySelector(".send-btn");
const reserveModal = document.getElementById("reserveModal");
const successModal = document.getElementById("successModal");
const closeSuccess = document.querySelector(".close-success");

sendBtn.addEventListener("click", function (e) {
  e.preventDefault();

  // ظظظظظظظظظظظظظظظظظظظظظظظظظظظ
  // جلب ألوان السيارات المختارة
const selectedColors = Array.from(document.querySelectorAll("input[name='carColor']:checked"))
  .map(checkbox => checkbox.value);

console.log("Selected Colors:", selectedColors);


  // جلب القيم
  const name = document.querySelector(".modal-content input[type='text']").value.trim();
  const phone = document.querySelector(".modal-content input[type='tel']").value.trim();
  const start = startDate.value;
  const end = endDate.value;

  // فاليديشن
  if (!name || !phone || !start || !end) {
    alert("Please fill in all required fields!");
    return; // لو أي حاجة ناقصة، ما يكملش
  }

  // لو كل البيانات تمام
  reserveModal.style.display = "none"; // اغلاق مودال الفورم
  successModal.style.display = "flex";   // فتح مودال الشكر

  console.log("Name:", name);
  console.log("Phone:", phone);
  console.log("Rental from:", start);
  console.log("Rental to:", end);
});

// قفل رسالة الشكر
closeSuccess.addEventListener("click", function () {
  successModal.style.display = "none";
});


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


// ////////////////////////////////////////////////////////////////
// ====== 1. ربط input البحث مع الكود ======
const searchBMWInput = document.querySelector(".search-car"); // طبقًا للـ HTML عندك
const productContainer = document.querySelector(".product"); // المكان اللي هنعرض فيه المنتجات

// ====== 2. دالة البحث ======
function searchBMW() {
  const query = searchBMWInput.value.toLowerCase().trim();

  const filtered = product.filter((car) =>
    car.title.toLowerCase().includes(query)
  );

  // عرض النتائج
  productContainer.innerHTML = filtered
    .map((car) => {
      return `
      <div class="product-item" data-id="${car.id}">
        <div class="item-img">
          <img src="${car.imageUrl}" alt="${car.title}">
        </div>
        <div class="produt-contant">
          <h3 class="name">${car.title}</h3>
          <span class="power">${car.price}</span>
          <span class="category">${car.category}</span>
          <br>
          <span class="speed">${car.speed}</span>
          <span class="color">${car.color}</span>
          <br>
          <span class="seats">${car.seats}</span>
          <span class="maxspeed">${car.maxspeed}</span>
          <br>
          <h2 class="from">${car.from}</h2>
        </div>
      </div>
      `;
    })
    .join("");

  // لو البحث فاضي نرجع كل المنتجات
  if (query === "") {
    drawItems();
  }
}

// ====== 3. ربط البحث مع كل مرة كتابة ======
searchBMWInput.addEventListener("input", searchBMW);
