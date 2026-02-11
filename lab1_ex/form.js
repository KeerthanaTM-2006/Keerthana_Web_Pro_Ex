// Registration
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("rname").value;
    let email = document.getElementById("remail").value;
    let password = document.getElementById("rpassword").value;

    if (name === "" || email === "" || password === "") {
        document.getElementById("rmsg").innerText = "All fields required!";
        document.getElementById("rmsg").style.color = "red";
    } else {
        document.getElementById("rmsg").innerText = "Registration Successful!";
        document.getElementById("rmsg").style.color = "green";
    }
});

// Login
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("lemail").value;
    let password = document.getElementById("lpassword").value;

    if (email === "" || password === "") {
        document.getElementById("lmsg").innerText = "Enter Email & Password!";
        document.getElementById("lmsg").style.color = "red";
    } else {
        document.getElementById("lmsg").innerText = "Login Successful!";
        document.getElementById("lmsg").style.color = "green";
    }
});
