import React from 'react';
import type { Track } from '../types';

interface TrackListProps {
  tracks: Track[];
  currentTrackId?: string;
  onTrackSelect: (uri: string) => void;
}

const TrackList: React.FC<TrackListProps> = ({ tracks, currentTrackId, onTrackSelect }) => {
  return (
    <div className="w-full max-w-md lg:max-w-full bg-gray-800 rounded-2xl shadow-2xl p-4">
        <h3 className="text-xl font-bold mb-4 px-2 text-gray-300">Liked Songs</h3>
        <div className="space-y-2 max-h-[60vh] lg:max-h-[calc(80vh-60px)] overflow-y-auto pr-2">
        {tracks.map((track) => (
            <div
            key={track.id}
            onClick={() => onTrackSelect(track.uri)}
            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                track.id === currentTrackId ? 'bg-gray-700 shadow-md' : 'hover:bg-gray-700/50'
            }`}
            >
            <img src={track.album.images[0]?.url} alt={track.name} className="w-12 h-12 rounded-md object-cover mr-4" />
            <div className="flex-grow overflow-hidden">
                <p className={`font-semibold truncate ${track.id === currentTrackId ? 'text-cyan-400' : 'text-white'}`}>{track.name}</p>
                <p className="text-sm text-gray-400 truncate">{track.artists.map(a => a.name).join(', ')}</p>
            </div>
            {track.id === currentTrackId && (
                <div className="flex items-center space-x-1 ml-2">
                    <span className="w-1 h-3 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0s'}}></span>
                    <span className="w-1 h-4 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
                    <span className="w-1 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></span>
                </div>
            )}
            </div>
        ))}
        </div>
    </div>
  );
};

export default TrackList;
