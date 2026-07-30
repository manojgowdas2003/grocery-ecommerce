// =====================================
// LOAD DASHBOARD
// =====================================

function loadDashboard() {

    let products =
        document.getElementById("total-products");

    let orders =
        document.getElementById("total-orders");

    let users =
        document.getElementById("total-users");

    let revenue =
        document.getElementById("total-revenue");

    fetch(
        "http://localhost:8080/api/dashboard",
        {
            headers: getAuthHeaders()
        }
    )

    .then(response => response.json())

    .then(data => {

        if(products)
            products.innerText = data.products;

        if(orders)
            orders.innerText = data.orders;

        if(users)
            users.innerText = data.users;

        if(revenue)
            revenue.innerText = "₹" + data.revenue;

    })

    .catch(error => {

        console.log(error);

    });

}

// =====================================
// RECENT ORDERS
// =====================================

function loadRecentOrders(){

    let container =
        document.getElementById("recent-orders");

    if(!container) return;

    fetch(
        "http://localhost:8080/api/orders/recent",
        {
            headers:getAuthHeaders()
        }
    )

    .then(response=>response.json())

    .then(orders=>{

        let html="";

        orders.forEach(order=>{

            html += `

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

        container.innerHTML = html;

    })

    .catch(error=>{

        console.log(error);

    });

}

// =====================================
// LOW STOCK PRODUCTS
// =====================================

function loadLowStockProducts(){

    let container =
        document.getElementById("low-stock");

    if(!container) return;

    fetch(
        "http://localhost:8080/api/dashboard/low-stock",
        {
            headers:getAuthHeaders()
        }
    )

    .then(response=>response.json())

    .then(products=>{

        let html="";

        if(products.length===0){

            html=`

            <tr>

                <td colspan="3">

                    No Low Stock Products

                </td>

            </tr>

            `;

        }

        else{

            products.forEach(product=>{

                html+=`

                <tr>

                    <td>

                        ${product.name}

                    </td>

                    <td>

                        ₹${product.price}

                    </td>

                    <td>

                        ${product.quantity}

                    </td>

                </tr>

                `;

            });

        }

        container.innerHTML=html;

    })

    .catch(error=>{

        console.log(error);

    });

}