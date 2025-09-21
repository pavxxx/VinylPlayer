import React, { useState, useEffect, useCallback } from 'react';
import type { Track, SpotifyPlayerState } from '../types';
import { PlayIcon, PauseIcon, NextIcon, PrevIcon } from './Icons';

interface PlayerProps {
  player: any; // Spotify Player instance
  playerState: SpotifyPlayerState | null;
  currentTrack: Track | null;
}

const Player: React.FC<PlayerProps> = ({ player, playerState, currentTrack }) => {
  const [progress, setProgress] = useState(0);
  
  const isPlaying = playerState ? !playerState.paused : false;
  const duration = playerState?.duration ?? 0;
  
  useEffect(() => {
    if (playerState) {
      setProgress(playerState.position);
    }
  }, [playerState]);

  const togglePlayPause = useCallback(() => {
    if (player) {
      player.togglePlay();
    }
  }, [player]);

  const handleNext = useCallback(() => {
    if (player) {
      player.nextTrack();
    }
  }, [player]);

  const handlePrev = useCallback(() => {
    if (player) {
      player.previousTrack();
    }
  }, [player]);

  const handleSeek = useCallback((newTime: number) => {
     if(player) {
        player.seek(newTime).then(() => {
          setProgress(newTime);
        });
     }
  }, [player]);
  
  const formatTime = (time_ms: number) => {
    if (!time_ms) return '0:00';
    const totalSeconds = Math.floor(time_ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (duration > 0) {
      const progressBar = e.currentTarget;
      const clickPositionX = e.pageX - progressBar.getBoundingClientRect().left;
      const newTime = (clickPositionX / progressBar.offsetWidth) * duration;
      handleSeek(newTime);
    }
  };
  
  const albumArtUrl = currentTrack?.album.images[0]?.url || 'https://picsum.photos/seed/placeholder/400/400';
  const title = currentTrack?.name ?? 'No track playing';
  const artist = currentTrack?.artists.map(a => a.name).join(', ') ?? '...';

  return (
    <div className="w-full max-w-md p-6 bg-gray-800 rounded-2xl shadow-2xl flex flex-col items-center space-y-6">
      {/* Vinyl Record */}
      <div className="relative">
        <div className={`w-64 h-64 md:w-80 md:h-80 bg-black rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 ease-in-out ${isPlaying ? 'animate-spin-slow' : ''}`}>
          <div className="w-60 h-60 md:w-72 md:h-72 rounded-full bg-gray-700 border-4 border-gray-900 flex items-center justify-center">
             <img src={albumArtUrl} alt="Album Art" className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-md" />
          </div>
        </div>
      </div>

      {/* Track Info */}
      <div className="text-center">
        <h2 className="text-2xl font-bold truncate max-w-xs">{title}</h2>
        <p className="text-md text-gray-400 truncate max-w-xs">{artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full">
        <div 
          className="h-2 bg-gray-600 rounded-full cursor-pointer"
          onClick={handleProgressClick}
        >
          <div 
            className="h-full bg-cyan-400 rounded-full" 
            style={{ width: `${(progress / duration) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-8">
        <button onClick={handlePrev} disabled={!player} className="text-gray-400 hover:text-white transition-colors duration-200 disabled:opacity-50">
          <PrevIcon />
        </button>
        <button 
          onClick={togglePlayPause} 
          disabled={!player}
          className="w-16 h-16 bg-cyan-400 text-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-cyan-300 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button onClick={handleNext} disabled={!player} className="text-gray-400 hover:text-white transition-colors duration-200 disabled:opacity-50">
          <NextIcon />
        </button>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 12s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Player;
