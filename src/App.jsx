import React, { useState, useEffect, useRef } from 'react'
import HomeScreen from './screens/HomeScreen'
import BookingsScreen from './screens/BookingsScreen'
import ConfirmBookingScreen from './screens/ConfirmBookingScreen'
import ComingSoon from './screens/ComingSoon'
import BottomTabBar from './components/BottomTabBar'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [activeScreen, setActiveScreen] = useState(null) // null | 'confirm-booking'
  const [opacity, setOpacity] = useState(1)
  const pendingTab = useRef(null)
  const pendingScreen = useRef(null)

  const hideChrome = !!activeScreen

  // Fade out → swap → fade in
  const switchTab = (tab) => {
    if (tab === activeTab) return
    pendingTab.current = tab
    setOpacity(0)
  }

  const switchScreen = (screen) => {
    pendingScreen.current = screen
    setOpacity(0)
  }

  useEffect(() => {
    if (opacity !== 0) return
    const t = setTimeout(() => {
      if (pendingTab.current !== null) {
        setActiveTab(pendingTab.current)
        pendingTab.current = null
      }
      if (pendingScreen.current !== undefined) {
        setActiveScreen(pendingScreen.current)
        pendingScreen.current = undefined
      }
      setOpacity(1)
    }, 120)
    return () => clearTimeout(t)
  }, [opacity])

  const renderScreen = () => {
    if (activeScreen === 'confirm-booking') {
      return (
        <ConfirmBookingScreen
          onBack={() => switchScreen(null)}
          onViewBooking={() => { pendingTab.current = 'bookings'; switchScreen(null) }}
          onBackToHome={() => { pendingTab.current = 'home'; switchScreen(null) }}
        />
      )
    }
    switch (activeTab) {
      case 'home':     return <HomeScreen />
      case 'bookings': return (
        <BookingsScreen
          onBack={() => switchTab('home')}
          onBookSlot={() => switchScreen('confirm-booking')}
        />
      )
      case 'profile':  return <ComingSoon title="Profile" />
      default:         return <HomeScreen />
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
        {/* Screen area — fixed size, no jumping */}
        <div
          className="flex-1 relative overflow-hidden min-h-0"
          style={{ opacity, transition: 'opacity 0.15s ease-in-out' }}
        >
          {renderScreen()}
        </div>

        {/* Tab bar — hidden on full-screen sub-screens */}
        {!hideChrome && (
          <>
            <div
              className="shrink-0 bg-white"
              style={{ boxShadow: '0 -6px 16px rgba(20,20,20,0.12)' }}
            >
              <BottomTabBar activeTab={activeTab} onTabChange={switchTab} />
            </div>
            {/* iOS home indicator */}
            <div className="shrink-0 flex justify-center items-center bg-white" style={{ height: 34 }}>
              <div className="w-[134px] h-[5px] rounded-full bg-[#141414]" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
