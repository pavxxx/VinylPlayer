import React, { useState, useEffect, useCallback } from 'react';
import Player from './components/Player';
import TrackList from './components/TrackList';
import Login from './components/Login';
import { SCOPES } from './spotifyConfig';
import type { Track, SpotifyPlayerState } from './types';

declare global {
  interface Window {
    onSpotifyWebPlaybackSDKReady: () => void;
    Spotify: any;
  }
}

const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [player, setPlayer] = useState<any>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [playerState, setPlayerState] = useState<SpotifyPlayerState | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('spotify_token');
    const hash = window.location.hash;
    window.location.hash = '';

    if (hash) {
      const _token = new URLSearchParams(hash.substring(1)).get('access_token');
      if (_token) {
        localStorage.setItem('spotify_token', _token);
        setToken(_token);
      }
    } else if (storedToken) {
      setToken(storedToken);
    }
  }, []);
  
  useEffect(() => {
    if (!token) return;

    const script = document.createElement('script');
    script.src = 'https://sdk.scdn.co/spotify-player.js';
    script.async = true;
    document.body.appendChild(script);

    window.onSpotifyWebPlaybackSDKReady = () => {
      const spotifyPlayer = new window.Spotify.Player({
        name: 'Vinyl Groove Player',
        getOAuthToken: (cb: (token: string) => void) => {
          cb(token);
        },
        volume: 0.5,
      });

      setPlayer(spotifyPlayer);

      spotifyPlayer.addListener('ready', ({ device_id }: { device_id: string }) => {
        console.log('Ready with Device ID', device_id);
        setDeviceId(device_id);
      });

      spotifyPlayer.addListener('not_ready', ({ device_id }: { device_id: string }) => {
        console.log('Device ID has gone offline', device_id);
      });
      
      spotifyPlayer.addListener('player_state_changed', (state: SpotifyPlayerState) => {
        if (!state) {
          return;
        }
        setPlayerState(state);
        setCurrentTrack(state.track_window.current_track);
        setIsActive(true);
      });

      spotifyPlayer.connect();
    };
  }, [token]);

  useEffect(() => {
    if (!token) return;
    const fetchUserTracks = async () => {
       try {
        const response = await fetch('https://api.spotify.com/v1/me/tracks?limit=50', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!response.ok) {
           if(response.status === 401) {
              handleLogout(); // Token expired or invalid
           }
           throw new Error('Failed to fetch tracks');
        }
        const data = await response.json();
        setTracks(data.items.map((item: any) => item.track));
      } catch (error) {
        console.error("Error fetching tracks:", error);
      }
    };
    fetchUserTracks();
  }, [token]);

  const handleLogout = useCallback(() => {
    if(player) player.disconnect();
    setToken(null);
    localStorage.removeItem('spotify_token');
    setTracks([]);
    setCurrentTrack(null);
    setPlayer(null);
    setDeviceId(null);
    setPlayerState(null);
  }, [player]);

  const transferPlayback = useCallback(async () => {
    if (!deviceId) return;
    await fetch('https://api.spotify.com/v1/me/player', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        device_ids: [deviceId],
        play: true,
      }),
    });
  }, [deviceId, token]);

  const handleTrackSelect = useCallback(async (trackUri: string) => {
    if (!deviceId) {
        console.warn("No active device. Transferring playback...");
        await transferPlayback(); // Try to activate it
    }
     if (!deviceId || !token) return;
    try {
        await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ uris: [trackUri] }),
        });
    } catch(error) {
        console.error("Error playing track:", error);
    }
  }, [deviceId, token, transferPlayback]);


  if (!token) {
    return <Login />;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans relative">
       <button onClick={handleLogout} className="absolute top-4 right-4 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
        Logout
      </button>
      <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">
        <div className="w-full lg:w-1/2 flex justify-center">
           <Player 
              player={player}
              playerState={playerState}
              currentTrack={currentTrack}
            />
        </div>
        <div className="w-full lg:w-1/2">
          <TrackList 
            tracks={tracks}
            currentTrackId={currentTrack?.id}
            onTrackSelect={handleTrackSelect}
          />
        </div>
      </div>
    </div>
  );
};

export default App;