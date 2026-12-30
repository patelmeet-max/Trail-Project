const CRAFTS = [
  {
    id: 1,
    title: "Lotus Diya Set",
    desc: "Handmade velvet pipe cleaner lotus diyas in yellow, white, and red with green leaves, golden bead accents, and brass-rimmed tealight holders for festive decor and gifting.",
    category: "Pipe Cleaner Diya",
    price: 120,
    mrp: 199,
    rating: "4.9",
    reviews: "140",
    colors: ["#e8b824", "#f6f2eb", "#b83a3a", "#4f6d55"],
    image: "https://lh3.googleusercontent.com/d/1SJk_szGu7ApUZ7DPU4IUpP0aXRToz0iJ=w1000",
    gallery: [
      "https://lh3.googleusercontent.com/d/1SJk_szGu7ApUZ7DPU4IUpP0aXRToz0iJ=w1000",
      "https://lh3.googleusercontent.com/d/1H7elUXsYEOQATGJSAFI9zZIMbwkpv1eD=w1000"
    ],
    alt: "Handmade floral diya craft with warm light"
  },
  {
    id: 2,
    title: "Petals Flower Diya",
    desc: "Layered translucent floral petal diyas accented with faux pearls, vibrant bases, and ornate brass tealight cups to bring warm glow to festive evenings and table setups.",
    category: "Resin Petals Diya",
    price: 250,
    mrp: 399,
    rating: "4.8",
    reviews: "86",
    colors: ["#d97a93", "#e6c36a", "#faf6f0"],
    image: "https://lh3.googleusercontent.com/d/1H7elUXsYEOQATGJSAFI9zZIMbwkpv1eD=w1000",
    alt: "Handmade decorative holders and craft pieces"
  },
  {
    id: 3,
    title: "Navratri Ornament Set",
    desc: "Handcrafted festive bangles, earrings, and traditional ornaments featuring colourful embroidered fabric, cowrie shells, and mirror details for Garba, Navratri, and ethnic styling.",
    category: "Bangles & Ornaments",
    price: 450,
    mrp: 799,
    rating: "4.9",
    reviews: "212",
    colors: ["#b85d4b", "#2f5d62", "#d69e2e", "#8b2635"],
    image: "https://lh3.googleusercontent.com/d/1U1HZm-aQM6A81lBs6a4X5dIoyIsKGL6G=w1000",
    alt: "Handmade decorative bangles set"
  },
  {
    id: 4,
    title: "Keychains (Customisable)",
    desc: "Soft hand-wrapped yarn alphabet keychains in bright shades",
    category: "Keychains",
    price: 250,
    mrp: 349,
    rating: "4.7",
    reviews: "64",
    colors: ["#e05a47", "#f2c14e", "#4f6d55", "#6b5b95"],
    image: "https://lh3.googleusercontent.com/d/1xy5TY9VNiFZPAH3LWG5Nsx0kxRiTRsqm=w1000",
    alt: "Handmade colourful yarn craft pieces"
  },
  {
    id: 5,
    title: "Handmade Gift Tags & Hangings",
    desc: "Custom painted & cut-out gift tags for hampers and festive gifts",
    category: "Tags",
    price: 180,
    mrp: 299,
    rating: "4.8",
    reviews: "95",
    colors: ["#c84b31", "#ecdbba", "#2d4263"],
    image: "https://drive.google.com/thumbnail?id=15yMwZpnkb8U5pAcms1pnfW6KGKj4Bx0f&sz=w1000",
    alt: "Handmade colourful festive gift tags with mirror work and red cord"
  },
  {
    id: 6,
    title: "Peacock Feather Baby Shower Brooch Set",
    desc: "Set of handmade circular fabric badges, peacock feather accents, and handwritten calligraphy for baby shower or godh bharai celebrations",
    category: "BROOCH",
    price: 380,
    mrp: 599,
    rating: "5.0",
    reviews: "53",
    colors: ["#1f6f78", "#d4af37", "#f4ece1"],
    image: "https://lh3.googleusercontent.com/d/1CF13QK-lWUvbQxJ2dmj4Cxij-irJ3CJp=w1000",
    alt: "Peacock Feather Baby Shower Brooch Set"
  }
];

