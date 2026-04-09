// =======================
// 🛒 ADD TO CART
// =======================
function addToCart(product, price) {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    let cartKey = "cart_" + user;
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let existing = cart.find(item => item.name === product);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name: product, price: price, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    updateCartCount();
    showToast(product + " added to cart 🛒");
}


// =======================
// 🛒 CART COUNT BADGE
// =======================
function updateCartCount() {
    let user = localStorage.getItem("loggedInUser");
    if (!user) return;

    let cart = JSON.parse(localStorage.getItem("cart_" + user)) || [];

    let count = 0;
    cart.forEach(item => count += item.quantity);

    let badge = document.getElementById("cart-count");
    if (badge) badge.innerText = count;
}


// =======================
// ✨ TOAST MESSAGE
// =======================
function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => toast.remove(), 2000);
}


// =======================
// 🔍 SEARCH
// =======================
function searchProducts() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.getElementsByClassName("card");

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        cards[i].style.display = name.includes(input) ? "flex" : "none";
    }
}


// =======================
// 👤 REGISTER
// =======================
function register() {
    let email = document.getElementById("regEmail").value.trim();
    let password = document.getElementById("regPassword").value.trim();

    if (!email || !password) {
        alert("Please fill all fields!");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ email, password }));

    alert("Registered Successfully!");
    window.location.href = "login.html";
}


// =======================
// 🔐 LOGIN
// =======================
function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let stored = JSON.parse(localStorage.getItem("user"));

    if (stored && email === stored.email && password === stored.password) {
        localStorage.setItem("loggedInUser", email);
        alert("Login Successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid Credentials!");
    }
}


// =======================
// 👤 USER DROPDOWN UI
// =======================
function checkUser() {
    let user = localStorage.getItem("loggedInUser");

    let userName = document.getElementById("user-name");
    let loginBtn = document.getElementById("loginBtn");

    if (user) {
        if (userName) userName.innerText = user;
        if (loginBtn) loginBtn.style.display = "none";
    } else {
        if (userName) userName.innerText = "Guest";
        if (loginBtn) loginBtn.style.display = "inline-block";
    }
}

function toggleUserMenu() {
    let menu = document.getElementById("user-menu");
    if (!menu) return;

    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function logout() {
    localStorage.removeItem("loggedInUser");
    location.reload();
}

// Close dropdown when clicking outside
window.onclick = function(e) {
    if (!e.target.closest(".user-box")) {
        let menu = document.getElementById("user-menu");
        if (menu) menu.style.display = "none";
    }
};


// =======================
// 🖼️ BANNER
// =======================
let images = ["images/Banner1.PNG","images/Banner2.PNG","images/Banner3.PNG"];
let index = 0;

function slideBanner() {
    let slider = document.getElementById("slider");
    if (!slider) return;

    index = (index + 1) % images.length;
    slider.src = images[index];
}


// =======================
// 🛒 CART PAGE
// =======================
function loadCartPage() {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    let cartKey = "cart_" + user;
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let total = 0;
    let output = "";

    if (cart.length === 0) {
        output = "<p>Cart is empty</p>";
    } else {
        cart.forEach((item, i) => {
            if (!item.quantity) item.quantity = 1;

            output += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price} × ${item.quantity}</span>
                <div>
                    <button onclick="increase(${i})">➕</button>
                    <button onclick="decrease(${i})">➖</button>
                </div>
            </div>
            `;

            total += item.price * item.quantity;
        });
    }

    document.getElementById("cart-items").innerHTML = output;
    document.getElementById("total").innerText = "Total: ₹" + total;
}

function increase(i) {
    let user = localStorage.getItem("loggedInUser");
    let key = "cart_" + user;
    let cart = JSON.parse(localStorage.getItem(key)) || [];

    cart[i].quantity++;
    localStorage.setItem(key, JSON.stringify(cart));
    loadCartPage();
}

function decrease(i) {
    let user = localStorage.getItem("loggedInUser");
    let key = "cart_" + user;
    let cart = JSON.parse(localStorage.getItem(key)) || [];

    if (cart[i].quantity > 1) cart[i].quantity--;
    else cart.splice(i, 1);

    localStorage.setItem(key, JSON.stringify(cart));
    loadCartPage();
}

function clearCart() {
    let user = localStorage.getItem("loggedInUser");
    localStorage.removeItem("cart_" + user);
    loadCartPage();
}


// =======================
// ✅ CHECKOUT
// =======================
function checkout() {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart_" + user)) || [];

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    window.location.href = "address.html";
}


// =======================
// 📍 ADDRESS
// =======================
function placeOrder() {
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let pincode = document.getElementById("pincode").value.trim();
    let city = document.getElementById("city").value.trim();
    let address = document.getElementById("address").value.trim();

    if (!name || !phone || !pincode || !city || !address) {
        alert("Please fill all fields!");
        return;
    }

    let user = localStorage.getItem("loggedInUser");

    localStorage.setItem("address_" + user, JSON.stringify({
        name, phone, pincode, city, address
    }));

    window.location.href = "payment.html";
}


// =======================
// 💳 PAYMENT
// =======================
function confirmOrder() {
    let payment = document.querySelector('input[name="payment"]:checked');

    if (!payment) {
        alert("Select payment method!");
        return;
    }

    let user = localStorage.getItem("loggedInUser");
    let cart = JSON.parse(localStorage.getItem("cart_" + user)) || [];
    let address = JSON.parse(localStorage.getItem("address_" + user));

    if (cart.length === 0) {
        alert("Cart empty!");
        return;
    }

    let order = {
        date: new Date().toLocaleString(),
        cart,
        address,
        payment: payment.value
    };

    let orders = JSON.parse(localStorage.getItem("orders_" + user)) || [];
    orders.push(order);

    localStorage.setItem("orders_" + user, JSON.stringify(orders));
    localStorage.removeItem("cart_" + user);

    alert("Order placed successfully 🎉");
    window.location.href = "success.html";
}


// =======================
// 📦 ORDER HISTORY
// =======================
function loadOrders() {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders_" + user)) || [];
    let container = document.getElementById("orders-container");

    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>No orders yet</p>";
        return;
    }

    let output = "";

    orders.reverse().forEach(order => {
        let itemsHTML = "";
        let total = 0;

        order.cart.forEach(item => {
            total += item.price * item.quantity;
            itemsHTML += `<p>${item.name} - ₹${item.price} × ${item.quantity}</p>`;
        });

        output += `
        <div class="order-card">

            <div class="order-top">
                <span>${order.date}</span>
                <span class="status">Delivered</span>
            </div>

            <div class="section">
                <strong>${order.address.name}</strong> (${order.address.phone})
            </div>

            <div class="section address">
                ${order.address.address}, ${order.address.city} - ${order.address.pincode}
            </div>

            <div class="section">
                Payment:
                <span class="payment ${order.payment === 'cod' ? 'cod' : 'online'}">
                    ${order.payment.toUpperCase()}
                </span>
            </div>

            <div class="items">
                ${itemsHTML}
            </div>

            <div class="total">
                Total: ₹${total}
            </div>

        </div>
        `;
    });

    container.innerHTML = output;
}


// =======================
// 🚀 AUTO RUN
// =======================
window.onload = function () {
    checkUser();
    updateCartCount();

    if (document.getElementById("slider")) {
        setInterval(slideBanner, 3000);
    }

    if (document.getElementById("cart-items")) {
        loadCartPage();
    }

    if (document.getElementById("orders-container")) {
        loadOrders();
    }
};