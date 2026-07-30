// =============================
// LOAD DASHBOARD DATA
// =============================

function loadDashboard() {

    fetch("http://localhost:8080/api/dashboard", {

        headers: {

            "Authorization":
                "Bearer " + localStorage.getItem("token")

        }

    })

    .then(response => {

        if (!response.ok) {

            throw new Error("Unable to load dashboard");
        }

        return response.json();

    })

    .then(data => {

        document.getElementById("productCount").innerText =
            data.products;

        document.getElementById("orderCount").innerText =
            data.orders;

        document.getElementById("userCount").innerText =
            data.users;

        document.getElementById("revenue").innerText =
            "₹" + data.revenue;

    })

    .catch(error => {

        console.log(error);

        alert("Dashboard data could not be loaded.");

    });

}


// =============================
// LOGOUT
// =============================

function logout(){

    localStorage.removeItem("token");

    localStorage.removeItem("loggedInUser");

    window.location.href="login.html";

}




function loadLowStockProducts(){

    fetch(
        "http://localhost:8080/api/dashboard/low-stock",
        {
            headers:{
                "Authorization":
                "Bearer " + localStorage.getItem("token")
            }
        }
    )

    .then(res=>res.json())

    .then(products=>{

        let html="";

        products.forEach(product=>{

            html+=`

            <div class="low-stock-card">

                <h3>${product.name}</h3>

                <span class="${
                    product.quantity==0
                    ?"stock-red"
                    :"stock-orange"
                }">

                    Stock : ${product.quantity}

                </span>

            </div>

            `;

        });

        document.getElementById(
            "lowStockProducts"
        ).innerHTML=html;

    });

}


function loadRecentOrders(){

    fetch(
        "http://localhost:8080/api/orders/recent",
        {
            headers:{
                "Authorization":
                "Bearer "+localStorage.getItem("token")
            }
        }
    )

    .then(res=>res.json())

    .then(data=>{

        let html="";

        data.forEach(order=>{

            html+=`

            <tr>

                <td>${order.id}</td>

                <td>${order.customerName}</td>

                <td>${order.productName}</td>

                <td>${order.quantity}</td>

                <td>₹${order.totalPrice}</td>

                <td>${order.status}</td>

            </tr>

            `;

        });

        document.getElementById("recentOrders").innerHTML=html;

    });

}
loadDashboard();

loadRecentOrders();

loadDashboard();
loadLowStockProducts();