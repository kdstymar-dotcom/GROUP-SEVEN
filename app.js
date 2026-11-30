const WHATSAPP_NUMBER = "233556012284";

let cart = [];

const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

function money(amount) {
  return "GHS " + amount.toFixed(2);
}

// ADD TO CART
document.querySelectorAll(".add-to-cart").forEach(function(button) {
  button.addEventListener("click", function() {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (!id || !name || !Number.isFinite(price) || price <= 0) {
      alert("Invalid product information.");
      return;
    }

    const existing = cart.find(function(item) {
      return item.id === id;
    });

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        id: id,
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();

    button.textContent = "Added!";
    setTimeout(function() {
      button.textContent = "Add to Cart";
    }, 1000);
  });
});

// DISPLAY CART
function updateCart() {
  cartItems.replaceChildren();

  let quantity = 0;
  let total = 0;

  cart.forEach(function(item) {
    quantity += item.quantity;
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");
    details.className = "cart-item-info";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const subtotal = document.createElement("p");
    subtotal.textContent = money(item.price * item.quantity);

    details.append(name, subtotal);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "-";
    minus.addEventListener("click", function() {
      changeQuantity(item.id, -1);
    });

    const count = document.createElement("span");
    count.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.addEventListener("click", function() {
      changeQuantity(item.id, 1);
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "Remove";
    remove.addEventListener("click", function() {
      removeProduct(item.id);
    });

    controls.append(minus, count, plus, remove);
    row.append(details, controls);
    cartItems.appendChild(row);
  });

  cartCount.textContent = quantity;
  cartTotal.textContent = money(total);

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your cart is empty.";
    cartItems.appendChild(empty);
  }
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
  const item = cart.find(function(product) {
    return product.id === id;
  });

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeProduct(id);
    return;
  }

  updateCart();
}

// REMOVE ITEM
function removeProduct(id) {
  cart = cart.filter(function(item) {
    return item.id !== id;
  });

  updateCart();
}

// OPEN CART
document.getElementById("open-cart").addEventListener("click", function() {
  cartModal.classList.add("active");
  cartModal.setAttribute("aria-hidden", "false");
});

// CLOSE CART
function closeCart() {
  cartModal.classList.remove("active");
  cartModal.setAttribute("aria-hidden", "true");
}

document.getElementById("close-cart").addEventListener("click", closeCart);

cartModal.addEventListener("click", function(event) {
  if (event.target === cartModal) {
    closeCart();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeCart();
  }
});
// WHATSAPP PRODUCT ENQUIRIES
document.querySelectorAll("[data-enquire]").forEach(function(button) {
  button.addEventListener("click", function() {
    const product = button.dataset.enquire;

    const message = "Hello GoldenCrust Bakery. I want to enquire about " + product + ".";

    const url = "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
  });
});

// CUSTOMER CHECKOUT
document.getElementById("checkout-form").addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const customerName = document.getElementById("customer-name").value.trim();
  const customerPhone = document.getElementById("customer-phone").value.trim();
  const customerAddress = document.getElementById("customer-address").value.trim();

  if (!customerName || !customerPhone || !customerAddress) {
    alert("Please complete all delivery details.");
    return;
  }

  let total = 0;

  let message = "HELLO GOLDENCRUST BAKERY!\n\n";
  message += "NEW ORDER\n\n";
  message += "Customer: " + customerName + "\n";
  message += "Phone: " + customerPhone + "\n";
  message += "Address: " + customerAddress + "\n\n";
  message += "ORDER DETAILS:\n";

  cart.forEach(function(item) {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    message += item.name + " x " + item.quantity +
      " = " + money(subtotal) + "\n";
  });

  message += "\nTOTAL: " + money(total);
  message += "\n\nPlease confirm my order. Thank you!";

  const url = "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
});

// START
updateCart();

console.log("GoldenCrust Bakery loaded successfully.");