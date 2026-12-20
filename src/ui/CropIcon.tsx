import type { ReactNode } from 'react'

interface IconProps {
  size?: number
}

interface FrameProps extends IconProps {
  viewBox?: string
  children: ReactNode
}

export function Frame({ size = 28, viewBox = '0 0 32 32', children }: FrameProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {children}
    </svg>
  )
}

function TomateCereja({ size }: IconProps) {
  return (
    <Frame size={size}>
      <circle cx="16" cy="18.5" r="10" fill="#E8625A" stroke="#B8433F" strokeWidth="1.6" />
      <ellipse cx="11.8" cy="14.6" rx="3.2" ry="1.9" fill="#FAF3E6" opacity="0.6" transform="rotate(-32 11.8 14.6)" />
      <rect x="15.2" y="5" width="1.7" height="5" rx="0.85" fill="#718B3E" />
      <ellipse cx="11.6" cy="10.4" rx="4" ry="1.9" fill="#718B3E" transform="rotate(-18 11.6 10.4)" />
      <ellipse cx="20.4" cy="10.4" rx="4" ry="1.9" fill="#A6A34D" transform="rotate(18 20.4 10.4)" />
    </Frame>
  )
}

function Manjericao({ size }: IconProps) {
  return (
    <Frame size={size}>
      <path d="M16 29 V9" stroke="#5E7432" strokeWidth="2" strokeLinecap="round" fill="none" />
      <ellipse cx="10.4" cy="23" rx="5.4" ry="2.9" fill="#718B3E" stroke="#5E7432" strokeWidth="1" transform="rotate(-32 10.4 23)" />
      <ellipse cx="21.6" cy="23" rx="5.4" ry="2.9" fill="#A6A34D" stroke="#718B3E" strokeWidth="1" transform="rotate(32 21.6 23)" />
      <ellipse cx="11" cy="15.6" rx="5" ry="2.7" fill="#A6A34D" stroke="#718B3E" strokeWidth="1" transform="rotate(-32 11 15.6)" />
      <ellipse cx="21" cy="15.6" rx="5" ry="2.7" fill="#718B3E" stroke="#5E7432" strokeWidth="1" transform="rotate(32 21 15.6)" />
      <ellipse cx="16" cy="8" rx="2.9" ry="4.4" fill="#718B3E" stroke="#5E7432" strokeWidth="1" />
    </Frame>
  )
}

function Morango({ size }: IconProps) {
  return (
    <Frame size={size}>
      <path
        d="M16 28.5 C7.2 22 5.6 12.6 11 11 C13.4 10.3 14.8 11.2 16 11.8 C17.2 11.2 18.6 10.3 21 11 C26.4 12.6 24.8 22 16 28.5 Z"
        fill="#E8707E"
        stroke="#B84E5E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <g fill="#FAF3E6">
        <ellipse cx="12.4" cy="16" rx="0.9" ry="1.4" />
        <ellipse cx="19.6" cy="16" rx="0.9" ry="1.4" />
        <ellipse cx="16" cy="18.4" rx="0.9" ry="1.4" />
        <ellipse cx="12.8" cy="21.4" rx="0.9" ry="1.4" />
        <ellipse cx="19.2" cy="21.4" rx="0.9" ry="1.4" />
        <ellipse cx="16" cy="24.2" rx="0.9" ry="1.3" />
      </g>
      <ellipse cx="11.8" cy="10.2" rx="4.2" ry="2" fill="#718B3E" transform="rotate(-20 11.8 10.2)" />
      <ellipse cx="20.2" cy="10.2" rx="4.2" ry="2" fill="#A6A34D" transform="rotate(20 20.2 10.2)" />
      <ellipse cx="16" cy="9.6" rx="2" ry="3" fill="#718B3E" />
      <rect x="15.3" y="4.6" width="1.5" height="3.6" rx="0.75" fill="#5E7432" />
    </Frame>
  )
}

function Lavanda({ size }: IconProps) {
  return (
    <Frame size={size}>
      <path d="M16 29 C16 22 16 16 16 7" stroke="#718B3E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M16 26 C12 24 10.5 22 10 19.5" stroke="#718B3E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M16 26 C20 24 21.5 22 22 19.5" stroke="#718B3E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <g stroke="#7A5CA8" strokeWidth="0.9">
        <ellipse cx="16" cy="6" rx="2.2" ry="3" fill="#9B7EC2" />
        <ellipse cx="13.2" cy="10" rx="2.5" ry="2.9" fill="#B79BDD" />
        <ellipse cx="18.8" cy="10" rx="2.5" ry="2.9" fill="#9B7EC2" />
        <ellipse cx="12.8" cy="14.6" rx="2.6" ry="2.9" fill="#9B7EC2" />
        <ellipse cx="19.2" cy="14.6" rx="2.6" ry="2.9" fill="#B79BDD" />
        <ellipse cx="12.4" cy="19" rx="2.5" ry="2.7" fill="#B79BDD" />
        <ellipse cx="19.6" cy="19" rx="2.5" ry="2.7" fill="#9B7EC2" />
      </g>
    </Frame>
  )
}

function FallbackSeed({ size }: IconProps) {
  return (
    <Frame size={size}>
      <ellipse cx="16" cy="17" rx="7" ry="9" fill="#D9B58C" stroke="#A66C3E" strokeWidth="1.6" />
    </Frame>
  )
}

interface CropIconProps extends IconProps {
  id: string
}

export function CropIcon({ id, size }: CropIconProps) {
  switch (id) {
    case 'tomate_cereja':
      return <TomateCereja size={size} />
    case 'manjericao':
      return <Manjericao size={size} />
    case 'morango':
      return <Morango size={size} />
    case 'lavanda':
      return <Lavanda size={size} />
    default:
      return <FallbackSeed size={size} />
  }
}

export function CoinIcon({ size = 16 }: IconProps) {
  return (
    <Frame size={size}>
      <circle cx="16" cy="16" r="12.5" fill="#F2C14E" stroke="#B9812E" strokeWidth="2" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="#D49A34" strokeWidth="1.8" />
      <path d="M11.6 11.2 A7 7 0 0 1 17 9.2" stroke="#FFF1C4" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

export function SunIcon({ size = 16 }: IconProps) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <Frame size={size}>
      {rays.map((angle) => (
        <line
          key={angle}
          x1="16"
          y1="3.4"
          x2="16"
          y2="7"
          stroke="#F0A93A"
          strokeWidth="2.6"
          strokeLinecap="round"
          transform={`rotate(${angle} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="7" fill="#F7C65A" stroke="#E09A2E" strokeWidth="1.6" />
    </Frame>
  )
}

export function BasketIcon({ size = 16 }: IconProps) {
  return (
    <Frame size={size}>
      <path d="M9.5 14 C9.5 4.5 22.5 4.5 22.5 14" stroke="#A66C3E" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path
        d="M4.5 14 H27.5 L24.6 26 Q24.2 27.8 22.4 27.8 H9.6 Q7.8 27.8 7.4 26 Z"
        fill="#D9A06A"
        stroke="#A66C3E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8.4 19 H23.6 M9.2 23.2 H22.8" stroke="#A66C3E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12.5 14.6 L13.6 27 M19.5 14.6 L18.4 27" stroke="#A66C3E" strokeWidth="1.2" strokeLinecap="round" />
    </Frame>
  )
}
