'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import HomeView from './views/HomeView'
import SearchView from './views/SearchView'
import LibraryView from './views/LibraryView'
import PlaylistView from './views/PlaylistView'
import AlbumView from './views/AlbumView'
import ArtistView from './views/ArtistView'
import LikedSongsView from './views/LikedSongsView'

interface MainContentProps {
  currentView: string
  setCurrentView: (view: string) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export default function MainContent({ 
  currentView, 
  setCurrentView, 
  searchQuery, 
  setSearchQuery 
}: MainContentProps) {
  const { state: musicState } = useMusicContext()
  const { state: playlistState } = usePlaylistContext()

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView setCurrentView={setCurrentView} />
      case 'search':
        return (
          <SearchView 
            searchQuery={searchQuery} 
            setSearchQuery={setSearchQuery}
            setCurrentView={setCurrentView}
          />
        )
      case 'library':
        return <LibraryView setCurrentView={setCurrentView} />
      case 'playlist':
        return (
          <PlaylistView 
            playlist={playlistState.currentPlaylist}
            setCurrentView={setCurrentView}
          />
        )
      case 'album':
        return <AlbumView setCurrentView={setCurrentView} />
      case 'artist':
        return <ArtistView setCurrentView={setCurrentView} />
      case 'liked-songs':
        return <LikedSongsView setCurrentView={setCurrentView} />
      default:
        return <HomeView setCurrentView={setCurrentView} />
    }
  }

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black overflow-y-auto">
      <div className="min-h-full">
        {renderView()}
      </div>
    </div>
  )
}