const OWNER_ORDERS_KEY = "cbh_orders";
const OWNER_CHANNEL_NAME = "cbh_orders_channel";
const APPS_SCRIPT_DEPLOYMENT_ID = "AKfycbzrPLgbC1U29dk82i0_9psOQixuyydTd01lfSKKoPSltV1ZB61OlGA43FX1FFHPK4-eHQ";
const OWNER_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzrPLgbC1U29dk82i0_9psOQixuyydTd01lfSKKoPSltV1ZB61OlGA43FX1FFHPK4-eHQ/exec";

let cart = [];
let pendingBuyNow = null;

let deliveryAddress = {
  name: "Patel Meet",
  email: "",
  line: "Navsari",
  city: "Navsari",
  pin: "396445",
  phone: "+91 98765 43210"
};

let activeDetailCraft = null;
let activeDetailPrice = 0;
let activeDetailVariant = "";

const productGrid = document.getElementById("product-grid");
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsList = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const cartFeedback = document.getElementById("cart-feedback");

const quickBuyModal = document.getElementById("quick-buy-modal");
const quickBuySummary = document.getElementById("quick-buy-summary");
const quickBuyForm = document.getElementById("quick-buy-form");
const quickBuyEmail = document.getElementById("quick-buy-email");
const quickBuyPhone = document.getElementById("quick-buy-phone");
const quickBuyAddress = document.getElementById("quick-buy-address");
const quickBuyFeedback = document.getElementById("quick-buy-feedback");

const checkoutModal = document.getElementById("checkout-modal");
const checkoutBackBtn = document.getElementById("checkout-back-btn");
const closeCheckoutBtn = document.getElementById("close-checkout-btn");
const toggleAddressEditBtn = document.getElementById("toggle-address-edit-btn");
const addressSummary = document.getElementById("address-summary");
const addrNameView = document.getElementById("addr-name-view");
const addrLinesView = document.getElementById("addr-lines-view");
const addrPhoneView = document.getElementById("addr-phone-view");
const addressForm = document.getElementById("address-form");
const addrName = document.getElementById("addr-name");
const addrLine = document.getElementById("addr-line");
const addrCity = document.getElementById("addr-city");
const addrPin = document.getElementById("addr-pin");
const addrPhone = document.getElementById("addr-phone");
const paymentCardFields = document.getElementById("payment-card-fields");
const paymentUpiFields = document.getElementById("payment-upi-fields");
const checkoutItemsList = document.getElementById("checkout-items-list");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutShippingEl = document.getElementById("checkout-shipping");
const checkoutTotalEl = document.getElementById("checkout-total");
const placeOrderBtn = document.getElementById("place-order-btn");
const checkoutFeedback = document.getElementById("checkout-feedback");

const detailModal = document.getElementById("product-detail-modal");
const detailBackBtn = document.getElementById("detail-back-btn");
const detailCloseBtn = document.getElementById("detail-close-btn");
const detailBreadcrumbCat = document.getElementById("detail-breadcrumb-cat");
const detailBreadcrumbTitle = document.getElementById("detail-breadcrumb-title");
const detailThumbs = document.getElementById("detail-thumbs");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailPrice = document.getElementById("detail-price");
const detailMrp = document.getElementById("detail-mrp");
const detailDesc = document.getElementById("detail-desc");
const detailSwatches = document.getElementById("detail-swatches");
const detailBoxPrice = document.getElementById("detail-box-price");
const detailQty = document.getElementById("detail-qty");
const detailAddBtn = document.getElementById("detail-add-btn");
const detailBuyBtn = document.getElementById("detail-buy-btn");
const detailBuyFeedback = document.getElementById("detail-buy-feedback");

const orderStatusBanner = document.getElementById("order-status-banner");
const orderStatusText = document.getElementById("order-status-text");
const dismissOrderStatusBtn = document.getElementById("dismiss-order-status-btn");

