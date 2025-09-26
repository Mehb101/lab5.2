const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const registerBtn = document.getElementById('register');
const form = document.getElementById('registrationForm');


const savedUsername = localStorage.getItem("savedUsername");
if (savedUsername) {
  usernameInput.value = savedUsername;
}


form.addEventListener('submit', (event) => {
  event.preventDefault();
  validation();
});




function validation() {
  
  const user = validateUsername();
  const email = validateEmail();
  const password = validatePassword();
  const confirmPassword = validateConfirmPassword();

    const isValid = user && email && password && confirmPassword;
  if (isValid) {
    alert("Registration successful!");

    localStorage.setItem("savedUsername", usernameInput.value);

    form.reset();
  }
}


usernameInput.addEventListener('input', validateUsername);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);
confirmPasswordInput.addEventListener('input', validateConfirmPassword);


function validateUsername() {
  if (usernameInput.value.trim() === "") {
    document.getElementById('usernameError').textContent = "Username is required.";
    return false;
  } else if (usernameInput.value.length < 3) {
    document.getElementById('usernameError').textContent = "Username must be at least 3 characters.";
    return false;
  } else {
    document.getElementById('usernameError').textContent = "";
    return true;
  }

}

function validateEmail() {
 if (!emailInput.validity.valid) {
    document.getElementById('emailError').textContent = "Please enter a valid email.";
    return false;
  } else {
    document.getElementById('emailError').textContent = "";
    return true;
  }
}

function validatePassword() {
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordPattern.test(passwordInput.value)) {
    document.getElementById('passwordError').textContent =
      "Password must be at least 8 characters, include uppercase, lowercase, and a number.";
    return false;
  } else {
    document.getElementById('passwordError').textContent = "";
    return true;
  }
}

function validateConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    document.getElementById('confirmPasswordError').textContent = "Passwords do not match.";
    return false;
  } else {
    document.getElementById('confirmPasswordError').textContent = "";
    return true;
  }
}

