'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import MainContent from '@/components/MainContent'
import MusicPlayer from '@/components/MusicPlayer'
import { useMusicContext } from '@/contexts/MusicContext'

export default function Home() {
  const [currentView, setCurrentView] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const { currentTrack } = useMusicContext()

  return (
    <div className="h-screen flex flex-col bg-black">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <MainContent 
          currentView={currentView}
          setCurrentView={setCurrentView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>
      {currentTrack && (
        <div className="h-24 border-t border-gray-800">
          <MusicPlayer />
        </div>
      )}
    </div>
  )
}