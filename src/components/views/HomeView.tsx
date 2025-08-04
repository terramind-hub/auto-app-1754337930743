'use client'

import { useMusicContext } from '@/contexts/MusicContext'
import { usePlaylistContext } from '@/contexts/PlaylistContext'
import { featuredPlaylists, newReleases } from '@/data/mockData'
import Image from 'next/image'

interface HomeViewProps {
  setCurrentView: (view: string) => void
}

export default function HomeView({ setCurrentView }: HomeViewProps) {
  const { state: musicState, playTrack } = useMusicContext()
  const { setCurrentPlaylist } = usePlaylistContext()
  const { recentlyPlayed } = musicState

  const handlePlaylistClick = (playlist: any) => {
    setCurrentPlaylist(playlist)
    setCurrentView('playlist')
  }

  const handleAlbumClick = (album: any) => {
    // For now, we'll just play the first track of the album
    if (album.tracks && album.tracks.length > 0) {
      playTrack(album.tracks[0], album.tracks)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">{getGreeting()}</h1>
        
        {/* Quick Access Grid */}
        {recentlyPlayed.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {recentlyPlayed.slice(0, 6).map((track) => (
              <button
                key={track.id}
                onClick={() => playTrack(track)}
                className="flex items-center bg-white bg-opacity-10 rounded-md hover:bg-opacity-20 transition-all duration-200 group"
              >
                <div className="w-16 h-16 bg-gray-700 rounded-l-md overflow-hidden flex-shrink-0">
                  <Image
                    src={track.coverImage}
                    alt={track.title}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 px-4 text-left">
                  <div className="text-white font-semibold truncate">{track.title}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Featured Playlists */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Featured Playlists</h2>
          <button className="text-gray-400 hover:text-white text-sm font-semibold">
            Show all
          </button>
        </div>
        <div className="grid grid-auto-fit gap-6">
          {featuredPlaylists.map((playlist) => (
            <div
              key={playlist.id}
              onClick={() => handlePlaylistClick(playlist)}
              className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer group"
            >
              <div className="relative mb-4">
                <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden">
                  <Image
                    src={playlist.coverImage}
                    alt={playlist.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-white font-semibold mb-2 truncate">{playlist.name}</h3>
              <p className="text-gray-400 text-sm line-clamp-2">{playlist.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">New Releases</h2>
          <button className="text-gray-400 hover:text-white text-sm font-semibold">
            Show all
          </button>
        </div>
        <div className="grid grid-auto-fit gap-6">
          {newReleases.map((album) => (
            <div
              key={album.id}
              onClick={() => handleAlbumClick(album)}
              className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer group"
            >
              <div className="relative mb-4">
                <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden">
                  <Image
                    src={album.coverImage}
                    alt={album.title}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-white font-semibold mb-1 truncate">{album.title}</h3>
              <p className="text-gray-400 text-sm truncate">{album.artist}</p>
              <p className="text-gray-500 text-xs mt-1">
                {new Date(album.releaseDate).getFullYear()}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Played */}
      {recentlyPlayed.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recently Played</h2>
            <button className="text-gray-400 hover:text-white text-sm font-semibold">
              Show all
            </button>
          </div>
          <div className="grid grid-auto-fit gap-6">
            {recentlyPlayed.slice(0, 8).map((track) => (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer group"
              >
                <div className="relative mb-4">
                  <div className="w-full aspect-square bg-gray-700 rounded-md overflow-hidden">
                    <Image
                      src={track.coverImage}
                      alt={track.title}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-1 truncate">{track.title}</h3>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}