// =====================================
// LOAD ADMIN PRODUCTS
// =====================================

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

                <img src="${product.imageUrl}" width="120">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <p>Stock : ${product.quantity}</p>

                <button
                    onclick="editProductById(${product.id})">

                    Edit

                </button>

                <button
                    onclick="deleteProduct(${product.id})">

                    Delete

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

// =====================================
// ADD / UPDATE PRODUCT
// =====================================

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

    // UPDATE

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

        .then(() => {

            Swal.fire({

                icon: "success",

                title: "Product Updated"

            });

            localStorage.removeItem("editProductId");

            loadAdminProducts();

        });

    }

    // ADD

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

        .then(() => {

            Swal.fire({

                icon: "success",

                title: "Product Added"

            });

            loadAdminProducts();

        });

    }

}

// =====================================
// DELETE PRODUCT
// =====================================

function deleteProduct(id) {

    Swal.fire({

        title: "Delete Product?",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#84c225",

        cancelButtonColor: "#d33"

    })

    .then((result)=>{

        if(result.isConfirmed){

            fetch(

                "http://localhost:8080/api/products/delete/" +
                id,

                {

                    method: "DELETE"

                }

            )

            .then(response=>response.text())

            .then(()=>{

                loadAdminProducts();

            });

        }

    });

}

// =====================================
// LOAD PRODUCT INTO FORM
// =====================================

function editProductById(id){

    fetch("http://localhost:8080/api/products")

    .then(response=>response.json())

    .then(products=>{

        let product=
            products.find(p=>p.id===id);

        if(!product) return;

        document.getElementById("name").value=
            product.name;

        document.getElementById("price").value=
            product.price;

        document.getElementById("quantity").value=
            product.quantity;

        document.getElementById("imageUrl").value=
            product.imageUrl;

        localStorage.setItem(

            "editProductId",

            product.id

        );

    });

}

// =====================================
// LOAD ALL ORDERS (ADMIN)
// =====================================

// =====================================
// LOAD ALL ORDERS (ADMIN)
// =====================================

// =====================================
// LOAD ALL ORDERS (ADMIN)
// =====================================

// =====================================
// LOAD ALL ORDERS (ADMIN)
// =====================================

function loadAdminOrders() {

    let container = document.getElementById("orders-container");

    if (!container) return;

    fetch("http://localhost:8080/api/orders/all", {

        headers: getAuthHeaders()

    })

    .then(response => response.json())

    .then(orders => {

        let html = "";

        orders.reverse().forEach(order => {

            let badgeColor = "#ff9800";

            switch(order.status){

                case "Pending":
                    badgeColor = "#ff9800";
                    break;

                case "Payment Confirmed":
                    badgeColor = "#2196F3";
                    break;

                case "Packed":
                    badgeColor = "#9C27B0";
                    break;

                case "Shipped":
                    badgeColor = "#3F51B5";
                    break;

                case "Out For Delivery":
                    badgeColor = "#009688";
                    break;

                case "Delivered":
                    badgeColor = "#4CAF50";
                    break;

                case "Cancelled":
                    badgeColor = "#F44336";
                    break;
            }

            html += `

            <div class="admin-order-card">

                <div class="order-header">

                    <h3>Order #${order.id}</h3>

                    <span
                        class="status-badge"
                        style="background:${badgeColor};">

                        ${order.status}

                    </span>

                </div>

                <div class="order-body">

                    <p>
                        <strong>👤 Customer :</strong>
                        ${order.customerName}
                    </p>

                    <p>
                        <strong>🛒 Product :</strong>
                        ${order.productName}
                    </p>

                    <p>
                        <strong>📦 Quantity :</strong>
                        ${order.quantity}
                    </p>

                    <p>
                        <strong>💰 Total :</strong>
                        ₹${order.totalPrice}
                    </p>

                    <p>
                        <strong>📅 Ordered :</strong>
                        ${order.orderDate ?? "-"}
                    </p>

                    <p>
                        <strong>🚚 Delivery :</strong>
                        ${order.estimatedDelivery ?? "-"}
                    </p>

                </div>

                <div class="order-footer">

                    <label><strong>Update Status</strong></label>

                    <select
                        class="status-select"
                        onchange="updateOrderStatus(${order.id},this.value)">

                        <option value="Pending"
                            ${order.status=="Pending"?"selected":""}>
                            Pending
                        </option>

                        <option value="Payment Confirmed"
                            ${order.status=="Payment Confirmed"?"selected":""}>
                            Payment Confirmed
                        </option>

                        <option value="Packed"
                            ${order.status=="Packed"?"selected":""}>
                            Packed
                        </option>

                        <option value="Shipped"
                            ${order.status=="Shipped"?"selected":""}>
                            Shipped
                        </option>

                        <option value="Out For Delivery"
                            ${order.status=="Out For Delivery"?"selected":""}>
                            Out For Delivery
                        </option>

                        <option value="Delivered"
                            ${order.status=="Delivered"?"selected":""}>
                            Delivered
                        </option>

                        <option value="Cancelled"
                            ${order.status=="Cancelled"?"selected":""}>
                            Cancelled
                        </option>

                    </select>

                </div>

            </div>

            `;

        });

        container.innerHTML = html;

    })

    .catch(error=>{

        console.log(error);

    });

}



// =====================================
// UPDATE ORDER STATUS
// =====================================

function updateOrderStatus(id,newStatus){

    fetch(
        "http://localhost:8080/api/orders/all",
        {
            headers:getAuthHeaders()
        }
    )

    .then(response=>response.json())

    .then(orders=>{

        let order=orders.find(o=>o.id===id);

        let current=order.status;

        const workflow={

            "Pending":["Payment Confirmed","Cancelled"],

            "Payment Confirmed":["Packed"],

            "Packed":["Shipped"],

            "Shipped":["Out For Delivery"],

            "Out For Delivery":["Delivered"],

            "Delivered":[],

            "Cancelled":[]

        };

        if(
            current!==newStatus &&
            !workflow[current].includes(newStatus)
        ){

            Swal.fire({

                icon:"error",

                title:"Invalid Status Change",

                text:`Cannot change "${current}" to "${newStatus}".`

            });

            loadAdminOrders();

            return;

        }

        Swal.fire({

            title:"Update Order?",

            text:"Change status to '"+newStatus+"'?",

            icon:"question",

            showCancelButton:true,

            confirmButtonColor:"#84c225"

        })

        .then(result=>{

            if(!result.isConfirmed){

                loadAdminOrders();

                return;

            }

            fetch(

                "http://localhost:8080/api/orders/status/"

                +id+

                "?status="+

                encodeURIComponent(newStatus),

                {

                    method:"PUT",

                    headers:getAuthHeaders()

                }

            )

            .then(response=>response.json())

            .then(()=>{

                Swal.fire({

                    icon:"success",

                    title:"Status Updated",

                    timer:1200,

                    showConfirmButton:false

                });

                loadAdminOrders();

            });

        });

    });

}