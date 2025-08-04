'use client'

import {
  PlayIcon,
  PauseIcon,
  UserPlusIcon,
  EllipsisHorizontalIcon,
} from '@heroicons/react/24/outline'
import { Artist } from '@/types/music'
import { useMusicContext } from '@/contexts/MusicContext'
import TrackList from '../TrackList'
import Image from 'next/image'

interface ArtistViewProps {
  setCurrentView: (view: string) => void
}

export default function ArtistView({ setCurrentView }: ArtistViewProps) {
  // This is a placeholder component since we don't have artist routing implemented
  // In a real app, you'd get the artist ID from the URL and fetch the artist data
  
  const { state, playTrack, togglePlay } = useMusicContext()
  const { artists } = state
  
  // For demo purposes, we'll show the first artist
  const artist = artists[0]
  
  if (!artist) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Artist not found</h2>
        <button
          onClick={() => setCurrentView('home')}
          className="btn-spotify"
        >
          Go Home
        </button>
      </div>
    )
  }

  const isCurrentArtist = artist.topTracks.some(track => track.id === state.currentTrack?.id)
  const isArtistPlaying = isCurrentArtist && state.isPlaying

  const handlePlayArtist = () => {
    if (artist.topTracks.length === 0) return
    
    if (isCurrentArtist) {
      togglePlay()
    } else {
      playTrack(artist.topTracks[0], artist.topTracks)
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <div className="min-h-full">
      {/* Artist Header */}
      <div className="bg-gradient-to-b from-blue-800 to-blue-900 p-8">
        <div className="flex items-end space-x-6">
          {/* Artist Image */}
          <div className="w-60 h-60 bg-gray-700 rounded-full overflow-hidden flex-shrink-0 shadow-2xl">
            <Image
              src={artist.image}
              alt={artist.name}
              width={240}
              height={240}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Artist Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white mb-2">ARTIST</p>
            <h1 className="text-6xl font-bold text-white mb-4 truncate">
              {artist.name}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <span>{formatNumber(artist.followers)} followers</span>
              {artist.monthlyListeners && (
                <>
                  <span>•</span>
                  <span>{formatNumber(artist.monthlyListeners)} monthly listeners</span>
                </>
              )}
            </div>
            {artist.bio && (
              <p className="text-gray-300 mt-4 max-w-2xl">{artist.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Artist Controls */}
      <div className="bg-gradient-to-b from-blue-900 to-black p-8">
        <div className="flex items-center space-x-6">
          {artist.topTracks.length > 0 && (
            <button
              onClick={handlePlayArtist}
              className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isArtistPlaying ? (
                <PauseIcon className="w-7 h-7 text-black ml-0.5" />
              ) : (
                <PlayIcon className="w-7 h-7 text-black ml-0.5" />
              )}
            </button>
          )}
          
          <button className="btn-secondary">
            <UserPlusIcon className="w-5 h-5 mr-2" />
            Follow
          </button>
          
          <button className="text-gray-400 hover:text-white transition-colors">
            <EllipsisHorizontalIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-8 pb-8 space-y-12">
        {/* Popular Tracks */}
        {artist.topTracks.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Popular</h2>
            <TrackList 
              tracks={artist.topTracks.slice(0, 5)} 
              showHeader={false}
              showAlbum={true}
              showIndex={true}
            />
          </section>
        )}

        {/* Albums */}
        {artist.albums.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Albums</h2>
              <button className="text-gray-400 hover:text-white text-sm font-semibold">
                Show all
              </button>
            </div>
            <div className="grid grid-auto-fit gap-6">
              {artist.albums.slice(0, 6).map((album) => (
                <div
                  key={album.id}
                  className="bg-gray-800 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 cursor-pointer group"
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
                  <h3 className="text-white font-semibold mb-1 truncate">{album.title}</h3>
                  <p className="text-gray-400 text-sm">
                    {new Date(album.releaseDate).getFullYear()} • {album.genre}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* About */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">About</h2>
          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6">
            <div className="flex items-start space-x-6">
              <div className="w-32 h-32 bg-gray-700 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="text-4xl font-bold text-white mb-2">
                  {formatNumber(artist.monthlyListeners || 0)}
                </div>
                <div className="text-gray-400 mb-4">monthly listeners</div>
                {artist.bio && (
                  <p className="text-gray-300 leading-relaxed">{artist.bio}</p>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                  {artist.genres.map((genre) => (
                    <span
                      key={genre}
                      className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}