// Navigate to Login page


function goLogin() {
    window.location.href = "login.html";
}

function goRegister() {
    window.location.href = "register.html";
}

function logout() {
    window.location.href = "index.html";
}

function loginUser(event) {
    event.preventDefault();
    window.location.href = "dashboard.html";
}
