

function getAuthHeaders() {

    return {

        "Content-Type": "application/json",

        "Authorization":
            "Bearer " + localStorage.getItem("token")
    };
}




// =======================
// 🛒 ADD TO CART
// =======================

function addToCart(name, price, quantity = 1) {

    fetch("http://localhost:8080/api/cart/add", {

        method: "POST",

        headers: getAuthHeaders(),

      body: JSON.stringify({

    userEmail: localStorage.getItem("loggedInUser"),

    productName: name,

    price: price,

    quantity: quantity
})

    })

    .then(response => response.json())

    .then(data => {

        alert("Product added to cart!");

        console.log(data);

    })

    .catch(error => {

        console.log(error);

    });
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

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("regEmail").value.trim();

    let password = document.getElementById("regPassword").value.trim();

    fetch("http://localhost:8080/api/users/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })

    })

    .then(response => response.json())

    .then(data => {

       Swal.fire({

    icon: "success",

    title: "Account Created",

    text: "Registration Successful",

    timer: 1800,

    showConfirmButton: false

}).then(() => {

    window.location.href = "login.html";

});

        window.location.href = "login.html";

    })

    .catch(error => {

        console.log(error);

    });
}


// =======================
// 🔐 LOGIN
// =======================
function login() {

    let email =
        document.getElementById("email").value.trim();

    let password =
        document.getElementById("password").value.trim();

    fetch("http://localhost:8080/api/users/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email: email,
            password: password
        })

    })

    .then(async response => {

        let data = await response.text();

        console.log("LOGIN RESPONSE:", data);

        if (response.ok && data.length > 20) {

            localStorage.setItem("token", data);

            localStorage.setItem(
                "loggedInUser",
                email
            );

            Swal.fire({

    icon: "success",

    title: "Login Successful",

    text: "Welcome back!",

    timer: 1800,

    showConfirmButton: false

}).then(() => {

    window.location.href = "index.html";

});

            window.location.href = "index.html";

        } else {

            Swal.fire({

    icon: "error",

    title: "Login Failed",

    text: data

});
        }

    })

    .catch(error => {

        console.log(error);

        Swal.fire({

    icon: "error",

    title: "Server Error",

    text: "Please try again."

});
    });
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

fetch(
    "http://localhost:8080/api/cart/" +
    localStorage.getItem("loggedInUser"),
    {
        headers: getAuthHeaders()
    }
)
    .then(response => response.json())

    .then(cart => {

        let total = 0;
        let output = "";

        if (cart.length === 0) {

            output = "<p>Cart is empty</p>";

        } else {

            cart.forEach(item => {

                output += `
                    <div class="cart-item">
                        <span>
                            ${item.productName} - ₹${item.price} × ${item.quantity}
                        </span>
                    </div>
                `;

                total += item.price * item.quantity;
            });
        }

        document.getElementById("cart-items").innerHTML = output;
        document.getElementById("total").innerText = "Total: ₹" + total;

    })

    .catch(error => {

        console.log(error);

    });
}


// =======================
// ✅ CHECKOUT
// =======================
function checkout() {

fetch(
    "http://localhost:8080/api/cart/" +
    localStorage.getItem("loggedInUser"),
    {
        headers: getAuthHeaders()
    }
)    .then(response => response.json())

    .then(cart => {

        if (cart.length === 0) {

            alert("Cart is empty!");

        } else {

            window.location.href = "address.html";
        }

    })

    .catch(error => {

        console.log(error);

    });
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

    fetch(
        "http://localhost:8080/api/cart/" +
        localStorage.getItem("loggedInUser"),
        {
            headers: getAuthHeaders()
        }
    )

    .then(response => response.json())

    .then(cart => {

        if (cart.length === 0) {

            alert("Cart is empty!");
            return;
        }

        cart.forEach(item => {
            console.log(item);

            fetch("http://localhost:8080/api/orders/place", {

                method: "POST",

                headers: getAuthHeaders(),

               body: JSON.stringify({

    customerName:
        localStorage.getItem("loggedInUser"),

    userEmail:
        localStorage.getItem("loggedInUser"),

    productName:
        item.productName,

    quantity:
        Number(item.quantity),

    totalPrice:
        Number(item.price) *
        Number(item.quantity),

    
})

            })

            .then(async response => {

                // HANDLE BACKEND ERRORS
                if (!response.ok) {

                    let errorText =
                        await response.text();

                    throw new Error(errorText);
                }

                return response.json();
            })

            .then(data => {

                console.log(data);

                // CLEAR CART
                fetch(
                    "http://localhost:8080/api/cart/clear/" +
                    localStorage.getItem("loggedInUser"),
                    {
                        method: "DELETE",
                        headers: getAuthHeaders()
                    }
                );

                alert("Order placed successfully 🎉");
            })

            .catch(error => {

                alert(error.message);

                console.log(error);
            });

        });

    })

    .catch(error => {

        console.log(error);

    });
}

