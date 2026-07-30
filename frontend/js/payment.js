const API_BASE = "http://localhost:8080";

document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);

function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token")
    };
}

async function placeOrder() {

    const email = localStorage.getItem("loggedInUser");

    if (!email) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {

        // Selected Payment Method
        const paymentMethod = document.querySelector(
            'input[name="payment"]:checked'
        ).value;

        // ==========================
        // Load Address
        // ==========================
        const addressResponse = await fetch(
            `${API_BASE}/api/address/${email}`,
            {
                method: "GET",
                headers: getAuthHeaders()
            }
        );

        if (!addressResponse.ok) {
            alert("Please add your delivery address.");
            window.location.href = "address.html";
            return;
        }

        const address = await addressResponse.json();

        const fullAddress =
            address.houseNo + ", " +
            address.area + ", " +
            address.city + ", " +
            address.state + " - " +
            address.pincode;

        // ==========================
        // Load Cart
        // ==========================
        const cartResponse = await fetch(
            `${API_BASE}/api/cart/${email}`,
            {
                method: "GET",
                headers: getAuthHeaders()
            }
        );

        if (!cartResponse.ok) {
            alert("Unable to load cart.");
            return;
        }

        const cart = await cartResponse.json();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        // ==========================
        // Place Orders
        // ==========================
        for (const item of cart) {

            const order = {

                customerName: address.fullName,

                userEmail: email,

                productName: item.productName,

                quantity: item.quantity,

                totalPrice: item.price * item.quantity,

                paymentMethod: paymentMethod,

                address: fullAddress
            };

            const response = await fetch(
                `${API_BASE}/api/orders/place`,
                {
                    method: "POST",
                    headers: getAuthHeaders(),
                    body: JSON.stringify(order)
                }
            );

            if (!response.ok) {

                const error = await response.text();

                alert(error);

                return;
            }
        }

        // ==========================
        // Clear Cart
        // ==========================
        await fetch(
            `${API_BASE}/api/cart/clear/${email}`,
            {
                method: "DELETE",
                headers: getAuthHeaders()
            }
        );

        alert("🎉 Order Placed Successfully!");

        window.location.href = "order-success.html";

    } catch (error) {

        console.error(error);

        alert("Unable to place order.");
    }
}