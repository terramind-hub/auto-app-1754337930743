'use client'

import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
  EllipsisHorizontalIcon,
} from '@heroicons/react/24/outline'
import { Album } from '@/types/music'
import { useMusicContext } from '@/contexts/MusicContext'
import TrackList from '../TrackList'
import Image from 'next/image'

interface AlbumViewProps {
  setCurrentView: (view: string) => void
}

export default function AlbumView({ setCurrentView }: AlbumViewProps) {
  // This is a placeholder component since we don't have album routing implemented
  // In a real app, you'd get the album ID from the URL and fetch the album data
  
  const { state, playTrack, togglePlay } = useMusicContext()
  const { albums } = state
  
  // For demo purposes, we'll show the first album
  const album = albums[0]
  
  if (!album) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Album not found</h2>
        <button
          onClick={() => setCurrentView('home')}
          className="btn-spotify"
        >
          Go Home
        </button>
      </div>
    )
  }

  const isCurrentAlbum = album.tracks.some(track => track.id === state.currentTrack?.id)
  const isAlbumPlaying = isCurrentAlbum && state.isPlaying

  const handlePlayAlbum = () => {
    if (album.tracks.length === 0) return
    
    if (isCurrentAlbum) {
      togglePlay()
    } else {
      playTrack(album.tracks[0], album.tracks)
    }
  }

  const formatDuration = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    
    if (hours > 0) {
      return `${hours} hr ${minutes} min`
    }
    return `${minutes} min`
  }

  return (
    <div className="min-h-full">
      {/* Album Header */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8">
        <div className="flex items-end space-x-6">
          {/* Album Cover */}
          <div className="w-60 h-60 bg-gray-700 rounded-md overflow-hidden flex-shrink-0 shadow-2xl">
            <Image
              src={album.coverImage}
              alt={album.title}
              width={240}
              height={240}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Album Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white mb-2">ALBUM</p>
            <h1 className="text-6xl font-bold text-white mb-4 truncate">
              {album.title}
            </h1>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span className="font-semibold">{album.artist}</span>
              <span>•</span>
              <span>{new Date(album.releaseDate).getFullYear()}</span>
              <span>•</span>
              <span>{album.tracks.length} songs</span>
              <span>•</span>
              <span>{formatDuration(album.duration)}</span>
            </div>
            {album.description && (
              <p className="text-gray-300 mt-4">{album.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Album Controls */}
      <div className="bg-gradient-to-b from-gray-900 to-black p-8">
        <div className="flex items-center space-x-6">
          <button
            onClick={handlePlayAlbum}
            className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isAlbumPlaying ? (
              <PauseIcon className="w-7 h-7 text-black ml-0.5" />
            ) : (
              <PlayIcon className="w-7 h-7 text-black ml-0.5" />
            )}
          </button>
          
          <button className="text-gray-400 hover:text-white transition-colors">
            <HeartIcon className="w-6 h-6" />
          </button>
          
          <button className="text-gray-400 hover:text-white transition-colors">
            <EllipsisHorizontalIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Track List */}
      <div className="px-8 pb-8">
        <TrackList tracks={album.tracks} showAlbum={false} />
      </div>
    </div>
  )
}