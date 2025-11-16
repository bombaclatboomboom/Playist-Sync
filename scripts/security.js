// scripts/security.js

/**
 * This function acts as a security guard for all protected pages.
 * It checks for either a Spotify login token or an email/password session.
 * If neither is found, it immediately redirects the user to the Welcome page
 * before the rest of the page can load.
 */
function checkAuthentication() {
    // Check for the Spotify access token in localStorage
    const spotifyToken = localStorage.getItem('access_token');
    
    // Check for the email login session in sessionStorage
    const emailSession = sessionStorage.getItem('loggedInUser');

    // If both are null (meaning the user is not logged in through either method)...
    if (!spotifyToken && !emailSession) {
        console.log("Authentication check failed. Redirecting to Welcome page.");
        // ...redirect them to the main entry point of the app.
        window.location.href = '/Welcome.html';
    }
}

// Execute the security check as soon as this script is loaded.
checkAuthentication();