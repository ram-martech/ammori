const Chilli = ({ on }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6 C12 4 19 8 21 18 C21.4 19.6 19.8 20 19 18.8 C16 12 12 9.5 7 10 Z" fill={on ? '#8E3027' : 'none'} stroke={on ? '#8E3027' : '#612C2A55'} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M6 6 C4 6.8 4.4 9.6 7 10 Z" fill={on ? '#526647' : 'none'} stroke={on ? '#526647' : '#612C2A55'} strokeWidth="1.4" />
    <path d="M5.4 7 C4 6 3.2 4.6 3.4 3" fill="none" stroke={on ? '#526647' : '#612C2A55'} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

const LABELS = ['', 'Mild', 'Gentle', 'Medium', 'Hot', 'Very hot']

export default function SpiceLevel({ level = 0, showLabel = false }) {
  return (
    <span className="inline-flex items-center gap-1.5" title={`Spice level: ${LABELS[level]} (${level} of 5)`}>
      <span className="inline-flex" aria-label={`Spice level ${level} of 5`} role="img">
        {[1, 2, 3, 4, 5].map((i) => <Chilli key={i} on={i <= level} />)}
      </span>
      {showLabel && <span className="text-xs font-semibold text-maroon/80">{LABELS[level]}</span>}
    </span>
  )
}
