const form = document.getElementById('loginForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username');
    const pass = document.getElementById('password');
    const successMsg = document.getElementById('success-msg');
    const totalFailureMsg = document.getElementById('total-failure');
    const usernameErr = document.getElementById('username-err');
    const passErr = document.getElementById('pass-err');

    usernameErr.innerText = "";
    passErr.innerText = "";
    totalFailureMsg.style.display = "none";
    successMsg.style.display = "none";

    const userValue = username.value.trim();
    const passValue = pass.value.trim();

    if (userValue === '' && passValue === '') {
        totalFailureMsg.style.display = "block";
        form.style.display = "none";
    } 
    else if (userValue === '') {
        usernameErr.innerText = "Username is required";
    } 
    else if (passValue === '') {
        passErr.innerText = "Password is required";
    } 
    else {
        successMsg.style.display = "block";
        form.style.display = "none";
    }
});