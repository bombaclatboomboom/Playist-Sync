// scripts/signup.js

// This function runs when the signup form is submitted
function handleSignup(event) {
    event.preventDefault(); // Prevents the page from reloading

    // Get values from the input fields
    const username = document.getElementById("registerUsername").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("registerConfirmPassword").value;

    // --- Validation ---
    if (!email || !password || !confirmPassword) {
        alert("Please fill out all required fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    
    // --- Store Account ---
    
    // Get existing accounts from localStorage, or create a new empty array
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    
    // Check if the email is already registered
    const existingAccount = accounts.find(account => account.email === email);
    if (existingAccount) {
        alert("An account with this email already exists. Please log in.");
        return;
    }

    // Create a new account object
    const newAccount = {
        username: username || "User", // Default username if not provided
        email: email,
        password: password // IMPORTANT: In a real app, NEVER store plain text passwords!
    };
    
    // Add the new account to the array
    accounts.push(newAccount);

    // Save the updated accounts array back to localStorage
    localStorage.setItem("accounts", JSON.stringify(accounts));

    alert("Registration successful! Please log in.");
    // Redirect to the login page
    window.location.href = "Login.html";
}

// Add an event listener to the form to call our function on submit
const signupForm = document.getElementById("signupForm");
signupForm.addEventListener("submit", handleSignup);