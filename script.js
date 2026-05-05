const form = document.getElementById('loginForm');

form.addEventListener('submit' , (e) =>{
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const successMsg = document.getElementById('success-msg');
    const totalFailureMsg = document.getElementById('total-failure');
    const userErr = document.getElementById('username-err');
    const passErr = document.getElementById('pass-err');

    userErr.innerText = "";
    passErr.innerText = "";

    if(pass === '' && username === ''){
        totalFailureMsg.innerText = "Fields cannot be empty";
        totalFailureMsg.style.display = "block";
        form.style.display = "none";
    } else if(username === ''){
        userErr.innerText = "Username is required";
    } else if(pass === ''){
        passErr.innerText = "Password is required";
    } else {
        successMsg.innerText = "Welcom";
        successMsg.style.display = "block";
        form.style.display = "none";
    }
});