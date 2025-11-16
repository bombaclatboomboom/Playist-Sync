// scripts/login.js

function handleLogin(event) {
    event.preventDefault();

    // Get values from input fields
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    // --- Validation ---
    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    // --- Authenticate User ---

    // Get all accounts from localStorage
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    // Find the account that matches the email
    const userAccount = accounts.find(account => account.email === email);

    if (!userAccount) {
        alert("No account found with that email. Please sign up.");
        return;
    }

    // Check if the password matches
    if (userAccount.password !== password) {
        alert("Incorrect password. Please try again.");
        return;
    }

    // --- Login Successful ---
    alert("Login successful! Welcome to Solstice Sound.");
    
    // Save the logged-in user's email to session storage to remember them
    sessionStorage.setItem('loggedInUser', userAccount.email);
    
    // Redirect to the homepage
    window.location.href = "Homepage.html";
}


// Add event listener to the form
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", handleLogin);