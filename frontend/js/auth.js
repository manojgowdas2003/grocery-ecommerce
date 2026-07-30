// ==============================
// AUTH HEADERS
// ==============================

function getAuthHeaders() {

    return {

        "Content-Type": "application/json",

        "Authorization":
            "Bearer " + localStorage.getItem("token")
    };
}

// ==============================
// REGISTER
// ==============================

function register() {

    let name =
        document.getElementById("name").value.trim();

    let email =
        document.getElementById("regEmail").value.trim();

    let password =
        document.getElementById("regPassword").value.trim();

    if (name === "" || email === "" || password === "") {

        Swal.fire({

            icon: "warning",

            title: "All fields are required"

        });

        return;
    }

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

    })

    .catch(error => {

        console.log(error);

        Swal.fire({

            icon: "error",

            title: "Registration Failed"

        });

    });

}

// ==============================
// LOGIN
// ==============================

function login() {

    let email =
        document.getElementById("email").value.trim();

    let password =
        document.getElementById("password").value.trim();

    if (email === "" || password === "") {

        Swal.fire({

            icon: "warning",

            title: "Enter Email & Password"

        });

        return;
    }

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

        if (response.ok && data.length > 20) {

            localStorage.setItem("token", data);

            localStorage.setItem(
                "loggedInUser",
                email
            );

            Swal.fire({

                icon: "success",

                title: "Login Successful",

                text: "Welcome Back!",

                timer: 1500,

                showConfirmButton: false

            }).then(() => {

                window.location.href = "index.html";

            });

        }

        else {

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

// ==============================
// CHECK USER
// ==============================

function checkUser() {

    let user =
        localStorage.getItem("loggedInUser");

    let userName =
        document.getElementById("user-name");

    let loginBtn =
        document.getElementById("loginBtn");

    if (user) {

        if (userName)
            userName.innerText = user;

        if (loginBtn)
            loginBtn.style.display = "none";

    }

    else {

        if (userName)
            userName.innerText = "Guest";

        if (loginBtn)
            loginBtn.style.display = "inline-block";

    }

}

// ==============================
// USER MENU
// ==============================

function toggleUserMenu() {

    let menu =
        document.getElementById("user-menu");

    if (!menu) return;

    menu.style.display =

        menu.style.display === "block"

        ? "none"

        : "block";

}

// ==============================
// LOGOUT
// ==============================

function logout() {

    Swal.fire({

        title: "Logout?",

        text: "Are you sure?",

        icon: "question",

        showCancelButton: true,

        confirmButtonColor: "#84c225",

        cancelButtonColor: "#d33",

        confirmButtonText: "Logout"

    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.removeItem("token");

            localStorage.removeItem("loggedInUser");

            window.location.href = "login.html";

        }

    });

}

// ==============================
// CLOSE USER MENU
// ==============================

window.onclick = function(e) {

    if (!e.target.closest(".user-box")) {

        let menu =
            document.getElementById("user-menu");

        if (menu)
            menu.style.display = "none";

    }

};