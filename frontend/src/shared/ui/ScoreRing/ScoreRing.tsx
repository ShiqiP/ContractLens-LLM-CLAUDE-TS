interface ScoreRingProps {
  score: number
  size?: number
}

export default function ScoreRing({ score, size = 112 }: ScoreRingProps) {
  const r = size * 0.393
  const cx = size / 2
  const circumference = 2 * Math.PI * r
  const gradId = `scoreRingGrad-${score}`

  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="absolute inset-0">
        <circle cx={cx} cy={cx} r={r} stroke="#e6e8ea" strokeWidth={size * 0.08} />
        <circle
          cx={cx} cy={cx} r={r}
          stroke={`url(#${gradId})`}
          strokeWidth={size * 0.08}
          strokeDasharray={`${circumference * (score / 100)} ${circumference}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cx})`}
        />
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2={size} y2="0">
            <stop offset="0%" stopColor="#702ae1" />
            <stop offset="100%" stopColor="#b28cff" />
          </linearGradient>
        </defs>
      </svg>
      <p className="font-manrope font-bold text-on-surface leading-none" style={{ fontSize: size * 0.21 }}>
        {score}%
      </p>
    </div>
  )
}
