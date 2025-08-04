'use client'

import React, { createContext, useContext, useReducer, useRef, useEffect } from 'react'
import { Track, Album, Artist } from '@/types/music'
import { mockTracks, mockAlbums, mockArtists } from '@/data/mockData'

interface MusicState {
  currentTrack: Track | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isShuffled: boolean
  repeatMode: 'off' | 'all' | 'one'
  queue: Track[]
  currentIndex: number
  recentlyPlayed: Track[]
  likedSongs: Track[]
  tracks: Track[]
  albums: Album[]
  artists: Artist[]
}

type MusicAction =
  | { type: 'SET_CURRENT_TRACK'; payload: Track }
  | { type: 'TOGGLE_PLAY' }
  | { type: 'SET_PLAYING'; payload: boolean }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'TOGGLE_SHUFFLE' }
  | { type: 'SET_REPEAT_MODE'; payload: 'off' | 'all' | 'one' }
  | { type: 'SET_QUEUE'; payload: Track[] }
  | { type: 'NEXT_TRACK' }
  | { type: 'PREVIOUS_TRACK' }
  | { type: 'ADD_TO_RECENTLY_PLAYED'; payload: Track }
  | { type: 'TOGGLE_LIKE_SONG'; payload: Track }

const initialState: MusicState = {
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isShuffled: false,
  repeatMode: 'off',
  queue: [],
  currentIndex: 0,
  recentlyPlayed: [],
  likedSongs: [],
  tracks: mockTracks,
  albums: mockAlbums,
  artists: mockArtists,
}

function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'SET_CURRENT_TRACK':
      return {
        ...state,
        currentTrack: action.payload,
        currentTime: 0,
      }
    case 'TOGGLE_PLAY':
      return {
        ...state,
        isPlaying: !state.isPlaying,
      }
    case 'SET_PLAYING':
      return {
        ...state,
        isPlaying: action.payload,
      }
    case 'SET_CURRENT_TIME':
      return {
        ...state,
        currentTime: action.payload,
      }
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload,
      }
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload,
      }
    case 'TOGGLE_SHUFFLE':
      return {
        ...state,
        isShuffled: !state.isShuffled,
      }
    case 'SET_REPEAT_MODE':
      return {
        ...state,
        repeatMode: action.payload,
      }
    case 'SET_QUEUE':
      return {
        ...state,
        queue: action.payload,
        currentIndex: 0,
      }
    case 'NEXT_TRACK':
      if (state.queue.length === 0) return state
      let nextIndex = state.currentIndex + 1
      if (nextIndex >= state.queue.length) {
        nextIndex = state.repeatMode === 'all' ? 0 : state.currentIndex
      }
      return {
        ...state,
        currentIndex: nextIndex,
        currentTrack: state.queue[nextIndex] || state.currentTrack,
        currentTime: 0,
      }
    case 'PREVIOUS_TRACK':
      if (state.queue.length === 0) return state
      let prevIndex = state.currentIndex - 1
      if (prevIndex < 0) {
        prevIndex = state.repeatMode === 'all' ? state.queue.length - 1 : 0
      }
      return {
        ...state,
        currentIndex: prevIndex,
        currentTrack: state.queue[prevIndex] || state.currentTrack,
        currentTime: 0,
      }
    case 'ADD_TO_RECENTLY_PLAYED':
      const filteredRecent = state.recentlyPlayed.filter(track => track.id !== action.payload.id)
      return {
        ...state,
        recentlyPlayed: [action.payload, ...filteredRecent].slice(0, 20),
      }
    case 'TOGGLE_LIKE_SONG':
      const isLiked = state.likedSongs.some(track => track.id === action.payload.id)
      return {
        ...state,
        likedSongs: isLiked
          ? state.likedSongs.filter(track => track.id !== action.payload.id)
          : [...state.likedSongs, action.payload],
      }
    default:
      return state
  }
}

const MusicContext = createContext<{
  state: MusicState
  dispatch: React.Dispatch<MusicAction>
  audioRef: React.RefObject<HTMLAudioElement>
  playTrack: (track: Track, queue?: Track[]) => void
  togglePlay: () => void
  nextTrack: () => void
  previousTrack: () => void
  seekTo: (time: number) => void
  setVolume: (volume: number) => void
  toggleShuffle: () => void
  setRepeatMode: (mode: 'off' | 'all' | 'one') => void
  toggleLikeSong: (track: Track) => void
  isTrackLiked: (track: Track) => boolean
} | null>(null)

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialState)
  const audioRef = useRef<HTMLAudioElement>(null)

  const playTrack = (track: Track, queue?: Track[]) => {
    dispatch({ type: 'SET_CURRENT_TRACK', payload: track })
    if (queue) {
      dispatch({ type: 'SET_QUEUE', payload: queue })
      const index = queue.findIndex(t => t.id === track.id)
      if (index !== -1) {
        dispatch({ type: 'SET_QUEUE', payload: queue })
        state.currentIndex = index
      }
    }
    dispatch({ type: 'ADD_TO_RECENTLY_PLAYED', payload: track })
    dispatch({ type: 'SET_PLAYING', payload: true })
  }

  const togglePlay = () => {
    dispatch({ type: 'TOGGLE_PLAY' })
  }

  const nextTrack = () => {
    dispatch({ type: 'NEXT_TRACK' })
  }

  const previousTrack = () => {
    dispatch({ type: 'PREVIOUS_TRACK' })
  }

  const seekTo = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      dispatch({ type: 'SET_CURRENT_TIME', payload: time })
    }
  }

  const setVolume = (volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      dispatch({ type: 'SET_VOLUME', payload: volume })
    }
  }

  const toggleShuffle = () => {
    dispatch({ type: 'TOGGLE_SHUFFLE' })
  }

  const setRepeatMode = (mode: 'off' | 'all' | 'one') => {
    dispatch({ type: 'SET_REPEAT_MODE', payload: mode })
  }

  const toggleLikeSong = (track: Track) => {
    dispatch({ type: 'TOGGLE_LIKE_SONG', payload: track })
  }

  const isTrackLiked = (track: Track) => {
    return state.likedSongs.some(likedTrack => likedTrack.id === track.id)
  }

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      dispatch({ type: 'SET_CURRENT_TIME', payload: audio.currentTime })
    }

    const handleLoadedMetadata = () => {
      dispatch({ type: 'SET_DURATION', payload: audio.duration })
    }

    const handleEnded = () => {
      if (state.repeatMode === 'one') {
        audio.currentTime = 0
        audio.play()
      } else {
        nextTrack()
      }
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [state.repeatMode])

  // Play/pause audio when state changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (state.isPlaying) {
      audio.play().catch(console.error)
    } else {
      audio.pause()
    }
  }, [state.isPlaying])

  // Update audio source when track changes
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !state.currentTrack) return

    audio.src = state.currentTrack.audioUrl
    audio.volume = state.volume
    
    if (state.isPlaying) {
      audio.play().catch(console.error)
    }
  }, [state.currentTrack])

  return (
    <MusicContext.Provider
      value={{
        state,
        dispatch,
        audioRef,
        playTrack,
        togglePlay,
        nextTrack,
        previousTrack,
        seekTo,
        setVolume,
        toggleShuffle,
        setRepeatMode,
        toggleLikeSong,
        isTrackLiked,
      }}
    >
      {children}
      <audio ref={audioRef} preload="metadata" />
    </MusicContext.Provider>
  )
}

export function useMusicContext() {
  const context = useContext(MusicContext)
  if (!context) {
    throw new Error('useMusicContext must be used within a MusicProvider')
  }
  return context
}