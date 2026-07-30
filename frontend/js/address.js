const API_BASE = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {
    loadAddress();

    document.getElementById("addressForm").addEventListener("submit", saveAddress);
});

function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token")
    };
}

async function loadAddress() {

    const email = localStorage.getItem("loggedInUser");

    if (!email) return;

    try {

        const response = await fetch(
            `${API_BASE}/api/address/${email}`,
            {
                method: "GET",
                headers: getAuthHeaders()
            }
        );

        if (!response.ok) return;

        const address = await response.json();

        document.getElementById("fullName").value = address.fullName || "";
        document.getElementById("mobileNumber").value = address.mobileNumber || "";
        document.getElementById("houseNo").value = address.houseNo || "";
        document.getElementById("area").value = address.area || "";
        document.getElementById("city").value = address.city || "";
        document.getElementById("state").value = address.state || "";
        document.getElementById("pincode").value = address.pincode || "";

    } catch (e) {
        console.log("No saved address found.");
    }
}

async function saveAddress(e) {

    e.preventDefault();

    const email = localStorage.getItem("loggedInUser");

    if (!email) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    const address = {

        userEmail: email,

        fullName: document.getElementById("fullName").value,

        mobileNumber: document.getElementById("mobileNumber").value,

        houseNo: document.getElementById("houseNo").value,

        area: document.getElementById("area").value,

        city: document.getElementById("city").value,

        state: document.getElementById("state").value,

        pincode: document.getElementById("pincode").value
    };

    try {

        const response = await fetch(
            `${API_BASE}/api/address/save`,
            {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(address)
            }
        );

        if (!response.ok) {
            alert("Unable to save address.");
            return;
        }

        alert("Address Saved Successfully!");

        window.location.href = "checkout.html";

    } catch (error) {

        console.error(error);

        alert("Something went wrong.");
    }
}