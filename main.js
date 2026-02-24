




document.addEventListener("DOMContentLoaded", () => {

  /* ========= MOBILE MENU ========= */
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    const menuBtnIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");

      const isOpen = navLinks.classList.contains("open");
      menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
      );
    });

    navLinks.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtnIcon.setAttribute("class", "ri-menu-line");
    });
  }

  /* ========= SCROLL REVEAL ========= */
  if (typeof ScrollReveal !== "undefined") {
    const scrollRevealOption = {
      origin: "bottom",
      distance: "50px",
      duration: 1000,
    };

    ScrollReveal().reveal(".header__image img", {
      ...scrollRevealOption,
      origin: "right",
    });
    ScrollReveal().reveal(".header__content h1", {
      ...scrollRevealOption,
      delay: 500,
    });
    ScrollReveal().reveal(".header__content p", {
      ...scrollRevealOption,
      delay: 1000,
    });
    ScrollReveal().reveal(".header__btns", {
      ...scrollRevealOption,
      delay: 1500,
    });

    ScrollReveal().reveal(".arrival__card", {
      ...scrollRevealOption,
      interval: 500,  
    });

    ScrollReveal().reveal(".sale__image img", {
      ...scrollRevealOption,
      origin: "left",
    });
    ScrollReveal().reveal(".sale__content h2", {
      ...scrollRevealOption,
      delay: 500,
    });
    ScrollReveal().reveal(".sale__content p", {
      ...scrollRevealOption,
      delay: 1000,
    });
    ScrollReveal().reveal(".sale__content h4", {
      ...scrollRevealOption,
      delay: 1000,
    });
    ScrollReveal().reveal(".sale__btn", {
      ...scrollRevealOption,
      delay: 1500,
    });

    ScrollReveal().reveal(".favourite__card", {
      ...scrollRevealOption,
      interval: 500,
    });
  }

  /* ========= BANNER DUPLICATE ========= */
  const banner = document.querySelector(".banner__container");
  if (banner) {
    const bannerContent = Array.from(banner.children);

    bannerContent.forEach((item) => {
      const duplicateNode = item.cloneNode(true);
      duplicateNode.setAttribute("aria-hidden", true);
      banner.appendChild(duplicateNode);
    });
  }

  /* ========= PRODUCT DETAILS ========= */
  const products = {
    1: {
      name: "Jodha Peplum Kurti – A Jaipur Dream",
      oldPrice: "Rs. 1299",
      newPrice: "Rs. 499",
      image: "assets/IMG_2689.PNG",
    },
    2: {
      name: "Cocoa Short V-neck Kurti",
      oldPrice: "Rs. 1499",
      newPrice: "Rs. 699",
      image: "assets/IMG_2690.PNG",
    },
  };

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (productId && products[productId]) {
    const nameEl = document.getElementById("product-name");
    const oldEl = document.getElementById("old-price");
    const newEl = document.getElementById("new-price");
    const imgEl = document.getElementById("product-img");

    if (nameEl) nameEl.innerText = products[productId].name;
    if (oldEl) oldEl.innerText = products[productId].oldPrice;
    if (newEl) newEl.innerText = products[productId].newPrice;
    if (imgEl) imgEl.src = products[productId].image;
  }

  /* ========= AVAILABILITY FILTER ========= */
  const availabilityFilter = document.getElementById("availability-filter");
  const productCards = document.querySelectorAll(".product__card");

  if (availabilityFilter) {
    availabilityFilter.addEventListener("change", () => {
      const value = availabilityFilter.value;

      productCards.forEach((card) => {
        const stock = card.dataset.stock;

        if (value === "all" || stock === value) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

});





const priceFilter = document.getElementById("price-filter");
const productGrid = document.querySelector(".product__grid");

if (priceFilter && productGrid) {
  priceFilter.addEventListener("change", () => {
    const cards = Array.from(
      productGrid.querySelectorAll(".product__card")
    );

    if (priceFilter.value === "low") {
      cards.sort(
        (a, b) => a.dataset.price - b.dataset.price
      );
    }

    if (priceFilter.value === "high") {
      cards.sort(
        (a, b) => b.dataset.price - a.dataset.price
      );
    }

    // Re-append sorted cards
    cards.forEach(card => productGrid.appendChild(card));
  });
}





document.addEventListener("DOMContentLoaded", () => {
  const sortFilter = document.getElementById("sort-filter");
  const productGrid = document.querySelector(".product__grid");

  if (!sortFilter || !productGrid) return;

  sortFilter.addEventListener("change", () => {
    const cards = Array.from(
      productGrid.querySelectorAll(".product__card")
    );

    switch (sortFilter.value) {

      case "low":
        cards.sort((a, b) =>
          a.dataset.price - b.dataset.price
        );
        break;

      case "high":
        cards.sort((a, b) =>
          b.dataset.price - a.dataset.price
        );
        break;

      case "new":
        cards.sort((a, b) =>
          b.dataset.new - a.dataset.new
        );
        break;

      case "best":
        cards.sort((a, b) =>
          b.dataset.best - a.dataset.best
        );
        break;
    }

    // DOM me wapas add
    cards.forEach(card =>
      productGrid.appendChild(card)
    );
  });
});






/* ===== SIZE SELECTION ===== */
const sizeButtons = document.querySelectorAll(".size-options button");
let selectedSize = "L"; // default

sizeButtons.forEach(button => {
  button.addEventListener("click", () => {

    // remove active from all
    sizeButtons.forEach(btn => btn.classList.remove("active"));

    // add active to clicked
    button.classList.add("active");

    // store selected size
    selectedSize = button.dataset.size;

    console.log("Selected Size:", selectedSize);
  });
});




/* ================= QUANTITY LOGIC =================*/
let quantity = 1;

const qtyValue = document.getElementById("qty-value");
const qtyPlus = document.getElementById("qty-plus");
const qtyMinus = document.getElementById("qty-minus");

// Safety check (product.html ke liye)
if (qtyPlus && qtyMinus && qtyValue) {

  qtyPlus.addEventListener("click", () => {
    quantity++;
    qtyValue.innerText = quantity;
  });

  qtyMinus.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      qtyValue.innerText = quantity;
    }
  });

}







