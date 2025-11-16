// scripts/song.js
import { getAlbum } from './api.js';

// This function will run when the song page loads
async function main() {
    // For this example, we'll use a hardcoded album ID.
    // Later, you would get this ID from the URL.
    const albumId = '4yP0hdKOZPNshxUOjY0cZj'; // This is The Weeknd's "After Hours"

    try {
        const albumData = await getAlbum(albumId);
        
        // Let's see the full object in the console!
        console.log("Fetched Album Data:", albumData);

        // Now, update the page with the fetched data
        const albumNameElement = document.getElementById('album-name');
        if (albumData && albumNameElement) {
            albumNameElement.textContent = albumData.name;
        }

        // You could also update the album art
        const albumArtElement = document.querySelector('.detail-header img');
        if (albumData && albumArtElement) {
            albumArtElement.src = albumData.images[0].url; // Use the first (largest) image
        }

    } catch (error) {
        console.error("Failed to fetch album data:", error);
        document.getElementById('album-name').textContent = "Could not load album";
    }
}


document.addEventListener('DOMContentLoaded', main);