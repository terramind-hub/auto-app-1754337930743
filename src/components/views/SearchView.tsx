'use client'

import { useState, useEffect } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useMusicContext } from '@/contexts/MusicContext'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import { Track, Album, Artist, Playlist, SearchResults } from '@/types/music'
import TrackList from '../TrackList'
import Image from 'next/image'

interface SearchViewProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  setCurrentView: (view: string) => void
}

export default function SearchView({ searchQuery, setSearchQuery, setCurrentView }: SearchViewProps) {
  const [searchResults, setSearchResults] = useState<SearchResults>({
    tracks: [],
    albums: [],
    artists: [],
    playlists: [],
  })
  const [activeTab, setActiveTab] = useState<'all' | 'tracks' | 'albums' | 'artists' | 'playlists'>('all')
  
  const { state: musicState, playTrack } = useMusicContext()
  const { state: playlistState, setCurrentPlaylist } = usePlaylistContext()
  const { tracks, albums, artists } = musicState
  const { playlists } = playlistState

  // Browse categories when no search query
  const browseCategories = [
    { id: '1', name: 'Pop', color: 'bg-pink-500', image: '/images/pop.jpg' },
    { id: '2', name: 'Hip-Hop', color: 'bg-orange-500', image: '/images/hiphop.jpg' },
    { id: '3', name: 'Rock', color: 'bg-red-500', image: '/images/rock.jpg' },
    { id: '4', name: 'R&B', color: 'bg-purple-500', image: '/images/rnb.jpg' },
    { id: '5', name: 'Indie', color: 'bg-blue-500', image: '/images/indie.jpg' },
    { id: '6', name: 'Electronic', color: 'bg-green-500', image: '/images/electronic.jpg' },
    { id: '7', name: 'Jazz', color: 'bg-yellow-500', image: '/images/jazz.jpg' },
    { id: '8', name: 'Classical', color: 'bg-indigo-500', image: '/images/classical.jpg' },
  ]

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({
        tracks: [],
        albums: [],
        artists: [],
        playlists: [],
      })
      return
    }

    const query = searchQuery.toLowerCase()
    
    const filteredTracks = tracks.filter(
      track =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query)
    )

    const filteredAlbums = albums.filter(
      album =>
        album.title.toLowerCase().includes(query) ||
        album.artist.toLowerCase().includes(query)
    )

    const filteredArtists = artists.filter(
      artist => artist.name.toLowerCase().includes(query)
    )

    const filteredPlaylists = playlists.filter(
      playlist =>
        playlist.name.toLowerCase().includes(query) ||
        playlist.description.toLowerCase().includes(query)
    )

    setSearchResults({
      tracks: filteredTracks,
      albums: filteredAlbums,
      artists: filteredArtists,
      playlists: filteredPlaylists,
    })
  }, [searchQuery, tracks, albums, artists, playlists])

  const handlePlaylistClick = (playlist: Playlist) => {
    setCurrentPlaylist(playlist)
    setCurrentView('playlist')
  }

  const handleAlbumClick = (album: Album) => {
    if (album.tracks && album.tracks.length > 0) {
      playTrack(album.tracks[0], album.tracks)
    }
  }

  const handleArtistClick = (artist: Artist) => {
    // For now, play the first top track
    if (artist.topTracks && artist.topTracks.length > 0) {
      playTrack(artist.topTracks[0], artist.topTracks)
    }
  }

  const hasResults = searchResults.tracks.length > 0 || 
                   searchResults.albums.length > 0 || 
                   searchResults.artists.length > 0 || 
                   searchResults.playlists.length > 0

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'tracks', label: 'Songs' },
    { id: 'albums', label: 'Albums' },
    { id: 'artists', label: 'Artists' },
    { id: 'playlists', label: 'Playlists' },
  ] as const

  return (
    <div className="p-8">
      {/* Search Header */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="What do you want to listen to?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white text-black rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            autoFocus
          />
        </div>
      </div>

      {!searchQuery.trim() ? (
        /* Browse Categories */
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {browseCategories.map((category) => (
              <div
                key={category.id}
                className={`${category.color} rounded-lg p-4 h-32 relative overflow-hidden cursor-pointer hover:scale-105 transition-transform`}
              >
                <h3 className="text-white text-xl font-bold">{category.name}</h3>
                <div className="absolute -right-4 -bottom-2 w-20 h-20 bg-black bg-opacity-20 rounded-lg transform rotate-12" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Search Results */
        <div>
          {hasResults ? (
            <>
              {/* Search Tabs */}
              <div className="flex space-x-6 mb-6 border-b border-gray-800">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2 px-1 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'text-white border-b-2 border-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Results Content */}
              <div className="space-y-8">
                {(activeTab === 'all' || activeTab === 'tracks') && searchResults.tracks.length > 0 && (
                  <section>
                    {activeTab === 'all' && (
                      <h3 className="text-xl font-bold text-white mb-4">Songs</h3>
                    )}
                    <TrackList 
                      tracks={activeTab === 'all' ? searchResults.tracks.slice(0, 5) : searchResults.tracks}
                      showHeader={activeTab !== 'all'}
                    />
                    {activeTab === 'all' && searchResults.tracks.length > 5 && (
                      <button
                        onClick={() => setActiveTab('tracks')}
                        className="text-gray-400 hover:text-white text-sm font-semibold mt-4"
                      >
                        Show all songs
                      </button>
                    )}
                  </section>
                )}

                {(activeTab === 'all' || activeTab === 'artists') && searchResults.artists.length > 0 && (
                  <section>
                    {activeTab === 'all' && (
                      <h3 className="text-xl font-bold text-white mb-4">Artists</h3>
                    )}
                    <div className="grid grid-auto-fit gap-6">
                      {(activeTab === 'all' ? searchResults.artists.slice(0, 5) : searchResults.artists).map((artist) => (
                        <div
                          key={artist.id}
                          onClick={() => handleArtistClick(artist)}
                          className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer"
                        >
                          <div className="w-full aspect-square bg-gray-700 rounded-full overflow-hidden mb-4">
                            <Image
                              src={artist.image}
                              alt={artist.name}
                              width={200}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <h4 className="text-white font-semibold mb-1 truncate">{artist.name}</h4>
                          <p className="text-gray-400 text-sm">Artist</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(activeTab === 'all' || activeTab === 'albums') && searchResults.albums.length > 0 && (
                  <section>
                    {activeTab === 'all' && (
                      <h3 className="text-xl font-bold text-white mb-4">Albums</h3>
                    )}
                    <div className="grid grid-auto-fit gap-6">
                      {(activeTab === 'all' ? searchResults.albums.slice(0, 5) : searchResults.albums).map((album) => (
                        <div
                          key={album.id}
                          onClick={() => handleAlbumClick(album)}
                          className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer"
                        >
                          <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden mb-4">
                            <Image
                              src={album.coverImage}
                              alt={album.title}
                              width={200}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <h4 className="text-white font-semibold mb-1 truncate">{album.title}</h4>
                          <p className="text-gray-400 text-sm truncate">{album.artist}</p>
                          <p className="text-gray-500 text-xs mt-1">
                            {new Date(album.releaseDate).getFullYear()} • Album
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(activeTab === 'all' || activeTab === 'playlists') && searchResults.playlists.length > 0 && (
                  <section>
                    {activeTab === 'all' && (
                      <h3 className="text-xl font-bold text-white mb-4">Playlists</h3>
                    )}
                    <div className="grid grid-auto-fit gap-6">
                      {(activeTab === 'all' ? searchResults.playlists.slice(0, 5) : searchResults.playlists).map((playlist) => (
                        <div
                          key={playlist.id}
                          onClick={() => handlePlaylistClick(playlist)}
                          className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer"
                        >
                          <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden mb-4">
                            <Image
                              src={playlist.coverImage}
                              alt={playlist.name}
                              width={200}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <h4 className="text-white font-semibold mb-1 truncate">{playlist.name}</h4>
                          <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </>
          ) : (
            /* No Results */
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-white mb-2">
                No results found for "{searchQuery}"
              </h3>
              <p className="text-gray-400">
                Please make sure your words are spelled correctly or use less or different keywords.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}