/* ================= CART FUNCTIONS (GLOBAL) ================= 

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItemsDiv || !cartCount || !cartTotal) return;

  const cart = getCart();

  cartItemsDiv.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const price = parseInt(item.price.replace("Rs.", ""));
    total += price * item.quantity;
    count += item.quantity;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" />
        <div>
          <h4>${item.name}</h4>
          <p>Size: ${item.size}</p>
          <p>Qty: ${item.quantity}</p>
          <strong>₹${price * item.quantity}</strong>
        </div>
      </div>
    `;
  });

  cartCount.innerText = count;
  cartTotal.innerText = "₹" + total;
}

function openCart() {
  const drawer = document.getElementById("cart-drawer");
  drawer?.classList.add("open");
}

function closeCart() {
  const drawer = document.getElementById("cart-drawer");
  drawer?.classList.remove("open");
}


*/



/*


/* ================= PRODUCT PAGE LOGIC ================= */


/**************** SIMPLE WORKING CART ****************/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("open");
}

function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("open");
}

function renderCart() {
  const itemsDiv = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-count");

  if (!itemsDiv || !totalEl) return;

  itemsDiv.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    itemsDiv.innerHTML += `
      <div class="cart-item">
        <h4>${item.name}</h4>
        <p>Size: ${item.size}</p>
        <p>Qty: ${item.quantity}</p>
        <strong>₹${item.price * item.quantity}</strong>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = "₹" + total;
  if (countEl) countEl.innerText = count;
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

document.getElementById("close-cart")?.addEventListener("click", closeCart);

document.addEventListener("DOMContentLoaded", () => {


  document.getElementById("close-cart")?.addEventListener("click", () => {
  document.getElementById("cart-drawer")?.classList.remove("open");
});


  renderCart();

  let selectedSize = "L";
  let quantity = 1;

  const sizeButtons = document.querySelectorAll(".size-options button");
  const qtyValue = document.getElementById("qty-value");
  const qtyPlus = document.getElementById("qty-plus");
  const qtyMinus = document.getElementById("qty-minus");
  const addBtn = document.getElementById("add-to-cart");

  sizeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sizeButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.dataset.size;
    });
  });

  qtyPlus?.addEventListener("click", () => {
    quantity++;
    if (qtyValue) qtyValue.innerText = quantity;
  });

  qtyMinus?.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      if (qtyValue) qtyValue.innerText = quantity;
    }
  });

  addBtn?.addEventListener("click", () => {
    const name = document.getElementById("product-name")?.innerText;
    const priceText = document.getElementById("new-price")?.innerText;

    if (!priceText) return;

    const price = parseInt(priceText.replace(/[^0-9]/g, ""));

    const existing = cart.find(
  item => item.name === name && item.size === selectedSize
);

if (existing) {
  existing.quantity += quantity;
} else {
  cart.push({
    name,
    price,
    size: selectedSize,
    quantity
  });
}

    saveCart();
    renderCart();
    openCart();
  });

});











const PAYMENT_LINK = "#";

document.querySelector(".checkout-btn").addEventListener("click", () => {
  window.location.href = PAYMENT_LINK;
});


document.querySelector(".buy-now").addEventListener("click", () => {
  window.location.href = PAYMENT_LINK;
});


