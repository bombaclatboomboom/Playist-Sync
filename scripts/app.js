// scripts/app.js
document.addEventListener("DOMContentLoaded", function() {
    fetch('_navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar-placeholder').innerHTML = data;
            // Add event listener for logout after navbar is loaded
            const logoutButton = document.getElementById('logout-button');
            if (logoutButton) {
                // You'll need to import 'logout' or have it available globally
                // For now, let's assume it's part of a global Auth object
                // logoutButton.addEventListener('click', YourAuthModule.logout);
            }
        });
});
javascript
// scripts/artist.js
import { getArtistTopTracks } from './spotify-api.js'; // A file you will create for API calls

const artistId = '0cQNd9i9FM32tVTmGf2T4T'; // Example ID for The Weeknd

// Find the container where you'll put the tracks
const tracksContainer = document.querySelector('.grid-container');

// Show a loading message
tracksContainer.innerHTML = '<p>Loading top tracks...</p>';

// Fetch the data
getArtistTopTracks(artistId)
    .then(tracks => {
        // Clear the loading message
        tracksContainer.innerHTML = ''; 
        
        // Loop through the tracks and create HTML for each one
        tracks.forEach(track => {
            const trackCardHTML = `
                <div class="card">
                    <img src="${track.album.images[0].url}" alt="Album Cover">
                    <div class="card-content">
                        <div class="card-title">${track.name}</div>
                        <div class="card-subtitle">${track.artists[0].name}</div>
                    </div>
                </div>
            `;
            // Add the new card to the container
            tracksContainer.innerHTML += trackCardHTML;
        });
    });