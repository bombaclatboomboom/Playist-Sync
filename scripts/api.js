// scripts/api.js

import { getStoredToken } from './auth.js';

const BASE_URL = 'https://api.spotify.com/v1';

// =================================================================================
//  CORE HELPER FUNCTION - The Engine of our API calls
// =================================================================================

/**
 * A private helper function to make authenticated requests to the Spotify Web API.
 * It automatically includes the user's access token in the headers.
 * @param {string} endpoint - The API endpoint to call (e.g., 'tracks/some-track-id').
 * @param {string} method - The HTTP method (e.g., 'GET', 'POST').
 * @param {Object} [body] - The request body for POST requests.
 * @returns {Promise<any>} - A promise that resolves with the JSON response.
 */
async function fetchWebApi(endpoint, method, body) {
    const token = getStoredToken();
    if (!token) {
        throw new Error("No access token found. Please log in with Spotify.");
    }
    
    try {
        const res = await fetch(`${BASE_URL}/${endpoint}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            method,
            body: body ? JSON.stringify(body) : undefined,
        });

        // If the response is not OK (e.g., 401 Unauthorized, 404 Not Found), throw an error.
        if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Spotify API error: ${res.status} ${res.statusText} - ${errorText}`);
        }

        // Handle cases where the response might be empty (e.g., 204 No Content)
        if (res.status === 204) {
            return null;
        }

        return await res.json();

    } catch (error) {
        console.error("Error in fetchWebApi:", error);
        // Re-throw the error so the calling function can handle it
        throw error; 
    }
}


// =================================================================================
//  PUBLIC API FUNCTIONS - These are the functions our pages will use
// =================================================================================

// For the Homepage
// ---------------------------------------------------------------------------------

/**
 * Searches for playlists matching a given query string.
 * Used to find seasonal playlists for the homepage.
 * @param {string} query - The search query (e.g., 'Winter Chill').
 * @returns {Promise<SpotifyApi.PlaylistSearchResponse>}
 */
export async function searchPlaylists(query) {
    const encodedQuery = encodeURIComponent(query);
    // limit=10 asks for a maximum of 10 playlists in the results.
    return await fetchWebApi(`search?q=${encodedQuery}&type=playlist&limit=10`, 'GET');
}


// For the Search Page
// ---------------------------------------------------------------------------------

/**
 * Searches for multiple types of content on Spotify.
 * Used for the main search bar functionality.
 * @param {string} query - The user's search term.
 * @param {Array<string>} types - An array of types to search for (e.g., ['track', 'artist']).
 * @returns {Promise<SpotifyApi.SearchResponse>}
 */
export async function search(query, types) {
    const encodedQuery = encodeURIComponent(query);
    const typesString = types.join(','); // e.g., 'track,artist'
    // limit=12 asks for up to 12 of each type
    return await fetchWebApi(`search?q=${encodedQuery}&type=${typesString}&limit=12`, 'GET');
}


// For the Song and Artist Detail Pages
// ---------------------------------------------------------------------------------

/**
 * Gets a single track's details by its Spotify ID.
 * @param {string} trackId - The Spotify ID for the track.
 * @returns {Promise<SpotifyApi.SingleTrackResponse>}
 */
export async function getTrack(trackId) {
    return await fetchWebApi(`tracks/${trackId}`, 'GET');
}

/**
 * Gets a single album's details by its Spotify ID.
 * @param {string} albumId - The Spotify ID for the album.
 * @returns {Promise<SpotifyApi.SingleAlbumResponse>}
 */
export async function getAlbum(albumId) {
    return await fetchWebApi(`albums/${albumId}`, 'GET');
}

/**
 * Gets a single artist's details by their Spotify ID.
 * @param {string} artistId - The Spotify ID for the artist.
 * @returns {Promise<SpotifyApi.SingleArtistResponse>}
 */
export async function getArtist(artistId) {
    return await fetchWebApi(`artists/${artistId}`, 'GET');
}

/**
 * Gets an artist's top tracks. Note: a market code is required.
 * @param {string} artistId - The Spotify ID for the artist.
 * @returns {Promise<SpotifyApi.ArtistsTopTracksResponse>}
 */
export async function getArtistTopTracks(artistId) {
    // The 'market' parameter is required by the Spotify API for this endpoint.
    return await fetchWebApi(`artists/${artistId}/top-tracks?market=US`, 'GET');
}
/**
 * Gets the profile information of the currently logged-in user.
 * @returns {Promise<SpotifyApi.CurrentUsersProfileResponse>}
 */
export async function getCurrentUserProfile() {
    return await fetchWebApi('me', 'GET');
}
