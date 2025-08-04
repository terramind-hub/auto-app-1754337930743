'use client'

import { useState } from 'react'
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  BuildingLibraryIcon,
  PlusIcon,
  HeartIcon,
  MusicalNoteIcon
} from '@heroicons/react/24/outline'
import { 
  HomeIcon as HomeIconSolid, 
  MagnifyingGlassIcon as MagnifyingGlassIconSolid, 
  BuildingLibraryIcon as BuildingLibraryIconSolid,
  HeartIcon as HeartIconSolid
} from '@heroicons/react/24/solid'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import { useMusicContext } from '@/contexts/MusicContext'
import CreatePlaylistModal from './CreatePlaylistModal'

interface SidebarProps {
  currentView: string
  setCurrentView: (view: string) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function Sidebar({ currentView, setCurrentView, searchQuery, setSearchQuery }: SidebarProps) {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const { state: playlistState, setCurrentPlaylist } = usePlaylistContext()
  const { state: musicState } = useMusicContext()

  const handlePlaylistClick = (playlist: any) => {
    setCurrentPlaylist(playlist)
    setCurrentView('playlist')
  }

  const handleLikedSongsClick = () => {
    setCurrentView('liked-songs')
  }

  return (
    <>
      <div className="w-64 bg-black h-full flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <div className="flex items-center space-x-2">
            <MusicalNoteIcon className="w-8 h-8 text-green-500" />
            <span className="text-white text-xl font-bold">Spotify</span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="px-6 space-y-2">
          <button
            onClick={() => setCurrentView('home')}
            className={`flex items-center space-x-4 w-full p-2 rounded-md transition-colors ${
              currentView === 'home'
                ? 'text-white bg-gray-800'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {currentView === 'home' ? (
              <HomeIconSolid className="w-6 h-6" />
            ) : (
              <HomeIcon className="w-6 h-6" />
            )}
            <span className="font-semibold">Home</span>
          </button>

          <button
            onClick={() => setCurrentView('search')}
            className={`flex items-center space-x-4 w-full p-2 rounded-md transition-colors ${
              currentView === 'search'
                ? 'text-white bg-gray-800'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {currentView === 'search' ? (
              <MagnifyingGlassIconSolid className="w-6 h-6" />
            ) : (
              <MagnifyingGlassIcon className="w-6 h-6" />
            )}
            <span className="font-semibold">Search</span>
          </button>

          <button
            onClick={() => setCurrentView('library')}
            className={`flex items-center space-x-4 w-full p-2 rounded-md transition-colors ${
              currentView === 'library'
                ? 'text-white bg-gray-800'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {currentView === 'library' ? (
              <BuildingLibraryIconSolid className="w-6 h-6" />
            ) : (
              <BuildingLibraryIcon className="w-6 h-6" />
            )}
            <span className="font-semibold">Your Library</span>
          </button>
        </nav>

        {/* Divider */}
        <div className="mx-6 my-4 border-t border-gray-800" />

        {/* Playlist Actions */}
        <div className="px-6 space-y-2">
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-4 w-full p-2 text-gray-400 hover:text-white transition-colors"
          >
            <div className="w-6 h-6 bg-gray-600 rounded-sm flex items-center justify-center">
              <PlusIcon className="w-4 h-4" />
            </div>
            <span className="font-semibold">Create Playlist</span>
          </button>

          <button
            onClick={handleLikedSongsClick}
            className={`flex items-center space-x-4 w-full p-2 rounded-md transition-colors ${
              currentView === 'liked-songs'
                ? 'text-white bg-gray-800'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className="w-6 h-6 bg-gradient-to-br from-purple-700 to-blue-300 rounded-sm flex items-center justify-center">
              {currentView === 'liked-songs' ? (
                <HeartIconSolid className="w-4 h-4 text-white" />
              ) : (
                <HeartIcon className="w-4 h-4 text-white" />
              )}
            </div>
            <span className="font-semibold">Liked Songs</span>
          </button>
        </div>

        {/* Divider */}
        <div className="mx-6 my-4 border-t border-gray-800" />

        {/* Playlists */}
        <div className="flex-1 overflow-y-auto px-6">
          <div className="space-y-1">
            {playlistState.playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => handlePlaylistClick(playlist)}
                className={`block w-full text-left p-2 rounded-md transition-colors ${
                  currentView === 'playlist' && playlistState.currentPlaylist?.id === playlist.id
                    ? 'text-white bg-gray-800'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className="truncate font-medium">{playlist.name}</div>
                <div className="text-sm text-gray-500 truncate">
                  {playlist.createdBy === 'You' ? 'Playlist' : `By ${playlist.createdBy}`} • {playlist.tracks.length} songs
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Create Playlist Modal */}
      {showCreateModal && (
        <CreatePlaylistModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </>
  )
}