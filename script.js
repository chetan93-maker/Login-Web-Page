function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Dummy login credentials
    const correctUsername = "admin";
    const correctPassword = "12345";

    if (username === "" || password === "") {
        message.innerHTML = "<p class='error'>All fields are required</p>";
    } 
    else if (username === correctUsername && password === correctPassword) {
        message.innerHTML = "<p class='success'>Login Successful!</p>";
    } 
    else {
        message.innerHTML = "<p class='error'>Invalid Username or Password</p>";
    }
}
