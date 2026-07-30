// ==============================
// UPDATE CART COUNT
// ==============================

function updateCartCount() {

    let user =
        localStorage.getItem("loggedInUser");

    if (!user) return;

    fetch(
        "http://localhost:8080/api/cart/" + user,
        {
            headers: getAuthHeaders()
        }
    )

    .then(response => response.json())

    .then(cart => {

        let count = 0;

        cart.forEach(item => {

            count += item.quantity;

        });

        let badge =
            document.getElementById("cart-count");

        if (badge) {

            badge.innerText = count;

        }

    })

    .catch(error => {

        console.log(error);

    });

}

// =============================
// LOAD CART PAGE
// =============================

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

            output = `
                <h2 style="text-align:center;">
                    Your Cart is Empty 🛒
                </h2>
            `;

        }

        else {

           cart.forEach(item => {

    const itemTotal = item.price * item.quantity;

    output += `

    <div class="cart-item">

        <div class="cart-image">

            <img src="${item.imageUrl}"
                 alt="${item.productName}">

        </div>

        <div class="cart-details">

            <h3>${item.productName}</h3>

            <p class="cart-brand">
                FreshBasket Premium
            </p>

            <h2>₹${item.price}</h2>

            <div class="cart-qty">

                <button
                    onclick="decreaseQuantity(${item.id}, ${item.quantity})">

                    -

                </button>

                <span>

                    ${item.quantity}

                </span>

                <button
                    onclick="increaseQuantity(${item.id}, ${item.quantity})">

                    +

                </button>

            </div>

        </div>

        <div class="cart-right">

            <h3>

                ₹${itemTotal}

            </h3>

            <button
                class="remove-btn"
                onclick="removeCartItem(${item.id})">

                <i class="fa-solid fa-trash"></i>

                Remove

            </button>

        </div>

    </div>

    `;

    total += itemTotal;

});

        }

        let cartItems =
            document.getElementById("cart-items");

        if (cartItems) {

            cartItems.innerHTML = output;

        }

        let totalElement =
            document.getElementById("total");

        if (totalElement) {

            totalElement.innerHTML =
                "Total : ₹" + total;

        }

    })

    .catch(error => {

        console.log(error);

    });

}

// ==============================
// CHECKOUT     
// ==============================

function checkout() {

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

            Swal.fire({

                icon: "warning",

                title: "Cart is Empty"

            });

            return;

        }

        window.location.href =
            "address.html";

    })

    .catch(error => {

        console.log(error);

    });

}

// ==============================
// CLEAR CART   
// ==============================

function clearCart() {

    fetch(

        "http://localhost:8080/api/cart/clear/" +
        localStorage.getItem("loggedInUser"),

        {

            method: "DELETE",

            headers: getAuthHeaders()

        }

    )

    .then(response => response.text())

    .then(data => {

        loadCartPage();

        updateCartCount();

    })

    .catch(error => {

        console.log(error);

    });

}


// ==============================
// INCREASE QUANTITY
// ==============================

function increaseQuantity(id, currentQty) {

    fetch(
        "http://localhost:8080/api/cart/update/" +
        id + "/" + (currentQty + 1),
        {

            method: "PUT",

            headers: getAuthHeaders()

        }

    )

    .then(response => response.text())

    .then(() => {

        loadCartPage();

        updateCartCount();

    })

    .catch(error => console.log(error));

}

// ==============================
// DECREASE QUANTITY
// ==============================

function decreaseQuantity(id, currentQty) {

    if (currentQty <= 1) {

        return;

    }

    fetch(
        "http://localhost:8080/api/cart/update/" +
        id + "/" + (currentQty - 1),
        {

            method: "PUT",

            headers: getAuthHeaders()

        }

    )

    .then(response => response.text())

    .then(() => {

        loadCartPage();

        updateCartCount();

    })

    .catch(error => console.log(error));

}


// ==============================
// REMOVE CART ITEM
// ==============================

function removeCartItem(id) {

    fetch(

        "http://localhost:8080/api/cart/" + id,

        {

            method: "DELETE",

            headers: getAuthHeaders()

        }

    )

    .then(response => response.text())

    .then(() => {

        loadCartPage();

        updateCartCount();

    })

    .catch(error => console.log(error));

} 