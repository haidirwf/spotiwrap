export interface SpotifyImage {
  url: string;
  height?: number;
  width?: number;
}

export interface SpotifyUser {
  id: string;
  display_name: string;
  email?: string;
  images?: SpotifyImage[];
  followers?: {
    total: number;
  };
  product?: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  images: SpotifyImage[];
  genres: string[];
  popularity: number;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  popularity: number;
  album: {
    id: string;
    name: string;
    images: SpotifyImage[];
    artists: { name: string }[];
  };
  artists: {
    id: string;
    name: string;
  }[];
}

export interface SpotifyRecentlyPlayed {
  track: SpotifyTrack;
  played_at: string;
}

export interface AggregatedAlbum {
  id: string;
  name: string;
  image: string;
  artist: string;
  count: number;
}

export interface AggregatedGenre {
  name: string;
  count: number;
}

export interface DashboardStats {
  user: SpotifyUser;
  topArtists: SpotifyArtist[];
  topTracks: SpotifyTrack[];
  topAlbums: AggregatedAlbum[];
  topGenres: AggregatedGenre[];
  recentlyPlayed: SpotifyRecentlyPlayed[];
}