function formatMoney(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function notifyOwnerWebhook(order) {
  if (!OWNER_WEBHOOK_URL) return;
  fetch(OWNER_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      ...order,
      deploymentId: APPS_SCRIPT_DEPLOYMENT_ID
    }),
    keepalive: true
  }).catch(() => {
    // ignore network errors so checkout UX is unaffected
  });
}

function saveOrderForOwner(order) {
  let orders = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(OWNER_ORDERS_KEY) || "[]");
    if (Array.isArray(parsed)) orders = parsed;
  } catch {
    orders = [];
  }
  orders.unshift(order);
  localStorage.setItem(OWNER_ORDERS_KEY, JSON.stringify(orders));

  if ("BroadcastChannel" in window) {
    const ch = new BroadcastChannel(OWNER_CHANNEL_NAME);
    ch.postMessage({ type: "order_added" });
    ch.close();
  }

  notifyOwnerWebhook(order);
}

function anyOverlayOpen() {
  return !detailModal.hidden || !quickBuyModal.hidden || !checkoutModal.hidden;
}

function syncBodyScroll() {
  document.body.style.overflow = anyOverlayOpen() ? "hidden" : "";
}

function openQuickBuyModal(craft, unitPrice, variant, qty) {
  pendingBuyNow = { craft, unitPrice, variant, qty };
  const total = unitPrice * qty;
  quickBuySummary.textContent = `${craft.title} (${variant}) × ${qty} — ${formatMoney(total)}`;
  quickBuyEmail.value = deliveryAddress.email || "";
  quickBuyPhone.value = deliveryAddress.phone || "";
  quickBuyAddress.value = `${deliveryAddress.line}, ${deliveryAddress.city}, ${deliveryAddress.pin}`;
  quickBuyFeedback.textContent = "";
  quickBuyModal.hidden = false;
  syncBodyScroll();
  quickBuyEmail.focus();
}

function closeQuickBuyModal() {
  quickBuyModal.hidden = true;
  pendingBuyNow = null;
  syncBodyScroll();
}

function renderAddressSummary() {
  addrNameView.textContent = `Delivering to ${deliveryAddress.name}`;
  addrLinesView.textContent = `${deliveryAddress.line}, ${deliveryAddress.city}, ${deliveryAddress.pin}, India`;
  addrPhoneView.textContent = `Phone: ${deliveryAddress.phone}`;
}

function renderCheckoutSummary() {
  checkoutItemsList.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item) => {
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;
    const li = document.createElement("li");
    li.className = "checkout-item-row";
    li.innerHTML = `<span>${item.title} (${item.variant}) &times; ${item.qty}</span><strong>${formatMoney(lineTotal)}</strong>`;
    checkoutItemsList.appendChild(li);
  });

  const shipping = subtotal >= 500 || subtotal === 0 ? 0 : 60;
  checkoutSubtotalEl.textContent = formatMoney(subtotal);
  checkoutShippingEl.textContent = shipping === 0 ? "FREE" : formatMoney(shipping);
  checkoutTotalEl.textContent = formatMoney(subtotal + shipping);
}

function openCheckoutModal() {
  if (cart.length === 0) {
    cartFeedback.textContent = "Add at least one craft item first.";
    return;
  }
  closeCart();
  checkoutFeedback.textContent = "";
  addressForm.hidden = true;
  renderAddressSummary();
  renderCheckoutSummary();
  checkoutModal.hidden = false;
  syncBodyScroll();
}

function closeCheckoutModal() {
  checkoutModal.hidden = true;
  syncBodyScroll();
}

