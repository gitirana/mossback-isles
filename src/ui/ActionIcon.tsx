import type { ReactNode } from 'react'
import type { ActionId } from '../core/interaction'
import { BasketIcon, CoinIcon } from './CropIcon'

interface ActionIconProps {
  action: ActionId
  size?: number
}

function Frame({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {children}
    </svg>
  )
}

function Talk({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path
        d="M5 4.5 H19 Q21 4.5 21 6.5 V14 Q21 16 19 16 H12.5 L8 20 V16 H5 Q3 16 3 14 V6.5 Q3 4.5 5 4.5 Z"
        fill="#E88A9C"
        stroke="#B8566A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8.2" cy="10.3" r="1.2" fill="#FAF3E6" />
      <circle cx="12" cy="10.3" r="1.2" fill="#FAF3E6" />
      <circle cx="15.8" cy="10.3" r="1.2" fill="#FAF3E6" />
    </Frame>
  )
}

function Sprout({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path d="M3.5 20 Q12 15.5 20.5 20 Z" fill="#A66C3E" stroke="#7B4D2A" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M12 17.5 V10" stroke="#5E7432" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M12 11 C7 11.4 5 8.6 4.8 5.4 C9 5.2 11.6 7 12 11 Z" fill="#718B3E" stroke="#5E7432" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M12 9.6 C12.4 6.4 14.6 4.4 19 4.6 C19.2 8 17 10.2 12 9.6 Z" fill="#A6A34D" stroke="#718B3E" strokeWidth="1.2" strokeLinejoin="round" />
    </Frame>
  )
}

function Drop({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path
        d="M12 3 C12 3 5.5 10.2 5.5 14.4 A6.5 6.5 0 0 0 18.5 14.4 C18.5 10.2 12 3 12 3 Z"
        fill="#3FB4B7"
        stroke="#176F83"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8.8 14.6 A3.4 3.4 0 0 0 11.6 18" stroke="#FAF3E6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

function Moon({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path
        d="M15.5 3.5 A9 9 0 1 0 20.5 15.5 A7.4 7.4 0 0 1 15.5 3.5 Z"
        fill="#F2C14E"
        stroke="#C48F2A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18.6 5.6 L19.2 7.2 L20.8 7.8 L19.2 8.4 L18.6 10 L18 8.4 L16.4 7.8 L18 7.2 Z" fill="#FFF1C4" />
    </Frame>
  )
}

function Gear({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <circle cx="12" cy="12" r="8.2" fill="none" stroke="#A66C3E" strokeWidth="3.4" strokeDasharray="3.2 3.2" />
      <circle cx="12" cy="12" r="6.4" fill="#D9B58C" stroke="#A66C3E" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.4" fill="#FAF3E6" stroke="#A66C3E" strokeWidth="1.4" />
    </Frame>
  )
}

function Note({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path d="M6 3.5 H15.5 L19.5 7.5 V20 Q19.5 20.5 19 20.5 H6 Q5.5 20.5 5.5 20 V4 Q5.5 3.5 6 3.5 Z" fill="#FFFBF2" stroke="#A66C3E" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M15.5 3.5 V7.5 H19.5" fill="#F1E4CB" stroke="#A66C3E" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8.5 11.5 H16.5 M8.5 14.5 H16.5 M8.5 17.5 H13.5" stroke="#CC7045" strokeWidth="1.4" strokeLinecap="round" />
    </Frame>
  )
}

function Lock({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path d="M8 10.5 V8 A4 4 0 0 1 16 8 V10.5" stroke="#A66C3E" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4" fill="#D9A06A" stroke="#A66C3E" strokeWidth="1.5" />
      <circle cx="12" cy="14.6" r="1.4" fill="#7B4D2A" />
      <path d="M12 15.5 V17.4" stroke="#7B4D2A" strokeWidth="1.4" strokeLinecap="round" />
    </Frame>
  )
}

function Arrow({ size }: { size: number }) {
  return (
    <Frame size={size}>
      <path d="M3.5 8.5 H13 V5 L20.5 12 L13 19 V15.5 H3.5 Z" fill="#D9B58C" stroke="#A66C3E" strokeWidth="1.5" strokeLinejoin="round" />
    </Frame>
  )
}

export function ActionIcon({ action, size = 18 }: ActionIconProps) {
  switch (action) {
    case 'talk':
      return <Talk size={size} />
    case 'plant':
      return <Sprout size={size} />
    case 'water':
      return <Drop size={size} />
    case 'harvest':
      return <BasketIcon size={size} />
    case 'sell':
      return <CoinIcon size={size} />
    case 'sleep':
      return <Moon size={size} />
    case 'rotateGate':
      return <Gear size={size} />
    case 'readNote':
      return <Note size={size} />
    case 'stallClosed':
      return <Lock size={size} />
    case 'sign':
      return <Arrow size={size} />
  }
}
