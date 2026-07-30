// ===================================
// SAVE ADDRESS
// ===================================

function placeOrder() {

    let name =
        document.getElementById("name").value.trim();

    let phone =
        document.getElementById("phone").value.trim();

    let pincode =
        document.getElementById("pincode").value.trim();

    let city =
        document.getElementById("city").value.trim();

    let address =
        document.getElementById("address").value.trim();

    if (
        !name ||
        !phone ||
        !pincode ||
        !city ||
        !address
    ) {

        Swal.fire({

            icon: "warning",

            title: "Fill all fields"

        });

        return;
    }

    let user =
        localStorage.getItem("loggedInUser");

    localStorage.setItem(

        "address_" + user,

        JSON.stringify({

            name,

            phone,

            pincode,

            city,

            address

        })

    );

    window.location.href = "payment.html";
}

// ===================================
// CONFIRM ORDER
// ===================================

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

            Swal.fire({

                icon: "warning",

                title: "Cart is Empty"

            });

            return;
        }

        let promises = [];

        cart.forEach(item => {

            promises.push(

                fetch(

                    "http://localhost:8080/api/orders/place",

                    {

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
                                Number(item.quantity)

                        })

                    }

                )

            );

        });

        Promise.all(promises)

        .then(() => {

            return fetch(

                "http://localhost:8080/api/cart/clear/" +

                localStorage.getItem("loggedInUser"),

                {

                    method: "DELETE",

                    headers: getAuthHeaders()

                }

            );

        })

        .then(() => {

            Swal.fire({

                icon: "success",

                title: "Order Placed Successfully",

                timer: 1800,

                showConfirmButton: false

            }).then(() => {

                window.location.href =
                    "orders.html";

            });

        })

        .catch(error => {

            console.log(error);

            Swal.fire({

                icon: "error",

                title: "Order Failed"

            });

        });

    });

}

// ===================================
// LOAD ORDERS
// ===================================

function loadOrders() {

    fetch(

        "http://localhost:8080/api/orders/" +
        localStorage.getItem("loggedInUser"),

        {
            headers: getAuthHeaders()
        }

    )

    .then(response => response.json())

    .then(orders => {

        let container = document.getElementById("orders-container");

        if (!container) return;

        if (orders.length === 0) {

            container.innerHTML = `

                <h2 style="text-align:center;">
                    No Orders Yet 📦
                </h2>

            `;

            return;
        }

        let output = "";

        orders.reverse().forEach(order => {

            let tracking = "";

            if(order.status === "Pending"){

                tracking = `

                <div class="tracking">

                    <div class="done">✔ Order Placed</div>

                    <div>📦 Packed</div>

                    <div>🚚 Shipped</div>

                    <div>🚛 Out For Delivery</div>

                    <div>✅ Delivered</div>

                </div>

                `;

            }

            else if(order.status === "Shipped"){

                tracking = `

                <div class="tracking">

                    <div class="done">✔ Order Placed</div>

                    <div class="done">✔ Packed</div>

                    <div class="done">🚚 Shipped</div>

                    <div>🚛 Out For Delivery</div>

                    <div>✅ Delivered</div>

                </div>

                `;

            }

            else if(order.status === "Out for Delivery"){

                tracking = `

                <div class="tracking">

                    <div class="done">✔ Order Placed</div>

                    <div class="done">✔ Packed</div>

                    <div class="done">🚚 Shipped</div>

                    <div class="done">🚛 Out For Delivery</div>

                    <div>✅ Delivered</div>

                </div>

                `;

            }

            else{

                tracking = `

                <div class="tracking">

                    <div class="done">✔ Order Placed</div>

                    <div class="done">✔ Packed</div>

                    <div class="done">🚚 Shipped</div>

                    <div class="done">🚛 Out For Delivery</div>

                    <div class="done">✅ Delivered</div>

                </div>

                `;

            }

            output += `

            <div class="order-card">

                <div class="order-top">

                    <span>

                        <strong>Order #${order.id}</strong>

                    </span>

                    <span class="status">

                        ${
                            order.status === "Delivered"
                            ? "✅ Delivered"

                            : order.status === "Out for Delivery"
                            ? "🚛 Out For Delivery"

                            : order.status === "Shipped"
                            ? "🚚 Shipped"

                            : "🟠 Pending"
                        }

                    </span>

                </div>

                <h3>${order.productName}</h3>

                <p>

                    <strong>📦 Quantity :</strong>

                    ${order.quantity}

                </p>

                <p>

                    <strong>💰 Total :</strong>

                    ₹${order.totalPrice}

                </p>

                <p>

                    <strong>📅 Ordered On :</strong>

                    ${order.orderDate}

                </p>

                <p>

                    <strong>🚚 Estimated Delivery :</strong>

                    ${order.estimatedDelivery}

                </p>

                ${tracking}

            </div>

            `;

        });

        container.innerHTML = output;

    })

    .catch(error => {

        console.log(error);

    });

}