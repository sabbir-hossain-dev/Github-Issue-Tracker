// Select elements
const loginForm = document.getElementById("loginForm")
const usernameInput = document.getElementById("username")
const passwordInput = document.getElementById("password")
const errorMessage = document.getElementById("errorMessage")
const togglePassword = document.getElementById("togglePassword")

//login credentials
const validUser = "admin"
const validPassword = "admin123"

// Login form submit
loginForm.addEventListener("submit", function(event) {

    event.preventDefault()

    const username = usernameInput.value.trim()
    const password = passwordInput.value.trim()

// Check empty fields
    if(username === "" || password === "") {
        errorMessage.textContent = "Please enter user id and password"
        return
    }

// Check credentials
    if(username === validUser && password === validPassword) {

// redirect to dashboard
        window.location.href = "dashboard.html"

    } else {

        errorMessage.textContent = "Invalid user id or password"

    }

})


// Show / hide password

togglePassword.addEventListener("click", function() {

    if(passwordInput.type === "password") {
        passwordInput.type = "text"
    } else {
        passwordInput.type = "password"
    }

})