export interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: number // in seconds
  coverImage: string
  audioUrl: string
  genre?: string
  releaseDate?: string
  playCount?: number
}

export interface Album {
  id: string
  title: string
  artist: string
  coverImage: string
  releaseDate: string
  genre: string
  tracks: Track[]
  duration: number // total duration in seconds
  description?: string
}

export interface Artist {
  id: string
  name: string
  image: string
  bio?: string
  genres: string[]
  followers: number
  albums: Album[]
  topTracks: Track[]
  monthlyListeners?: number
}

export interface Playlist {
  id: string
  name: string
  description: string
  coverImage: string
  tracks: Track[]
  createdBy: string
  isPublic: boolean
  followers: number
  createdAt: string
  updatedAt?: string
}

export interface User {
  id: string
  username: string
  email: string
  displayName: string
  avatar: string
  playlists: Playlist[]
  likedSongs: Track[]
  followedArtists: Artist[]
  recentlyPlayed: Track[]
}

export interface SearchResults {
  tracks: Track[]
  albums: Album[]
  artists: Artist[]
  playlists: Playlist[]
}

export type RepeatMode = 'off' | 'all' | 'one'

export type ViewType = 'home' | 'search' | 'library' | 'playlist' | 'album' | 'artist' | 'liked-songs'