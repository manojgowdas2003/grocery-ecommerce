const API_BASE = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    loadCheckout();

    // Continue to Payment
    document.getElementById("paymentBtn").addEventListener("click", () => {
        window.location.href = "payment.html";
    });

    // Edit Address
    document.getElementById("editBtn").addEventListener("click", () => {
        window.location.href = "address.html";
    });

});

function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token")
    };
}

async function loadCheckout() {

    const email = localStorage.getItem("loggedInUser");

    if (!email) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    await loadAddress(email);
    await loadCart(email);
}

async function loadAddress(email) {

    try {

        const response = await fetch(`${API_BASE}/api/address/${email}`, {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) {

            document.getElementById("addressContainer").innerHTML =
                "<h3>No Address Found</h3>";

            return;
        }

        const address = await response.json();

        document.getElementById("addressContainer").innerHTML = `
            <h3>${address.fullName}</h3>
            <p>${address.houseNo}, ${address.area}</p>
            <p>${address.city}, ${address.state}</p>
            <p>${address.pincode}</p>
            <p>📞 ${address.mobileNumber}</p>
        `;

    } catch (error) {

        console.error(error);

        document.getElementById("addressContainer").innerHTML =
            "<h3>Unable to load address</h3>";
    }
}

async function loadCart(email) {

    try {

        const response = await fetch(`${API_BASE}/api/cart/${email}`, {
            method: "GET",
            headers: getAuthHeaders()
        });

        if (!response.ok) {

            document.getElementById("orderItems").innerHTML =
                "<h3>Unable to load cart</h3>";

            return;
        }

        const cart = await response.json();

        let html = "";
        let totalItems = 0;
        let totalPrice = 0;

        cart.forEach(item => {

            totalItems += item.quantity;
            totalPrice += item.quantity * item.price;

            html += `
                <div class="cart-row" style="display:flex;justify-content:space-between;align-items:center;margin:15px 0;padding-bottom:10px;border-bottom:1px solid #eee;">
                    <div>
                        <strong>${item.productName}</strong><br>
                        Qty : ${item.quantity}
                    </div>

                    <div>
                        ₹${(item.price * item.quantity).toFixed(2)}
                    </div>
                </div>
            `;
        });

        if (cart.length === 0) {

            html = "<h3>Your Cart is Empty</h3>";
        }

        document.getElementById("orderItems").innerHTML = html;
        document.getElementById("totalItems").innerText = totalItems;
        document.getElementById("totalPrice").innerText = "₹" + totalPrice.toFixed(2);

    } catch (error) {

        console.error(error);

        document.getElementById("orderItems").innerHTML =
            "<h3>Error Loading Cart</h3>";
    }
}