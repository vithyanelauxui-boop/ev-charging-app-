import React from 'react'
import HomeIconSrc from '../../Assets/ic_home.svg'
import ProfileIconSrc from '../../Assets/Profile.svg'

// Filled calendar-check icon (active Bookings state)
function BookingIconFilled() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      {/* Top bar (header) */}
      <path d="M3 6C3 4.895 3.895 4 5 4h14c1.105 0 2 .895 2 2v3H3V6z" fill="#111827"/>
      {/* Calendar body */}
      <path d="M3 9h18v11c0 1.105-.895 2-2 2H5c-1.105 0-2-.895-2-2V9z" fill="#111827"/>
      {/* Date pins above header */}
      <rect x="7" y="2" width="2" height="4" rx="1" fill="#111827"/>
      <rect x="15" y="2" width="2" height="4" rx="1" fill="#111827"/>
      {/* White checkmark */}
      <path d="M9 15l2.5 2.5L16.5 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}

// Outlined calendar-check icon (inactive Bookings state)
function BookingIconOutline() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 2V6M16 2V6M21 14V6C21 5.46957 20.7893 4.96086 20.4142 4.58579C20.0391 4.21071 19.5304 4 19 4H5C4.46957 4 3.96086 4.21071 3.58579 4.58579C3.21071 4.96086 3 5.46957 3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H13M3 10H21M16 20L18 22L22 18" stroke="#8A8A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const TABS = [
  { id: 'home',     label: 'Home',     src: HomeIconSrc },
  { id: 'bookings', label: 'Bookings', src: null },
  { id: 'profile',  label: 'Profile',  src: ProfileIconSrc },
]

export default function BottomTabBar({ activeTab, onTabChange }) {
  return (
    <div className="flex items-center justify-between w-full px-8 bg-white">
      {TABS.map(({ id, label, src }) => {
        const active = activeTab === id
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className="flex flex-col items-center gap-1.5 py-3 w-[74px] bg-white active:scale-95 transition-transform"
            style={{ fontFamily: 'Geist, sans-serif' }}
          >
            {id === 'bookings' ? (
              active ? <BookingIconFilled /> : <BookingIconOutline />
            ) : (
              <img
                src={src}
                alt={label}
                className="w-6 h-6 object-contain"
                style={{
                  filter: active ? 'brightness(0)' : 'brightness(0) opacity(0.4)',
                }}
              />
            )}
            <span
              className="text-[14px] font-medium leading-[16px]"
              style={{ color: active ? '#141414' : '#8a8a8a' }}
            >
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
