import React, { useState } from 'react'
import HomeScreen from './screens/HomeScreen'
import BookingsScreen from './screens/BookingsScreen'
import ComingSoon from './screens/ComingSoon'
import BottomTabBar from './components/BottomTabBar'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen />
      case 'bookings': return <BookingsScreen onBack={() => setActiveTab('home')} />
      case 'profile': return <ComingSoon title="Profile" />
      default: return <HomeScreen />
    }
  }

  return (
    /* Outer shell: centers the 390px frame on desktop, fills on mobile */
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#1a1a2e' }}>
      <div
        className="flex flex-col overflow-hidden bg-white"
        style={{
          width: 390,
          height: '100dvh',
          maxHeight: 844,
          minHeight: 600,
          boxShadow: '0 0 80px rgba(0,0,0,0.5)',
        }}
      >
        {/* Screen area grows to fill */}
        <div className="flex-1 relative overflow-hidden min-h-0">
          {renderScreen()}
        </div>

        {/* Tab bar */}
        <div
          className="shrink-0 bg-white"
          style={{ boxShadow: '0 -6px 16px rgba(20,20,20,0.12)' }}
        >
          <BottomTabBar activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* iOS home indicator */}
        <div className="shrink-0 flex justify-center items-center bg-white" style={{ height: 34 }}>
          <div className="w-[134px] h-[5px] rounded-full bg-[#141414]" />
        </div>
      </div>
    </div>
  )
}
