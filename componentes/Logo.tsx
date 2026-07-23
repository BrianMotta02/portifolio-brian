type LogoProps = {
  tamanho?: number
  className?: string
}

export function Logo({ tamanho = 32, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={tamanho}
      height={tamanho}
      className={className}
      role="img"
      aria-label="Símbolo Motta Systems"
    >
      <g strokeLinecap="round" fill="none">
        <line x1="20" y1="90" x2="20" y2="30" stroke="#4F46E5" strokeWidth="8" />
        <line x1="20" y1="30" x2="60" y2="65" stroke="#4F46E5" strokeWidth="8" />
        <line x1="60" y1="65" x2="100" y2="30" stroke="#22d3ee" strokeWidth="8" />
        <line x1="100" y1="30" x2="100" y2="90" stroke="#22d3ee" strokeWidth="8" />
      </g>
      <circle cx="20" cy="90" r="9" fill="#8b5cf6" />
      <circle cx="20" cy="30" r="9" fill="#4F46E5" />
      <circle cx="60" cy="65" r="10" fill="#ffffff" />
      <circle cx="100" cy="30" r="9" fill="#22d3ee" />
      <circle cx="100" cy="90" r="9" fill="#8b5cf6" />
    </svg>
  )
}
