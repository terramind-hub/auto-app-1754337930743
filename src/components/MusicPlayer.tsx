'use client'

import { useState, useEffect } from 'react'
import {
  PlayIcon,
  PauseIcon,
  ForwardIcon,
  BackwardIcon,
  ArrowPathRoundedSquareIcon,
  ArrowsRightLeftIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  HeartIcon,
} from '@heroicons/react/24/outline'
import {
  HeartIcon as HeartIconSolid,
  ArrowPathRoundedSquareIcon as RepeatIconSolid,
  ArrowsRightLeftIcon as ShuffleIconSolid,
} from '@heroicons/react/24/solid'
import { useMusicContext } from '@/contexts/MusicContext'
import Image from 'next/image'

export default function MusicPlayer() {
  const {
    state,
    togglePlay,
    nextTrack,
    previousTrack,
    seekTo,
    setVolume,
    toggleShuffle,
    setRepeatMode,
    toggleLikeSong,
    isTrackLiked,
  } = useMusicContext()

  const [isDragging, setIsDragging] = useState(false)
  const [dragTime, setDragTime] = useState(0)
  const [showVolumeSlider, setShowVolumeSlider] = useState(false)

  const { currentTrack, isPlaying, currentTime, duration, volume, isShuffled, repeatMode } = state

  if (!currentTrack) return null

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newTime = percent * duration
    seekTo(newTime)
  }

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const newTime = percent * duration
    setDragTime(newTime)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true)
    handleProgressDrag(e)
  }

  const handleMouseUp = () => {
    if (isDragging) {
      seekTo(dragTime)
      setIsDragging(false)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
  }

  const handleRepeatClick = () => {
    const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one']
    const currentIndex = modes.indexOf(repeatMode)
    const nextIndex = (currentIndex + 1) % modes.length
    setRepeatMode(modes[nextIndex])
  }

  const progressPercent = duration > 0 ? ((isDragging ? dragTime : currentTime) / duration) * 100 : 0

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        seekTo(dragTime)
        setIsDragging(false)
      }
    }

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        // This would need the progress bar element reference to work properly
        // For now, we'll handle it in the component's mouse events
      }
    }

    document.addEventListener('mouseup', handleGlobalMouseUp)
    document.addEventListener('mousemove', handleGlobalMouseMove)

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp)
      document.removeEventListener('mousemove', handleGlobalMouseMove)
    }
  }, [isDragging, dragTime, seekTo])

  return (
    <div className="h-24 bg-gray-900 border-t border-gray-800 px-4 flex items-center justify-between">
      {/* Track Info */}
      <div className="flex items-center space-x-4 w-1/4 min-w-0">
        <div className="w-14 h-14 bg-gray-700 rounded-md overflow-hidden flex-shrink-0">
          <Image
            src={currentTrack.coverImage}
            alt={currentTrack.title}
            width={56}
            height={56}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-white text-sm font-medium truncate">
            {currentTrack.title}
          </div>
          <div className="text-gray-400 text-xs truncate">
            {currentTrack.artist}
          </div>
        </div>
        <button
          onClick={() => toggleLikeSong(currentTrack)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isTrackLiked(currentTrack) ? (
            <HeartIconSolid className="w-4 h-4 text-green-500" />
          ) : (
            <HeartIcon className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center space-y-2 w-2/4 max-w-md">
        {/* Control Buttons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleShuffle}
            className={`player-control ${
              isShuffled ? 'text-green-500' : 'text-gray-400 hover:text-white'
            }`}
          >
            {isShuffled ? (
              <ShuffleIconSolid className="w-4 h-4" />
            ) : (
              <ArrowsRightLeftIcon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={previousTrack}
            className="player-control text-gray-400 hover:text-white"
          >
            <BackwardIcon className="w-5 h-5" />
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <PauseIcon className="w-5 h-5 text-black ml-0.5" />
            ) : (
              <PlayIcon className="w-5 h-5 text-black ml-0.5" />
            )}
          </button>

          <button
            onClick={nextTrack}
            className="player-control text-gray-400 hover:text-white"
          >
            <ForwardIcon className="w-5 h-5" />
          </button>

          <button
            onClick={handleRepeatClick}
            className={`player-control ${
              repeatMode !== 'off' ? 'text-green-500' : 'text-gray-400 hover:text-white'
            }`}
          >
            {repeatMode !== 'off' ? (
              <RepeatIconSolid className="w-4 h-4" />
            ) : (
              <ArrowPathRoundedSquareIcon className="w-4 h-4" />
            )}
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full" />
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs text-gray-400 w-10 text-right">
            {formatTime(currentTime)}
          </span>
          <div
            className="progress-bar flex-1 group"
            onClick={handleProgressClick}
            onMouseDown={handleMouseDown}
            onMouseMove={handleProgressDrag}
            onMouseUp={handleMouseUp}
          >
            <div
              className="progress-fill group-hover:bg-green-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-2 w-1/4 justify-end">
        <div className="relative">
          <button
            onClick={() => setShowVolumeSlider(!showVolumeSlider)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {volume === 0 ? (
              <SpeakerXMarkIcon className="w-5 h-5" />
            ) : (
              <SpeakerWaveIcon className="w-5 h-5" />
            )}
          </button>
          {showVolumeSlider && (
            <div className="absolute bottom-full right-0 mb-2 p-2 bg-gray-800 rounded-md">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-20 h-1"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}