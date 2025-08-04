'use client'

import { useState } from 'react'
import { 
  MagnifyingGlassIcon,
  Bars3Icon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline'
import { useMusicContext } from '@/contexts/MusicContext'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import Image from 'next/image'

interface LibraryViewProps {
  setCurrentView: (view: string) => void
}

export default function LibraryView({ setCurrentView }: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [filter, setFilter] = useState<'all' | 'playlists' | 'artists' | 'albums'>('all')
  
  const { state: musicState } = useMusicContext()
  const { state: playlistState, setCurrentPlaylist } = usePlaylistContext()
  const { recentlyPlayed, likedSongs } = musicState
  const { playlists } = playlistState

  const handlePlaylistClick = (playlist: any) => {
    setCurrentPlaylist(playlist)
    setCurrentView('playlist')
  }

  const handleLikedSongsClick = () => {
    setCurrentView('liked-songs')
  }

  // Filter items based on search and filter type
  const filteredItems = [
    // Always include Liked Songs
    {
      id: 'liked-songs',
      type: 'liked-songs',
      name: 'Liked Songs',
      description: `${likedSongs.length} songs`,
      image: null,
      onClick: handleLikedSongsClick,
    },
    // Add playlists
    ...playlists.map(playlist => ({
      id: playlist.id,
      type: 'playlist',
      name: playlist.name,
      description: `${playlist.tracks.length} songs • ${playlist.createdBy}`,
      image: playlist.coverImage,
      onClick: () => handlePlaylistClick(playlist),
    })),
  ].filter(item => {
    // Filter by type
    if (filter === 'playlists' && item.type !== 'playlist' && item.type !== 'liked-songs') {
      return false
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      return item.name.toLowerCase().includes(searchQuery.toLowerCase())
    }
    
    return true
  })

  const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'playlists', label: 'Playlists' },
    { id: 'artists', label: 'Artists' },
    { id: 'albums', label: 'Albums' },
  ] as const

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Your Library</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'text-white bg-gray-700' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'text-white bg-gray-700' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Squares2X2Icon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search in Your Library"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
          />
        </div>
        
        <div className="flex space-x-2">
          {filterOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setFilter(option.id)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                filter === option.id
                  ? 'bg-white text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {filteredItems.length > 0 ? (
        viewMode === 'list' ? (
          /* List View */
          <div className="space-y-2">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={item.onClick}
                className="flex items-center space-x-3 p-2 rounded-md hover:bg-white hover:bg-opacity-10 transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 bg-gray-700 rounded-md overflow-hidden flex-shrink-0">
                  {item.type === 'liked-songs' ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-700 to-blue-300 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </div>
                  ) : (
                    <Image
                      src={item.image || '/images/playlist-default.jpg'}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium truncate">{item.name}</div>
                  <div className="text-gray-400 text-sm truncate">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-auto-fit gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={item.onClick}
                className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer group"
              >
                <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden mb-4">
                  {item.type === 'liked-songs' ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-700 to-blue-300 flex items-center justify-center">
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </div>
                  ) : (
                    <Image
                      src={item.image || '/images/playlist-default.jpg'}
                      alt={item.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <h3 className="text-white font-semibold mb-2 truncate">{item.name}</h3>
                <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="text-center py-16">
          <h3 className="text-xl font-semibold text-white mb-2">
            {searchQuery ? `No results for "${searchQuery}"` : 'Your library is empty'}
          </h3>
          <p className="text-gray-400 mb-6">
            {searchQuery 
              ? 'Try searching for something else.'
              : 'Create your first playlist or like some songs to get started.'
            }
          </p>
          {!searchQuery && (
            <button
              onClick={() => setCurrentView('search')}
              className="btn-spotify"
            >
              Find music
            </button>
          )}
        </div>
      )}
    </div>
  )
}