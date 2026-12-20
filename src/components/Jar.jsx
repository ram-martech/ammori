import FoodMark from './FoodMark'
import mark from '../assets/brand/ammori-mark.svg'

// Contents texture per pickle type, drawn inside the jar.
function Pieces({ fill, x, y, w, h }) {
  const pts = []
  // deterministic scatter
  for (let i = 0; i < 14; i++) {
    pts.push([x + ((i * 37) % 100) / 100 * w, y + ((i * 53 + 17) % 100) / 100 * h])
  }
  const shape = (px, py, i) => {
    const k = `${i}`
    switch (fill) {
      case 'mango':
        return <g key={k}><rect x={px} y={py} width="10" height="9" rx="1.5" fill="#F2D58A" transform={`rotate(${(i * 29) % 60 - 30} ${px} ${py})`} /><rect x={px} y={py} width="10" height="2.5" fill="#526647" transform={`rotate(${(i * 29) % 60 - 30} ${px} ${py})`} /></g>
      case 'lemon':
        return <path key={k} d={`M${px} ${py} a7 7 0 0 1 14 0 Z`} fill="#F5D451" stroke="#B88A1C" strokeWidth="1" transform={`rotate(${(i * 47) % 180} ${px + 7} ${py})`} />
      case 'chilli':
        return <path key={k} d={`M${px} ${py} q8 -4 16 4 q-8 0 -16 1 Z`} fill="#4E6B3C" transform={`rotate(${(i * 41) % 90 - 45} ${px} ${py})`} />
      case 'garlic':
        return <ellipse key={k} cx={px} cy={py} rx="5" ry="7" fill="#F4E6CC" stroke="#B98B5E" strokeWidth="1" transform={`rotate(${(i * 33) % 90} ${px} ${py})`} />
      case 'leaf':
        return <path key={k} d={`M${px} ${py} q6 -6 12 0 q-6 6 -12 0 Z`} fill="#3E5530" transform={`rotate(${(i * 51) % 180} ${px} ${py})`} />
      case 'amla':
        return <circle key={k} cx={px} cy={py} r="6.5" fill="#C9D48A" stroke="#7E8C45" strokeWidth="1" />
      case 'ginger':
        return <rect key={k} x={px} y={py} width="14" height="3" rx="1.5" fill="#F3DFA8" transform={`rotate(${(i * 37) % 120 - 60} ${px} ${py})`} />
      case 'prawn':
        return <path key={k} d={`M${px} ${py} a6 6 0 1 1 8 6`} fill="none" stroke="#F08A5D" strokeWidth="4" strokeLinecap="round" />
      case 'fish':
        return <rect key={k} x={px} y={py} width="10" height="8" rx="2" fill="#E9C9A0" transform={`rotate(${(i * 23) % 50} ${px} ${py})`} />
      default: // meat
        return <path key={k} d={`M${px} ${py} q5 -4 10 0 q2 5 -3 8 q-6 1 -7 -8 Z`} fill="#5A1E18" />
    }
  }
  return <g>{pts.map(([px, py], i) => shape(px, py, i))}</g>
}

/**
 * Illustrated AMMORI glass jar. Stands in for product photos until real ones exist,
 * and doubles as the front-label packaging mockup.
 */
export default function Jar({ product, size = '250g', showLabel = true, className = '' }) {
  const tall = size === '500g'
  const H = tall ? 300 : 250
  const bodyTop = 62
  const bodyH = H - bodyTop - 10
  const veg = product.category === 'veg'
  const band = veg ? '#526647' : '#612C2A'
  const labelY = bodyTop + bodyH * 0.24
  const labelH = bodyH * 0.6
  return (
    <svg viewBox={`0 0 200 ${H}`} className={className} role="img" aria-label={`${product.name} in a ${size} AMMORI glass jar (illustration)`}>
      <defs>
        <linearGradient id={`glass-${product.id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".15" stopColor="#fff" stopOpacity=".05" />
          <stop offset=".85" stopColor="#000" stopOpacity=".04" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
        <clipPath id={`body-${product.id}-${size}`}>
          <rect x="30" y={bodyTop} width="140" height={bodyH} rx="22" />
        </clipPath>
      </defs>
      {/* shadow */}
      <ellipse cx="100" cy={H - 8} rx="72" ry="7" fill="#612C2A" opacity=".15" />
      {/* contents */}
      <g clipPath={`url(#body-${product.id}-${size})`}>
        <rect x="30" y={bodyTop} width="140" height={bodyH} fill="#F7EFE3" />
        <rect x="30" y={bodyTop + 16} width="140" height={bodyH} fill={product.accent} />
        <rect x="30" y={bodyTop + 10} width="140" height="10" fill="#C98A2E" opacity=".55" />
        <Pieces fill={product.fill} x={40} y={bodyTop + 24} w={118} h={bodyH - 40} />
        <rect x="30" y={bodyTop} width="140" height={bodyH} fill={`url(#glass-${product.id})`} />
      </g>
      <rect x="30" y={bodyTop} width="140" height={bodyH} rx="22" fill="none" stroke="#612C2A" strokeWidth="3" />
      <path d={`M42 ${bodyTop + 14} V${bodyTop + bodyH - 24}`} stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      {/* lid with tamper band */}
      <rect x="44" y="26" width="112" height="34" rx="6" fill="#8E3027" stroke="#612C2A" strokeWidth="3" />
      <path d="M50 36 H150 M50 44 H150" stroke="#742620" strokeWidth="2" />
      <rect x="44" y="52" width="112" height="10" rx="2" fill="#E5B642" stroke="#612C2A" strokeWidth="2" />
      {showLabel && (
        <g>
          <rect x="36" y={labelY} width="128" height={labelH} rx="6" fill="#FBF6EE" stroke="#612C2A" strokeWidth="2" />
          <rect x="36" y={labelY} width="128" height="10" rx="3" fill={band} />
          <rect x="36" y={labelY + labelH - 8} width="128" height="8" fill={product.accent} />
          <image href={mark} x="89" y={labelY + 13} width="22" height="22" />
          <text x="100" y={labelY + 49} textAnchor="middle" fontFamily="Rozha One, serif" fontSize="15" fill="#8E3027" letterSpacing="1.5">AMMORI</text>
          <text x="100" y={labelY + 62} textAnchor="middle" fontFamily="Noto Serif, serif" fontWeight="700" fontSize={product.name.length > 16 ? 9 : 10.5} fill="#612C2A">{product.name}</text>
          <text x="100" y={labelY + 72} textAnchor="middle" fontFamily="Noto Sans, sans-serif" fontSize="7" fill="#526647" letterSpacing=".6">{product.region.toUpperCase()}</text>
          <FoodMark category={product.category} size={12} x={44} y={labelY + labelH - 23} />
          <text x="156" y={labelY + labelH - 13} textAnchor="end" fontFamily="Noto Sans, sans-serif" fontWeight="600" fontSize="8" fill="#612C2A">Net Qty {size}</text>
        </g>
      )}
    </svg>
  )
}
