import {
  SpotifyUser,
  SpotifyArtist,
  SpotifyTrack,
  SpotifyRecentlyPlayed,
  AggregatedAlbum,
  AggregatedGenre,
  DashboardStats,
} from "@/types/spotify";

async function spotifyFetch(endpoint: string, token: string) {
  const url = `https://api.spotify.com/v1${endpoint}`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("SpotifyTokenExpired");
    }
    const errorBody = await response.text();
    console.error(`Spotify API error on ${endpoint}:`, response.status, errorBody);
    throw new Error(`Spotify API error: ${response.statusText}`);
  }

  return response.json();
}

export async function getSpotifyUser(token: string): Promise<SpotifyUser> {
  const data = await spotifyFetch("/me", token);
  return {
    id: data.id,
    display_name: data.display_name || "Spotify User",
    email: data.email,
    images: data.images,
    followers: data.followers,
    product: data.product,
  };
}

export async function getTopArtists(
  token: string,
  timeRange: "short_term" | "medium_term" | "long_term"
): Promise<SpotifyArtist[]> {
  try {
    const data = await spotifyFetch(
      `/me/top/artists?limit=50&time_range=${timeRange}`,
      token
    );
    return data.items || [];
  } catch (error) {
    console.error("Failed to fetch top artists:", error);
    return [];
  }
}

export async function getTopTracks(
  token: string,
  timeRange: "short_term" | "medium_term" | "long_term"
): Promise<SpotifyTrack[]> {
  try {
    const data = await spotifyFetch(
      `/me/top/tracks?limit=50&time_range=${timeRange}`,
      token
    );
    return data.items || [];
  } catch (error) {
    console.error("Failed to fetch top tracks:", error);
    return [];
  }
}

export async function getRecentlyPlayed(
  token: string
): Promise<SpotifyRecentlyPlayed[]> {
  try {
    const data = await spotifyFetch("/me/player/recently-played?limit=20", token);
    return data.items || [];
  } catch (error) {
    console.error("Failed to fetch recently played:", error);
    return [];
  }
}

export function aggregateAlbums(tracks: SpotifyTrack[]): AggregatedAlbum[] {
  const albumMap = new Map<string, { album: any; count: number; firstSeenIndex: number }>();

  tracks.forEach((track, index) => {
    const albumId = track.album.id;
    if (!albumId) return;

    if (!albumMap.has(albumId)) {
      albumMap.set(albumId, {
        album: track.album,
        count: 0,
        firstSeenIndex: index,
      });
    }
    const item = albumMap.get(albumId)!;
    item.count += 1;
  });

  return Array.from(albumMap.values())
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count; // Higher track count first
      }
      return a.firstSeenIndex - b.firstSeenIndex; // Break tie using highest track rank
    })
    .slice(0, 10)
    .map((item) => ({
      id: item.album.id,
      name: item.album.name,
      image: item.album.images?.[0]?.url || "",
      artist: item.album.artists?.map((a: any) => a.name).join(", ") || "Unknown Artist",
      count: item.count,
    }));
}

export function aggregateGenres(artists: SpotifyArtist[]): AggregatedGenre[] {
  const genreCount: { [key: string]: number } = {};

  artists.forEach((artist) => {
    artist.genres?.forEach((genre) => {
      const formattedGenre = genre
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      genreCount[formattedGenre] = (genreCount[formattedGenre] || 0) + 1;
    });
  });

  return Object.entries(genreCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

export async function getDashboardStats(
  token: string,
  timeRange: "short_term" | "medium_term" | "long_term"
): Promise<DashboardStats> {
  const [user, topArtists, topTracks, recentlyPlayed] = await Promise.all([
    getSpotifyUser(token),
    getTopArtists(token, timeRange),
    getTopTracks(token, timeRange),
    getRecentlyPlayed(token),
  ]);

  const topAlbums = aggregateAlbums(topTracks);
  const topGenres = aggregateGenres(topArtists);

  return {
    user,
    topArtists: topArtists.slice(0, 10),
    topTracks: topTracks.slice(0, 10),
    topAlbums,
    topGenres,
    recentlyPlayed,
  };
}
