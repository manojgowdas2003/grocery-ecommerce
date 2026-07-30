// =====================================
// LOAD PRODUCTS
// =====================================

function loadProducts() {

    let productsContainer =
        document.getElementById("products-container");

    if (!productsContainer) return;

    fetch("http://localhost:8080/api/products")

    .then(response => response.json())

    .then(products => {

        productsContainer.innerHTML = "";

        products.forEach(product => {

            productsContainer.innerHTML += `

            <div class="product-card">

                <!-- Discount -->

                <div class="discount-badge">

                    20% OFF

                </div>

                <!-- Wishlist -->

                <div class="wishlist-btn">

                    <i class="fa-regular fa-heart"></i>

                </div>

                <!-- Product Image -->

                <div class="product-image">

                    <img
                        src="${product.imageUrl}"
                        alt="${product.name}">

                </div>

                <!-- Rating -->

                <div class="rating">

                    ⭐⭐⭐⭐⭐

                    <span>(4.8)</span>

                </div>

                <!-- Product Name -->

                <h3 class="product-name">

                    ${product.name}

                </h3>

                <!-- Brand -->

                <p class="brand">

                    FreshBasket Premium

                </p>

                <!-- Price -->

                <div class="price-box">

                    <span class="price">

                        ₹${product.price}

                    </span>

                    <span class="old-price">

                        ₹${Math.round(product.price * 1.25)}

                    </span>

                </div>

                <!-- Stock -->

                <div class="stock">

                    ${
                        product.quantity > 10

                        ?

                        `<span class="stock-green">

                            ● In Stock

                        </span>`

                        :

                        product.quantity > 0

                        ?

                        `<span class="stock-orange">

                            ● Only ${product.quantity} Left

                        </span>`

                        :

                        `<span class="stock-red">

                            ● Out Of Stock

                        </span>`
                    }

                </div>

                <!-- Quantity -->

                <div class="qty-box">

                    <button
                        onclick="decreaseQty(${product.id})">

                        -

                    </button>

                    <span id="qty-${product.id}">

                        1

                    </span>

                    <button
                        onclick="increaseQty(${product.id})">

                        +

                    </button>

                </div>

                <!-- Add To Cart -->

                <button

                    class="cart-btn"

onclick="addToCartWithQty(

    '${product.name}',

    ${product.price},

    '${product.imageUrl}',

    ${product.id},

    ${product.quantity}

)">

                    <i class="fa-solid fa-cart-shopping"></i>

                    Add To Cart

                </button>

            </div>

            `;

        });

    })

    .catch(error => {

        console.log(error);

    });

}

// =====================================
// SEARCH PRODUCTS
// =====================================

function searchProducts() {

    let value =
        document.getElementById("search").value.toLowerCase();

    let cards =
        document.querySelectorAll(".product-card");

    cards.forEach(card => {

        let text =
            card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

// =====================================
// FILTER CATEGORY
// =====================================

function filterCategory(category) {

    fetch("http://localhost:8080/api/products")

    .then(response => response.json())

    .then(products => {

        let container =
            document.getElementById("products-container");

        container.innerHTML = "";

        products.forEach(product => {

            if (

                category === "all"

                ||

                product.category.toLowerCase() === category

            ) {

                container.innerHTML += `

                <div class="product-card">

                    <div class="discount-badge">

                        20% OFF

                    </div>

                    <div class="wishlist-btn">

                        <i class="fa-regular fa-heart"></i>

                    </div>

                    <div class="product-image">

                        <img
                            src="${product.imageUrl}"
                            alt="${product.name}">

                    </div>

                    <div class="rating">

                        ⭐⭐⭐⭐⭐

                        <span>(4.8)</span>

                    </div>

                    <h3 class="product-name">

                        ${product.name}

                    </h3>

                    <p class="brand">

                        FreshBasket Premium

                    </p>

                    <div class="price-box">

                        <span class="price">

                            ₹${product.price}

                        </span>

                        <span class="old-price">

                            ₹${Math.round(product.price * 1.25)}

                        </span>

                    </div>

                    <div class="stock">

                        ${
                            product.quantity > 10

                            ?

                            `<span class="stock-green">

                                ● In Stock

                            </span>`

                            :

                            product.quantity > 0

                            ?

                            `<span class="stock-orange">

                                ● Only ${product.quantity} Left

                            </span>`

                            :

                            `<span class="stock-red">

                                ● Out Of Stock

                            </span>`
                        }

                    </div>

                    <div class="qty-box">

                        <button
                            onclick="decreaseQty(${product.id})">

                            -

                        </button>

                        <span id="qty-${product.id}">

                            1

                        </span>

                        <button
                            onclick="increaseQty(${product.id})">

                            +

                        </button>

                    </div>

                    <button

                        class="cart-btn"

                        onclick="addToCartWithQty(

                            '${product.name}',

                            ${product.price},

                            ${product.id},

                            ${product.quantity}

                        )">

                        <i class="fa-solid fa-cart-shopping"></i>

                        Add To Cart

                    </button>

                </div>

                `;

            }

        });

    });

}

// =====================================
// QUANTITY +
// =====================================

function increaseQty(id) {

    let qty =
        document.getElementById("qty-" + id);

    qty.innerText =
        Number(qty.innerText) + 1;

}

// =====================================
// QUANTITY -
// =====================================

function decreaseQty(id) {

    let qty =
        document.getElementById("qty-" + id);

    let value =
        Number(qty.innerText);

    if (value > 1) {

        qty.innerText = value - 1;

    }

}

// =====================================
// ADD TO CART
// =====================================
// =====================================
// ADD TO CART
// =====================================

function addToCartWithQty(productName, price, imageUrl, productId, stock) {
    const qty = Number(
        document.getElementById("qty-" + productId).innerText
    );

    if (qty > stock) {

        Swal.fire({
            icon: "error",
            title: "Not enough stock available"
        });

        return;

    }

    fetch("http://localhost:8080/api/cart/add", {

        method: "POST",

        headers: getAuthHeaders(),

        body: JSON.stringify({

    userEmail: localStorage.getItem("loggedInUser"),

    productName: productName,

    price: price,

    quantity: qty,

    imageUrl: imageUrl

})

    })

    .then(response => response.json())

    .then(data => {

        Swal.fire({

            icon: "success",

            title: "Added to Cart",

            timer: 1500,

            showConfirmButton: false

        });

        if (typeof updateCartCount === "function") {

            updateCartCount();

        }

    })

    .catch(error => {

        console.log(error);

        Swal.fire({

            icon: "error",

            title: "Failed to add to cart"

        });

    });

}