function finishOrderPlacement() {
  if (cart.length === 0) return;
  const methodInput = document.querySelector('input[name="payment-method"]:checked');
  const method = methodInput ? methodInput.value : "UPI";
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 500 ? 0 : 60;
  const total = subtotal + shipping;

  const orderId = "ORD-" + Date.now().toString(36).toUpperCase();
  saveOrderForOwner({
    id: orderId,
    date: new Date().toLocaleString("en-IN"),
    customer: deliveryAddress.name,
    email: deliveryAddress.email,
    phone: deliveryAddress.phone,
    city: deliveryAddress.city,
    address: `${deliveryAddress.line}, ${deliveryAddress.city}, ${deliveryAddress.pin}`,
    payment: method,
    items: cart.map((i) => ({
      title: i.title,
      qty: i.qty,
      price: i.price,
      image: (CRAFTS.find((c) => c.id === i.id) || {}).image || ""
    })),
    total
  });

  checkoutFeedback.textContent = `Order placed successfully (${orderId}) for ${formatMoney(total)} via ${method}.`;
  cart = [];
  renderCart();
}

function renderProducts() {
  productGrid.innerHTML = "";

  CRAFTS.forEach((craft) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.addEventListener("click", () => openDetailModal(craft));

    const imgWrap = document.createElement("div");
    imgWrap.className = "product-image-wrap";

    const img = document.createElement("img");
    img.className = "product-image";
    img.src = craft.image;
    img.alt = craft.alt;
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      img.alt = `${craft.title} (image unavailable)`;
      img.style.backgroundColor = "#f6efe9";
    });

    const body = document.createElement("div");
    body.className = "product-body";

    const priceRow = document.createElement("div");
    priceRow.className = "price-row";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatMoney(craft.price);
    priceRow.appendChild(price);

    if (craft.mrp && craft.mrp > craft.price) {
      const mrp = document.createElement("span");
      mrp.className = "product-mrp";
      mrp.innerHTML = `M.R.P. <s>${formatMoney(craft.mrp)}</s>`;
      priceRow.appendChild(mrp);
    }

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = craft.title;

    const desc = document.createElement("p");
    desc.className = "product-desc";
    desc.textContent = craft.desc;

    imgWrap.append(img);
    body.append(priceRow, title, desc);
    card.append(imgWrap, body);
    productGrid.appendChild(card);
  });
}

