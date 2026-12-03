// Get HTML Elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const signupLink = document.getElementById("signupLink");


// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "👁";
    }

});


// Create Account
signupLink.addEventListener("click", function (event) {

    event.preventDefault();

    const username = prompt("Create your username:");
    const password = prompt("Create your password:");

    if (!username || !password) {
        alert("Please enter username and password!");
        return;
    }

    if (username.trim() === "" || password.trim() === "") {
        alert("Fields cannot be empty!");
        return;
    }

    const userData = {
        username: username.trim(),
        password: password
    };

    localStorage.setItem("rpsUser", JSON.stringify(userData));

    alert("Account created successfully! Now login.");

});


// Login Functionality
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    const savedUser = JSON.parse(localStorage.getItem("rpsUser"));

    if (!savedUser) {
        alert("Please create an account first!");
        return;
    }

    if (
        username === savedUser.username &&
        password === savedUser.password
    ) {

        localStorage.setItem("loggedInUser", username);

        alert("Login Successful! Welcome " + username);

        window.location.href = "game.html";

    } else {

        alert("Invalid Username or Password!");

    }

});