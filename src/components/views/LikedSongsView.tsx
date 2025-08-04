'use client'

import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
} from '@heroicons/react/24/outline'
import {
  HeartIcon as HeartIconSolid,
} from '@heroicons/react/24/solid'
import { useMusicContext } from '@/contexts/MusicContext'
import TrackList from '../TrackList'

interface LikedSongsViewProps {
  setCurrentView: (view: string) => void
}

export default function LikedSongsView({ setCurrentView }: LikedSongsViewProps) {
  const { state, playTrack, togglePlay } = useMusicContext()
  const { likedSongs, currentTrack, isPlaying } = state

  const isCurrentPlaylist = likedSongs.some(track => track.id === currentTrack?.id)
  const isPlaylistPlaying = isCurrentPlaylist && isPlaying

  const handlePlayLikedSongs = () => {
    if (likedSongs.length === 0) return
    
    if (isCurrentPlaylist) {
      togglePlay()
    } else {
      playTrack(likedSongs[0], likedSongs)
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

  const totalDuration = likedSongs.reduce((acc, track) => acc + track.duration, 0)

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-b from-purple-800 to-purple-900 p-8">
        <div className="flex items-end space-x-6">
          {/* Liked Songs Cover */}
          <div className="w-60 h-60 bg-gradient-to-br from-purple-700 to-blue-300 rounded-md flex items-center justify-center flex-shrink-0 shadow-2xl">
            <HeartIconSolid className="w-24 h-24 text-white" />
          </div>

          {/* Liked Songs Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white mb-2">PLAYLIST</p>
            <h1 className="text-6xl font-bold text-white mb-4">
              Liked Songs
            </h1>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span className="font-semibold">You</span>
              {likedSongs.length > 0 && (
                <>
                  <span>•</span>
                  <span>{likedSongs.length} songs</span>
                  <span>•</span>
                  <span>{formatDuration(totalDuration)}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gradient-to-b from-purple-900 to-black p-8">
        <div className="flex items-center space-x-6">
          {likedSongs.length > 0 && (
            <button
              onClick={handlePlayLikedSongs}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaylistPlaying ? (
                <PauseIcon className="w-7 h-7 text-black ml-0.5" />
              ) : (
                <PlayIcon className="w-7 h-7 text-black ml-0.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Track List */}
      <div className="px-8 pb-8">
        {likedSongs.length > 0 ? (
          <TrackList tracks={likedSongs} showDateAdded={true} />
        ) : (
          <div className="text-center py-16">
            <HeartIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-4">
              Songs you like will appear here
            </h3>
            <p className="text-gray-400 mb-6">
              Save songs by tapping the heart icon.
            </p>
            <button
              onClick={() => setCurrentView('search')}
              className="btn-spotify"
            >
              Find songs
            </button>
          </div>
        )}
      </div>
    </div>
  )
}