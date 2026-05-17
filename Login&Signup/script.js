const formTitle = document.getElementById("formTitle");
const toggleText = document.getElementById("toggleText");
const form = document.getElementById("myForm");
let isLogin = true;
toggleText.addEventListener("click", function(e) {

    if(e.target.id === "toggleBtn") {

        isLogin = !isLogin;

        if(isLogin) {

            formTitle.innerText = "Login";
            toggleText.innerHTML =
            `Don't have an account?
            <span id="toggleBtn">Signup</span>`;

        } else {

            formTitle.innerText = "Signup";
            toggleText.innerHTML =
            `Already have an account?
            <span id="toggleBtn">Login</span>`;
        }
    }
});

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let userError = document.getElementById("userError");
    let emailError = document.getElementById("emailError");
    let passError = document.getElementById("passError");
    userError.innerText = "";
    emailError.innerText = "";
    passError.innerText = "";

    let valid = true;
    if(username === "") {
        userError.innerText = "Username is required";
        valid = false;
    }

    if(email === "") {
        emailError.innerText = "Email is required";
        valid = false;
    }

    if(password.length < 6) {
        passError.innerText = "Password must be at least 6 characters";
        valid = false;
    }

    if(valid) {

        if(isLogin) {
            alert("Login Successful!");
        } else {
            alert("Signup Successful!");
        }
        form.reset();
    }
});