// =======================
// 📦 ORDER HISTORY
// =======================
function loadOrders() {

fetch(
    "http://localhost:8080/api/orders/" +
    localStorage.getItem("loggedInUser"),
    {
        headers: getAuthHeaders()
    }
)    .then(response => response.json())

    .then(orders => {

        let container = document.getElementById("orders-container");

        if (!container) return;

        if (orders.length === 0) {

            container.innerHTML =
                "<p style='text-align:center;'>No orders yet</p>";

            return;
        }

        let output = "";

        orders.reverse().forEach(order => {

            output += `

            <div class="order-card">

               <div class="order-top">
    <span>Order ID: ${order.id}</span>
    <span class="status">${order.status}</span>
</div>

                <div class="section">
                    <strong>${order.customerName}</strong>
                </div>

                <div class="items">
                    <p>
                        ${order.productName}
                        × ${order.quantity}
                    </p>
                </div>

                <div class="total">
                    Total: ₹${order.totalPrice}
                </div>

            </div>
            `;
        });

        container.innerHTML = output;

    })

    .catch(error => {

        console.log(error);

    });
}



let productsContainer =
    document.getElementById("products-container");

if (productsContainer) {

    fetch("http://localhost:8080/api/products")

    .then(response => response.json())

    .then(data => {

        console.log(data);

        productsContainer.innerHTML = "";

        data.forEach(product => {

           productsContainer.innerHTML += `

    <div class="card">

        <img src="${product.imageUrl}">

        <h3>${product.name}</h3>

        <p class="stock-badge">

            ${
                product.quantity > 5

                ? "🟢 In Stock"

                : product.quantity > 0

                ? "🟠 Low Stock"

                : "🔴 Out of Stock"
            }

        </p>

        <p class="price">₹${product.price}</p>

        <div class="qty-box">

    <button type="button"
        onclick="decreaseQty(${product.id})">
        -
    </button>

    <span id="qty-${product.id}">
        1
    </span>

    <button type="button"
        onclick="increaseQty(${product.id})">
        +
    </button>

</div>

      <button onclick="addToCartWithQty(
    '${product.name}',
    ${product.price},
    ${product.id},
    ${product.quantity}
)">

    Add to Cart

</button>

    </div>
`;
        });

    })

    .catch(error => {

        console.log(error);

    });
}



function addProduct() {

    let product = {

        name:
            document.getElementById("name").value,

        price:
            document.getElementById("price").value,

        quantity:
            document.getElementById("quantity").value,

        imageUrl:
            document.getElementById("imageUrl").value
    };

    let editId =
        localStorage.getItem("editProductId");

    // UPDATE PRODUCT
    if (editId) {

        fetch(
            "http://localhost:8080/api/products/update/" +
            editId,
            {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(product)
            }
        )

        .then(response => response.json())

        .then(data => {

            alert("Product updated!");

            localStorage.removeItem("editProductId");

            loadAdminProducts();
        });

    }

    // ADD PRODUCT
    else {

        fetch(
            "http://localhost:8080/api/products/add",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(product)
            }
        )

        .then(response => response.json())

        .then(data => {

            alert("Product added!");

            loadAdminProducts();
        });
    }
}

