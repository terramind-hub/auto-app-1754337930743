'use client'

import { useState } from 'react'
import {
  PlayIcon,
  PauseIcon,
  HeartIcon,
  EllipsisHorizontalIcon,
  PencilIcon,
} from '@heroicons/react/24/outline'
import {
  HeartIcon as HeartIconSolid,
} from '@heroicons/react/24/solid'
import { Playlist } from '@/types/music'
import { useMusicContext } from '@/contexts/MusicContext'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import TrackList from '../TrackList'
import Image from 'next/image'

interface PlaylistViewProps {
  playlist: Playlist | null
  setCurrentView: (view: string) => void
}

export default function PlaylistView({ playlist, setCurrentView }: PlaylistViewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  
  const { state, playTrack, togglePlay } = useMusicContext()
  const { updatePlaylist, deletePlaylist } = usePlaylistContext()
  const { currentTrack, isPlaying } = state

  if (!playlist) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Playlist not found</h2>
        <button
          onClick={() => setCurrentView('home')}
          className="btn-spotify"
        >
          Go Home
        </button>
      </div>
    )
  }

  const isCurrentPlaylist = playlist.tracks.some(track => track.id === currentTrack?.id)
  const isPlaylistPlaying = isCurrentPlaylist && isPlaying

  const handlePlayPlaylist = () => {
    if (playlist.tracks.length === 0) return
    
    if (isCurrentPlaylist) {
      togglePlay()
    } else {
      playTrack(playlist.tracks[0], playlist.tracks)
    }
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editName.trim()) {
      updatePlaylist(playlist.id, {
        name: editName.trim(),
        description: editDescription.trim(),
      })
      setIsEditing(false)
    }
  }

  const handleEditStart = () => {
    setEditName(playlist.name)
    setEditDescription(playlist.description)
    setIsEditing(true)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this playlist?')) {
      deletePlaylist(playlist.id)
      setCurrentView('library')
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

  const totalDuration = playlist.tracks.reduce((acc, track) => acc + track.duration, 0)

  return (
    <div className="min-h-full">
      {/* Playlist Header */}
      <div className="bg-gradient-to-b from-purple-800 to-purple-900 p-8">
        <div className="flex items-end space-x-6">
          {/* Playlist Cover */}
          <div className="w-60 h-60 bg-gray-700 rounded-md overflow-hidden flex-shrink-0 shadow-2xl">
            <Image
              src={playlist.coverImage}
              alt={playlist.name}
              width={240}
              height={240}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Playlist Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white mb-2">PLAYLIST</p>
            
            {isEditing ? (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="text-6xl font-bold text-white bg-transparent border-b border-white focus:outline-none focus:border-green-500 w-full"
                  autoFocus
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Add an optional description"
                  className="text-gray-300 bg-transparent border-b border-gray-400 focus:outline-none focus:border-green-500 w-full resize-none"
                  rows={2}
                />
                <div className="flex space-x-4">
                  <button type="submit" className="btn-spotify text-sm">
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h1 className="text-6xl font-bold text-white mb-4 truncate">
                  {playlist.name}
                </h1>
                {playlist.description && (
                  <p className="text-gray-300 mb-4">{playlist.description}</p>
                )}
                <div className="flex items-center space-x-2 text-sm text-gray-300">
                  <span className="font-semibold">{playlist.createdBy}</span>
                  {playlist.tracks.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{playlist.tracks.length} songs</span>
                      <span>•</span>
                      <span>{formatDuration(totalDuration)}</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Playlist Controls */}
      <div className="bg-gradient-to-b from-purple-900 to-black p-8">
        <div className="flex items-center space-x-6">
          {playlist.tracks.length > 0 && (
            <button
              onClick={handlePlayPlaylist}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaylistPlaying ? (
                <PauseIcon className="w-7 h-7 text-black ml-0.5" />
              ) : (
                <PlayIcon className="w-7 h-7 text-black ml-0.5" />
              )}
            </button>
          )}
          
          {playlist.createdBy === 'You' && (
            <>
              <button
                onClick={handleEditStart}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <PencilIcon className="w-6 h-6" />
              </button>
              
              <button className="text-gray-400 hover:text-white transition-colors">
                <EllipsisHorizontalIcon className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Track List */}
      <div className="px-8 pb-8">
        {playlist.tracks.length > 0 ? (
          <TrackList tracks={playlist.tracks} showDateAdded={true} />
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Let's find something for your playlist
            </h3>
            <button
              onClick={() => setCurrentView('search')}
              className="btn-spotify"
            >
              Search for songs
            </button>
          </div>
        )}
      </div>

      {/* Delete Playlist Option (for user playlists) */}
      {playlist.createdBy === 'You' && (
        <div className="px-8 pb-8">
          <button
            onClick={handleDelete}
            className="text-red-400 hover:text-red-300 text-sm font-semibold"
          >
            Delete playlist
          </button>
        </div>
      )}
    </div>
  )
}