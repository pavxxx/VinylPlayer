import React from 'react';
import { AUTH_ENDPOINT, CLIENT_ID, REDIRECT_URI, RESPONSE_TYPE, SCOPES } from '../spotifyConfig';

const Login: React.FC = () => {

  const handleLogin = () => {
    const authUrl = `${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&response_type=${RESPONSE_TYPE}&show_dialog=true`;
    window.location.href = authUrl;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Vinyl Groove Player</h1>
        <p className="text-gray-400">Please log in with your Spotify Premium account to continue.</p>
      </div>
      <button
        onClick={handleLogin}
        className="bg-green-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-600 transition-colors duration-300 flex items-center space-x-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.99 17.5c-.21.33-.63.42-.96.21-2.73-1.68-6.12-2.07-10.29-.93-.39.09-.78-.18-.87-.57-.09-.39.18-.78.57-.87 4.53-1.23 8.28-.78 11.28.99.33.21.42.63.21.96zm1.2-2.55c-.27.42-.81.54-1.23.27-3.03-1.86-7.65-2.34-11.13-1.29-.48.15-.99-.15-1.14-.63s.15-.99.63-1.14c3.93-1.2 8.94-.69 12.33 1.38.42.27.54.81.27 1.23zm.12-2.7c-.33.51-.96.69-1.47.36-3.51-2.16-9.33-2.82-12.83-1.56-.57.21-1.2-.12-1.41-.69-.21-.57.12-1.2.69-1.41 3.96-1.44 10.26-.72 14.22 1.74.51.33.69.96.36 1.47z"/>
        </svg>
        <span>Login with Spotify</span>
      </button>
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>
            You will be redirected to Spotify to authorize this application.
        </p>
         <p className="mt-4">
            <strong className="text-gray-400">Note:</strong> A Spotify Premium subscription is required for playback.
        </p>
      </div>
    </div>
  );
};

export default Login;
