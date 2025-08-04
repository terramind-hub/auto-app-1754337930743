'use client'

import { useState } from 'react'
import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
  EllipsisHorizontalIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'
import {
  HeartIcon as HeartIconSolid,
} from '@heroicons/react/24/solid'
import { Track } from '@/types/music'
import { useMusicContext } from '@/contexts/MusicContext'
import Image from 'next/image'

interface TrackListProps {
  tracks: Track[]
  showHeader?: boolean
  showAlbum?: boolean
  showDateAdded?: boolean
  showIndex?: boolean
}

export default function TrackList({ 
  tracks, 
  showHeader = true, 
  showAlbum = true, 
  showDateAdded = false,
  showIndex = true 
}: TrackListProps) {
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null)
  const { state, playTrack, togglePlay, toggleLikeSong, isTrackLiked } = useMusicContext()
  const { currentTrack, isPlaying } = state

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleTrackClick = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay()
    } else {
      playTrack(track, tracks)
    }
  }

  const isCurrentTrack = (track: Track) => currentTrack?.id === track.id
  const isCurrentlyPlaying = (track: Track) => isCurrentTrack(track) && isPlaying

  return (
    <div className="w-full">
      {showHeader && (
        <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm text-gray-400 border-b border-gray-800 mb-2">
          <div className="col-span-1 flex justify-center">
            {showIndex && '#'}
          </div>
          <div className="col-span-5">TITLE</div>
          {showAlbum && <div className="col-span-3">ALBUM</div>}
          {showDateAdded && <div className="col-span-2">DATE ADDED</div>}
          <div className="col-span-1 flex justify-center">
            <ClockIcon className="w-4 h-4" />
          </div>
        </div>
      )}

      <div className="space-y-1">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className={`grid grid-cols-12 gap-4 px-4 py-2 rounded-md group hover:bg-white hover:bg-opacity-10 transition-colors ${
              isCurrentTrack(track) ? 'bg-white bg-opacity-10' : ''
            }`}
            onMouseEnter={() => setHoveredTrack(track.id)}
            onMouseLeave={() => setHoveredTrack(null)}
          >
            {/* Index/Play Button */}
            <div className="col-span-1 flex items-center justify-center">
              {hoveredTrack === track.id || isCurrentTrack(track) ? (
                <button
                  onClick={() => handleTrackClick(track)}
                  className="w-4 h-4 flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  {isCurrentlyPlaying(track) ? (
                    <PauseIcon className="w-4 h-4" />
                  ) : (
                    <PlayIcon className="w-4 h-4" />
                  )}
                </button>
              ) : (
                showIndex && (
                  <span className={`text-sm ${
                    isCurrentTrack(track) ? 'text-green-500' : 'text-gray-400'
                  }`}>
                    {index + 1}
                  </span>
                )
              )}
            </div>

            {/* Track Info */}
            <div className="col-span-5 flex items-center space-x-3 min-w-0">
              <div className="w-10 h-10 bg-gray-700 rounded-md overflow-hidden flex-shrink-0">
                <Image
                  src={track.coverImage}
                  alt={track.title}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className={`font-medium truncate ${
                  isCurrentTrack(track) ? 'text-green-500' : 'text-white'
                }`}>
                  {track.title}
                </div>
                <div className="text-sm text-gray-400 truncate">
                  {track.artist}
                </div>
              </div>
            </div>

            {/* Album */}
            {showAlbum && (
              <div className="col-span-3 flex items-center">
                <span className="text-sm text-gray-400 truncate hover:text-white hover:underline cursor-pointer">
                  {track.album}
                </span>
              </div>
            )}

            {/* Date Added */}
            {showDateAdded && (
              <div className="col-span-2 flex items-center">
                <span className="text-sm text-gray-400">
                  {track.releaseDate ? new Date(track.releaseDate).toLocaleDateString() : 'Unknown'}
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="col-span-1 flex items-center justify-center space-x-2">
              <button
                onClick={() => toggleLikeSong(track)}
                className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                  isTrackLiked(track) ? 'opacity-100 text-green-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isTrackLiked(track) ? (
                  <HeartIconSolid className="w-4 h-4" />
                ) : (
                  <HeartIcon className="w-4 h-4" />
                )}
              </button>
              
              <span className="text-sm text-gray-400">
                {formatDuration(track.duration)}
              </span>
              
              <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-opacity">
                <EllipsisHorizontalIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}