function addToCartItem(craft, unitPrice, variant, qty = 1) {
  const key = `${craft.id}::${variant}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key,
      id: craft.id,
      title: craft.title,
      variant,
      price: unitPrice,
      qty
    });
  }
  cartFeedback.textContent = "";
  renderCart();
}

function renderCart() {
  cartItemsList.innerHTML = "";
  let totalQty = 0;
  let subtotal = 0;

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "cart-item-meta";
    empty.textContent = "Your bag is empty.";
    cartItemsList.appendChild(empty);
  } else {
    cart.forEach((item) => {
      totalQty += item.qty;
      subtotal += item.price * item.qty;

      const li = document.createElement("li");
      li.className = "cart-item";

      const info = document.createElement("div");
      const title = document.createElement("div");
      title.className = "cart-item-title";
      title.textContent = item.title;

      const meta = document.createElement("div");
      meta.className = "cart-item-meta";
      meta.textContent = `${item.variant} · ${formatMoney(item.price)} each`;
      info.append(title, meta);

      const controls = document.createElement("div");
      controls.className = "qty-controls";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn";
      decBtn.textContent = "−";
      decBtn.setAttribute("aria-label", `Decrease quantity of ${item.title}`);
      decBtn.addEventListener("click", () => {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((c) => c.key !== item.key);
        renderCart();
      });

      const qtySpan = document.createElement("span");
      qtySpan.textContent = String(item.qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn";
      incBtn.textContent = "+";
      incBtn.setAttribute("aria-label", `Increase quantity of ${item.title}`);
      incBtn.addEventListener("click", () => {
        item.qty += 1;
        renderCart();
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        cart = cart.filter((c) => c.key !== item.key);
        renderCart();
      });

      controls.append(decBtn, qtySpan, incBtn, removeBtn);
      li.append(info, controls);
      cartItemsList.appendChild(li);
    });
  }

  cartCountEl.textContent = String(totalQty);
  cartTotalEl.textContent = formatMoney(subtotal);
}

function openCart() {
  cartDrawer.hidden = false;
  cartToggleBtn.setAttribute("aria-expanded", "true");
}

function closeCart() {
  cartDrawer.hidden = true;
  cartToggleBtn.setAttribute("aria-expanded", "false");
}

function openDetailModal(craft) {
  activeDetailCraft = craft;
  activeDetailPrice = craft.price;
  activeDetailVariant = craft.category;

  detailBreadcrumbCat.textContent = craft.category;
  detailBreadcrumbTitle.textContent = craft.title;
  detailTitle.textContent = craft.title;
  detailDesc.textContent = craft.desc;
  detailQty.value = "1";
  detailBuyFeedback.textContent = "";

  updateDetailPriceUI(activeDetailPrice, craft.mrp);

  const images = craft.gallery && craft.gallery.length ? craft.gallery : [craft.image];
  detailThumbs.innerHTML = "";
  images.forEach((src, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `detail-thumb-btn${idx === 0 ? " active" : ""}`;
    btn.setAttribute("aria-label", `View image ${idx + 1} of ${craft.title}`);

    const thumbImg = document.createElement("img");
    thumbImg.src = src;
    thumbImg.alt = `${craft.title} thumbnail ${idx + 1}`;
    thumbImg.referrerPolicy = "no-referrer";

    btn.appendChild(thumbImg);
    btn.addEventListener("click", () => {
      detailImage.src = src;
      detailImage.classList.remove("zoomed");
      detailThumbs.querySelectorAll(".detail-thumb-btn").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
    });
    detailThumbs.appendChild(btn);
  });

  detailImage.src = images[0];
  detailImage.alt = craft.alt;
  detailImage.classList.remove("zoomed");

  if (craft.colors && craft.colors.length) {
    detailSwatches.hidden = false;
    detailSwatches.innerHTML = "<strong>Shade palette:</strong>";
    craft.colors.forEach((hex) => {
      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.backgroundColor = hex;
      dot.title = hex;
      detailSwatches.appendChild(dot);
    });
  } else {
    detailSwatches.hidden = true;
  }

  detailModal.hidden = false;
  syncBodyScroll();
}

function updateDetailPriceUI(price, mrp) {
  detailPrice.textContent = formatMoney(price);
  detailBoxPrice.textContent = formatMoney(price);

  if (mrp && mrp > price) {
    detailMrp.hidden = false;
    detailMrp.innerHTML = `M.R.P. <s>${formatMoney(mrp)}</s>`;
  } else {
    detailMrp.hidden = true;
  }
}

function closeDetailModal() {
  detailModal.hidden = true;
  detailImage.classList.remove("zoomed");
  syncBodyScroll();
}

function showOrderStatusBanner(message, status) {
  if (!orderStatusBanner || !orderStatusText || !message) return;
  orderStatusText.textContent = message;
  orderStatusBanner.classList.remove("is-accepted", "is-rejected");
  if (status === "Accepted") orderStatusBanner.classList.add("is-accepted");
  if (status === "Rejected") orderStatusBanner.classList.add("is-rejected");
  orderStatusBanner.hidden = false;
}

function checkLatestOwnerStatus() {
  try {
    const orders = JSON.parse(localStorage.getItem(OWNER_ORDERS_KEY) || "[]");
    const latest = Array.isArray(orders) ? orders.find((o) => o.ownerMessage) : null;
    if (latest) {
      showOrderStatusBanner(latest.ownerMessage, latest.status);
    }
  } catch {
    // ignore storage errors
  }
}

quickBuyModal.addEventListener("click", (e) => {
  if (e.target === quickBuyModal) closeQuickBuyModal();
});

quickBuyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!pendingBuyNow) return;

  const email = quickBuyEmail.value.trim();
  const phone = quickBuyPhone.value.trim();
  const address = quickBuyAddress.value.trim();
  if (!email) {
    quickBuyFeedback.textContent = "Please enter your email address.";
    quickBuyEmail.focus();
    return;
  }

  const { craft, unitPrice, variant, qty } = pendingBuyNow;
  const total = unitPrice * qty;
  const orderId = "ORD-" + Date.now().toString(36).toUpperCase();

  deliveryAddress.email = email;
  deliveryAddress.phone = phone;

  saveOrderForOwner({
    id: orderId,
    date: new Date().toLocaleString("en-IN"),
    customer: deliveryAddress.name,
    email,
    phone,
    city: deliveryAddress.city,
    address,
    payment: "Buy Now",
    items: [{ title: craft.title, variant, qty, price: unitPrice, image: craft.image }],
    total
  });

  quickBuyFeedback.textContent = `Order placed successfully (${orderId}). Refreshing...`;
  setTimeout(() => {
    window.location.reload();
  }, 900);
});

checkoutBackBtn.addEventListener("click", () => {
  closeCheckoutModal();
  openCart();
});
closeCheckoutBtn.addEventListener("click", closeCheckoutModal);

toggleAddressEditBtn.addEventListener("click", () => {
  addrName.value = deliveryAddress.name;
  addrLine.value = deliveryAddress.line;
  addrCity.value = deliveryAddress.city;
  addrPin.value = deliveryAddress.pin;
  addrPhone.value = deliveryAddress.phone;
  addressForm.hidden = !addressForm.hidden;
});

addressForm.addEventListener("submit", (e) => {
  e.preventDefault();
  deliveryAddress = {
    name: addrName.value.trim(),
    line: addrLine.value.trim(),
    city: addrCity.value.trim(),
    pin: addrPin.value.trim(),
    phone: addrPhone.value.trim(),
    email: deliveryAddress.email
  };
  renderAddressSummary();
  addressForm.hidden = true;
});

document.querySelectorAll('input[name="payment-method"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    const method = radio.value;
    paymentCardFields.hidden = method !== "Card";
    paymentUpiFields.hidden = method !== "UPI";
  });
});

placeOrderBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  finishOrderPlacement();
});

detailImage.addEventListener("click", () => {
  detailImage.classList.toggle("zoomed");
});

detailBackBtn.addEventListener("click", closeDetailModal);
detailCloseBtn.addEventListener("click", closeDetailModal);

detailAddBtn.addEventListener("click", () => {
  if (!activeDetailCraft) return;
  const qty = Number(detailQty.value) || 1;
  addToCartItem(activeDetailCraft, activeDetailPrice, activeDetailVariant, qty);
  detailBuyFeedback.textContent = `Added ${qty} × ${activeDetailCraft.title} to bag.`;
  openCart();
});

detailBuyBtn.addEventListener("click", () => {
  if (!activeDetailCraft) return;
  const craft = activeDetailCraft;
  const unitPrice = activeDetailPrice;
  const variant = activeDetailVariant;
  const qty = Number(detailQty.value) || 1;
  openQuickBuyModal(craft, unitPrice, variant, qty);
});

cartToggleBtn.addEventListener("click", () => {
  if (cartDrawer.hidden) openCart();
  else closeCart();
});
closeCartBtn.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    cartFeedback.textContent = "Add at least one craft item first.";
    return;
  }
  openCheckoutModal();
});

if (dismissOrderStatusBtn && orderStatusBanner) {
  dismissOrderStatusBtn.addEventListener("click", () => {
    orderStatusBanner.hidden = true;
  });
}

if ("BroadcastChannel" in window) {
  const statusChannel = new BroadcastChannel(OWNER_CHANNEL_NAME);
  statusChannel.onmessage = (event) => {
    const data = event.data || {};
    if (data.type === "order_status_message" && data.message) {
      showOrderStatusBanner(data.message, data.status);
    }
  };
}

window.addEventListener("storage", (e) => {
  if (e.key === OWNER_ORDERS_KEY) {
    checkLatestOwnerStatus();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!quickBuyModal.hidden) closeQuickBuyModal();
    else if (!checkoutModal.hidden) closeCheckoutModal();
    else if (!detailModal.hidden) closeDetailModal();
    else if (!cartDrawer.hidden) closeCart();
  }
});

renderProducts();
renderCart();
checkLatestOwnerStatus();
