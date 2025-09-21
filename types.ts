export interface SpotifyImage {
  url: string;
  height: number;
  width: number;
}

export interface SpotifyArtist {
  name: string;
  uri: string;
}

export interface SpotifyAlbum {
  name: string;
  uri: string;
  images: SpotifyImage[];
}

export interface Track {
  id: string;
  uri: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  duration_ms: number;
}


export interface SpotifyPlayerState {
    duration: number;
    position: number;
    paused: boolean;
    track_window: {
        current_track: Track;
        next_tracks: Track[];
        previous_tracks: Track[];
    }
}