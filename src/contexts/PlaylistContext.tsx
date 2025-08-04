'use client'

import React, { createContext, useContext, useReducer } from 'react'
import { Playlist, Track } from '@/types/music'
import { mockPlaylists } from '@/data/mockData'

interface PlaylistState {
  playlists: Playlist[]
  currentPlaylist: Playlist | null
}

type PlaylistAction =
  | { type: 'SET_PLAYLISTS'; payload: Playlist[] }
  | { type: 'SET_CURRENT_PLAYLIST'; payload: Playlist | null }
  | { type: 'CREATE_PLAYLIST'; payload: { name: string; description?: string } }
  | { type: 'UPDATE_PLAYLIST'; payload: { id: string; updates: Partial<Playlist> } }
  | { type: 'DELETE_PLAYLIST'; payload: string }
  | { type: 'ADD_TRACK_TO_PLAYLIST'; payload: { playlistId: string; track: Track } }
  | { type: 'REMOVE_TRACK_FROM_PLAYLIST'; payload: { playlistId: string; trackId: string } }

const initialState: PlaylistState = {
  playlists: mockPlaylists,
  currentPlaylist: null,
}

function playlistReducer(state: PlaylistState, action: PlaylistAction): PlaylistState {
  switch (action.type) {
    case 'SET_PLAYLISTS':
      return {
        ...state,
        playlists: action.payload,
      }
    case 'SET_CURRENT_PLAYLIST':
      return {
        ...state,
        currentPlaylist: action.payload,
      }
    case 'CREATE_PLAYLIST':
      const newPlaylist: Playlist = {
        id: Date.now().toString(),
        name: action.payload.name,
        description: action.payload.description || '',
        coverImage: '/images/playlist-default.jpg',
        tracks: [],
        createdBy: 'You',
        isPublic: false,
        followers: 0,
        createdAt: new Date().toISOString(),
      }
      return {
        ...state,
        playlists: [...state.playlists, newPlaylist],
      }
    case 'UPDATE_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(playlist =>
          playlist.id === action.payload.id
            ? { ...playlist, ...action.payload.updates }
            : playlist
        ),
        currentPlaylist:
          state.currentPlaylist?.id === action.payload.id
            ? { ...state.currentPlaylist, ...action.payload.updates }
            : state.currentPlaylist,
      }
    case 'DELETE_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.filter(playlist => playlist.id !== action.payload),
        currentPlaylist:
          state.currentPlaylist?.id === action.payload ? null : state.currentPlaylist,
      }
    case 'ADD_TRACK_TO_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(playlist =>
          playlist.id === action.payload.playlistId
            ? {
                ...playlist,
                tracks: [...playlist.tracks, action.payload.track],
              }
            : playlist
        ),
        currentPlaylist:
          state.currentPlaylist?.id === action.payload.playlistId
            ? {
                ...state.currentPlaylist,
                tracks: [...state.currentPlaylist.tracks, action.payload.track],
              }
            : state.currentPlaylist,
      }
    case 'REMOVE_TRACK_FROM_PLAYLIST':
      return {
        ...state,
        playlists: state.playlists.map(playlist =>
          playlist.id === action.payload.playlistId
            ? {
                ...playlist,
                tracks: playlist.tracks.filter(track => track.id !== action.payload.trackId),
              }
            : playlist
        ),
        currentPlaylist:
          state.currentPlaylist?.id === action.payload.playlistId
            ? {
                ...state.currentPlaylist,
                tracks: state.currentPlaylist.tracks.filter(
                  track => track.id !== action.payload.trackId
                ),
              }
            : state.currentPlaylist,
      }
    default:
      return state
  }
}

const PlaylistContext = createContext<{
  state: PlaylistState
  dispatch: React.Dispatch<PlaylistAction>
  createPlaylist: (name: string, description?: string) => void
  updatePlaylist: (id: string, updates: Partial<Playlist>) => void
  deletePlaylist: (id: string) => void
  addTrackToPlaylist: (playlistId: string, track: Track) => void
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => void
  setCurrentPlaylist: (playlist: Playlist | null) => void
  getPlaylistById: (id: string) => Playlist | undefined
} | null>(null)

export function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(playlistReducer, initialState)

  const createPlaylist = (name: string, description?: string) => {
    dispatch({ type: 'CREATE_PLAYLIST', payload: { name, description } })
  }

  const updatePlaylist = (id: string, updates: Partial<Playlist>) => {
    dispatch({ type: 'UPDATE_PLAYLIST', payload: { id, updates } })
  }

  const deletePlaylist = (id: string) => {
    dispatch({ type: 'DELETE_PLAYLIST', payload: id })
  }

  const addTrackToPlaylist = (playlistId: string, track: Track) => {
    dispatch({ type: 'ADD_TRACK_TO_PLAYLIST', payload: { playlistId, track } })
  }

  const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    dispatch({ type: 'REMOVE_TRACK_FROM_PLAYLIST', payload: { playlistId, trackId } })
  }

  const setCurrentPlaylist = (playlist: Playlist | null) => {
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist })
  }

  const getPlaylistById = (id: string) => {
    return state.playlists.find(playlist => playlist.id === id)
  }

  return (
    <PlaylistContext.Provider
      value={{
        state,
        dispatch,
        createPlaylist,
        updatePlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        setCurrentPlaylist,
        getPlaylistById,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  )
}

export function usePlaylistContext() {
  const context = useContext(PlaylistContext)
  if (!context) {
    throw new Error('usePlaylistContext must be used within a PlaylistProvider')
  }
  return context
}