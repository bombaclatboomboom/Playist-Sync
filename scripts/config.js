// scripts/config.js

/**
 * Your unique Application ID from the Spotify Developer Dashboard.
 * This is public information.
 */
export const clientId = "934de6e23c354e15982fbcde1b2dbc47";

/**
 * The exact URI you've registered in your Spotify Developer Dashboard.
 * The user will be sent back here after they approve your app.
 */
export const redirectUri = "http://127.0.0.1:5500/Homepage.html";

/**
 * The "permissions" your app is requesting from the user.
 * - 'user-read-email': To get the user's email address.
 * - 'user-read-private': Required to get user profile information.
 * - 'playlist-read-private': To read a user's private playlists.
 * - 'playlist-read-collaborative': To read collaborative playlists.
 */
export const scopes = [
    "user-read-email",
    "user-read-private",
    "playlist-read-private",
    "playlist-read-collaborative",
];