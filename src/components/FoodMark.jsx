// FSSAI-style food category symbols: green circle in a green square for vegetarian,
// brown triangle in a brown square for non-vegetarian.
export default function FoodMark({ category, size = 18, className = '', x, y }) {
  const veg = category === 'veg'
  const color = veg ? '#2E7D32' : '#7B3F00'
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 20 20" className={className} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}>
      <rect x="1" y="1" width="18" height="18" rx="2" fill="#fff" stroke={color} strokeWidth="2" />
      {veg ? <circle cx="10" cy="10" r="5" fill={color} /> : <path d="M10 4.5 L15.5 14.5 H4.5 Z" fill={color} />}
    </svg>
  )
}
