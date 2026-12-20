import { Frame } from './CropIcon'

interface IconProps {
  size?: number
}

function VasoTerracota({ size }: IconProps) {
  return (
    <Frame size={size}>
      <ellipse cx="11.6" cy="9.6" rx="4.6" ry="2.2" fill="#718B3E" stroke="#5E7432" strokeWidth="1.1" transform="rotate(-28 11.6 9.6)" />
      <ellipse cx="20.4" cy="9.6" rx="4.6" ry="2.2" fill="#A6A34D" stroke="#718B3E" strokeWidth="1.1" transform="rotate(28 20.4 9.6)" />
      <ellipse cx="16" cy="8.2" rx="2.8" ry="4.6" fill="#718B3E" stroke="#5E7432" strokeWidth="1.1" />
      <path d="M9.6 16.4 H22.4 L20.6 27.6 Q20.4 28.8 19.2 28.8 H12.8 Q11.6 28.8 11.4 27.6 Z" fill="#CC7045" stroke="#9A4F2A" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="7.6" y="13" width="16.8" height="4.6" rx="2" fill="#CC7045" stroke="#9A4F2A" strokeWidth="1.6" />
      <path d="M11.4 19.4 L12.2 25.4" stroke="#E9A27C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

function VasoCeramica({ size }: IconProps) {
  return (
    <Frame size={size}>
      <ellipse cx="11.8" cy="9.4" rx="4.4" ry="2.1" fill="#A6A34D" stroke="#718B3E" strokeWidth="1.1" transform="rotate(-28 11.8 9.4)" />
      <ellipse cx="20.2" cy="9.4" rx="4.4" ry="2.1" fill="#718B3E" stroke="#5E7432" strokeWidth="1.1" transform="rotate(28 20.2 9.4)" />
      <ellipse cx="16" cy="8" rx="2.7" ry="4.4" fill="#718B3E" stroke="#5E7432" strokeWidth="1.1" />
      <path d="M9.4 15.2 H22.6 L20.8 27.6 Q20.6 28.8 19.4 28.8 H12.6 Q11.4 28.8 11.2 27.6 Z" fill="#FAF3E6" stroke="#A88B70" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10.2 19.6 H21.8 L21.2 24 H10.8 Z" fill="#279C9F" stroke="#176F83" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M11.4 21.8 q1.5 -2 3 0 t3 0 t3 0" stroke="#FAF3E6" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <rect x="7.8" y="12.4" width="16.4" height="4" rx="2" fill="#279C9F" stroke="#176F83" strokeWidth="1.6" />
    </Frame>
  )
}

function CanteiroFlores({ size }: IconProps) {
  return (
    <Frame size={size}>
      <path d="M8.6 14 V21 M16 9.8 V21 M23.4 14.6 V21" stroke="#5E7432" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <g fill="#E88A9C" stroke="#B8566A" strokeWidth="1.2">
        <circle cx="8.6" cy="12.6" r="3.4" />
        <circle cx="16" cy="8.4" r="3.8" />
        <circle cx="23.4" cy="13.2" r="3.4" />
      </g>
      <g fill="#FAF3E6">
        <circle cx="8.6" cy="12.6" r="1.2" />
        <circle cx="16" cy="8.4" r="1.4" />
        <circle cx="23.4" cy="13.2" r="1.2" />
      </g>
      <path d="M3.6 27.6 Q4.6 19.6 10.2 21.4 Q13 18.6 16 21.2 Q19 18.6 21.8 21.4 Q27.4 19.6 28.4 27.6 Z" fill="#718B3E" stroke="#5E7432" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9.6 26.4 L10.4 23.6 M16 26.4 V23.4 M22.4 26.4 L21.6 23.6" stroke="#A6A34D" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

function PedraJardim({ size }: IconProps) {
  return (
    <Frame size={size}>
      <ellipse cx="16" cy="20.6" rx="12.4" ry="6.2" fill="#A88B70" stroke="#7B6350" strokeWidth="1.5" />
      <ellipse cx="16" cy="18.4" rx="12.4" ry="6.2" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.6" />
      <path d="M8.6 16.2 Q12 13.8 16.6 14.2" stroke="#FAF3E6" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="22.6" cy="19.6" rx="2.6" ry="1.5" fill="#A88B70" />
      <ellipse cx="11.2" cy="20.4" rx="1.8" ry="1.1" fill="#A88B70" />
    </Frame>
  )
}

function CercaMadeira({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect x="3.4" y="12" width="25.2" height="3.4" rx="1.2" fill="#A66C3E" stroke="#7B4D2A" strokeWidth="1.2" />
      <rect x="3.4" y="19.4" width="25.2" height="3.4" rx="1.2" fill="#A66C3E" stroke="#7B4D2A" strokeWidth="1.2" />
      <g fill="#D9A06A" stroke="#7B4D2A" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M4.4 27.6 V9.6 L7 6.8 L9.6 9.6 V27.6 Z" />
        <path d="M14.2 27.6 V9.6 L16.8 6.8 L19.4 9.6 V27.6 Z" />
        <path d="M24 27.6 V9.6 L26.6 6.8 L29.2 9.6 V27.6 Z" />
      </g>
      <path d="M6.2 11 V25 M16 11 V25 M25.8 11 V25" stroke="#E9C79B" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </Frame>
  )
}

function BancoPraca({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect x="4.6" y="8" width="22.8" height="3.8" rx="1.4" fill="#A66C3E" stroke="#7B4D2A" strokeWidth="1.3" />
      <rect x="4.6" y="13" width="22.8" height="3.8" rx="1.4" fill="#A66C3E" stroke="#7B4D2A" strokeWidth="1.3" />
      <rect x="5.2" y="17.8" width="21.6" height="4.4" rx="1.4" fill="#D9A06A" stroke="#7B4D2A" strokeWidth="1.4" />
      <rect x="6.2" y="22.2" width="4.6" height="6" rx="1" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.5" />
      <rect x="21.2" y="22.2" width="4.6" height="6" rx="1" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.5" />
      <rect x="6.6" y="11.4" width="3.2" height="7" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.2" />
      <rect x="22.2" y="11.4" width="3.2" height="7" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.2" />
    </Frame>
  )
}

function LanternaChao({ size }: IconProps) {
  return (
    <Frame size={size}>
      <circle cx="16" cy="15.4" r="8.6" fill="#FFD49A" opacity="0.35" />
      <path d="M9.6 28.4 L11 24.2 H21 L22.4 28.4 Z" fill="#A88B70" stroke="#7B6350" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="13.2" y="20.6" width="5.6" height="4.2" rx="1" fill="#D9B58C" stroke="#A88B70" strokeWidth="1.3" />
      <path d="M10.6 20.6 H21.4" stroke="#CC7045" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16" cy="15.2" r="5.4" fill="#FFC27A" stroke="#CC7045" strokeWidth="1.6" />
      <ellipse cx="14.2" cy="13.4" rx="1.8" ry="1.2" fill="#FAF3E6" opacity="0.85" transform="rotate(-30 14.2 13.4)" />
      <path d="M16 9.8 V20.6 M10.6 15.2 H21.4" stroke="#CC7045" strokeWidth="1.1" fill="none" opacity="0.55" />
      <path d="M9.8 10.2 L16 4.2 L22.2 10.2 Z" fill="#CC7045" stroke="#9A4F2A" strokeWidth="1.5" strokeLinejoin="round" />
    </Frame>
  )
}

function FallbackDecoration({ size }: IconProps) {
  return (
    <Frame size={size}>
      <rect x="7" y="7" width="18" height="18" rx="4" fill="#D9B58C" stroke="#A66C3E" strokeWidth="1.6" />
    </Frame>
  )
}

interface DecorationIconProps extends IconProps {
  id: string
}

export function DecorationIcon({ id, size }: DecorationIconProps) {
  switch (id) {
    case 'vaso_terracota':
      return <VasoTerracota size={size} />
    case 'vaso_ceramica':
      return <VasoCeramica size={size} />
    case 'canteiro_flores':
      return <CanteiroFlores size={size} />
    case 'pedra_jardim':
      return <PedraJardim size={size} />
    case 'cerca_madeira':
      return <CercaMadeira size={size} />
    case 'banco_praca':
      return <BancoPraca size={size} />
    case 'lanterna_chao':
      return <LanternaChao size={size} />
    default:
      return <FallbackDecoration size={size} />
  }
}