function loadAdminProducts() {

    let container =
        document.getElementById("admin-products");

    if (!container) return;

    fetch("http://localhost:8080/api/products")

    .then(response => response.json())

    .then(products => {

        let output = "";

        products.forEach(product => {

            output += `
                <div class="card">

    <img src="${product.imageUrl}" width="100">

    <h3>${product.name}</h3>

    <p class="price">
    ₹${product.price}
</p>

<p class="stock-badge">
    Stock: ${product.quantity}
</p>

    <button onclick="deleteProduct(${product.id})">
        Delete
    </button>

    <button onclick="editProductById(${product.id})">
    Edit
</button>

</div>
            `;
        });

        container.innerHTML = output;
    })

    .catch(error => {

        console.log(error);
    });
}

function editProductById(id) {

    fetch("http://localhost:8080/api/products")

    .then(response => response.json())

    .then(products => {

        let product =
            products.find(p => p.id === id);

        if (!product) return;

        document.getElementById("name").value =
            product.name;

        document.getElementById("price").value =
            product.price;

        document.getElementById("quantity").value =
            product.quantity;

        document.getElementById("imageUrl").value =
            product.imageUrl;

        localStorage.setItem(
            "editProductId",
            product.id
        );
    });
}

function deleteProduct(id) {

    fetch(
        "http://localhost:8080/api/products/delete/" + id,
        {
            method: "DELETE"
        }
    )

    .then(response => response.text())

    .then(data => {

        alert(data);

        loadAdminProducts();
    });
}


function editProduct(
    id,
    name,
    price,
    quantity,
    imageUrl
) {

    document.getElementById("name").value = name;

    document.getElementById("price").value = price;

    document.getElementById("quantity").value = quantity;

    document.getElementById("imageUrl").value = imageUrl;

    localStorage.setItem("editProductId", id);
}

loadAdminProducts();



//search product

function searchProducts() {

    let input =
        document.getElementById("search")
        .value
        .toLowerCase();

    let cards =
        document.querySelectorAll(".card");

    cards.forEach(card => {

        let productName =
            card.querySelector("h3")
            .innerText
            .toLowerCase();

        if (productName.includes(input)) {

            card.style.display = "block";
        }

        else {

            card.style.display = "none";
        }
    });
}



function increaseQty(id) {

    let qty =
        document.getElementById(`qty-${id}`);

    qty.innerText =
        parseInt(qty.innerText) + 1;
}

function decreaseQty(id) {

    let qty =
        document.getElementById(`qty-${id}`);

    let current =
        parseInt(qty.innerText);

    if (current > 1) {

        qty.innerText = current - 1;
    }
}

function addToCartWithQty(
    name,
    price,
    id,
    stock
) {

    // CHECK STOCK
    if (stock <= 0) {

        alert("❌ Product is Out of Stock");

        return;
    }

    let quantity =
        parseInt(
            document.getElementById("qty-" + id)
            .innerText
        );

    addToCart(name, price, quantity);
}



function loadAdminOrders() {

    fetch("http://localhost:8080/api/orders/all", {

        headers: getAuthHeaders()

    })

    .then(response => response.json())

    .then(orders => {

        let output = "";

        orders.forEach(order => {

            output += `

            <div class="card">

                <h3>${order.productName}</h3>

                <p>User: ${order.userEmail}</p>

                <p>Quantity: ${order.quantity}</p>

                <p>Total: ₹${order.totalPrice}</p>

                <p>Status: ${order.status}</p>

                <button onclick="updateOrderStatus(
                    ${order.id},
                    'Shipped'
                )">

                    Mark Shipped

                </button>

                <button onclick="updateOrderStatus(
                    ${order.id},
                    'Delivered'
                )">

                    Mark Delivered

                </button>

            </div>

            `;
        });

        document.getElementById(
            "orders-container"
        ).innerHTML = output;

    })

    .catch(error => {

        console.log(error);

    });
}



function updateOrderStatus(
    orderId,
    status
) {

    fetch(

        "http://localhost:8080/api/orders/status/" +
        orderId +
        "?status=" +
        status,

        {

            method: "PUT",

            headers: getAuthHeaders()

        }

    )

    .then(response => response.json())

    .then(data => {

        alert(
            "Order marked as " +
            status
        );

        loadAdminOrders();

    })

    .catch(error => {

        console.log(error);

    });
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