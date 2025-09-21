// ----------------------------------------------------------------------------------
// IMPORTANT: YOU MUST REPLACE THE CLIENT_ID WITH YOUR OWN FROM THE SPOTIFY DEVELOPER DASHBOARD
// 1. Go to https://developer.spotify.com/dashboard/
// 2. Create a new application.
// 3. Copy the Client ID and paste it below.
// 4. In your Spotify App settings, add a Redirect URI: http://localhost:5173 (or your dev server's address)
// ----------------------------------------------------------------------------------
export const CLIENT_ID = "YOUR_CLIENT_ID_HERE"; 

export const REDIRECT_URI = window.location.origin;

export const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize";
export const RESPONSE_TYPE = "token";

// Scopes for required permissions
export const SCOPES = [
  "user-read-private",
  "user-read-email",
  "streaming", // Required for Web Playback SDK
  "user-modify-playback-state", // To control playback
  "user-read-playback-state", // To read playback state
  "user-library-read", // To read user's saved tracks
].join(" ");
