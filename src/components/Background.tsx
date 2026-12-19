// Decorative, non-interactive background: softly pulsing circles and two
// drifting waves. Flat solid colors only; motion is disabled for visitors who
// prefer reduced motion.

type Circle = {
  className: string // position + size
  kind: 'fill' | 'ring'
  delay: number // seconds
}

const circles: Circle[] = [
  { className: 'top-24 -left-16 size-64', kind: 'fill', delay: 0 },
  { className: 'top-10 right-[8%] size-28', kind: 'fill', delay: 2 },
  { className: 'top-[38%] -right-20 size-72', kind: 'ring', delay: 1 },
  { className: 'top-[55%] left-[6%] size-40', kind: 'ring', delay: 3.5 },
  { className: 'top-[72%] right-[22%] size-20', kind: 'fill', delay: 4.5 },
  { className: 'top-[26%] right-[5%] size-16', kind: 'ring', delay: 5 },
]

// Four wave periods across 2400 units; the layer is twice the viewport wide and
// slides by half of itself, so the loop is seamless.
const wavePath = `M0,60 Q150,0 300,60${' T600,60 T900,60 T1200,60 T1500,60 T1800,60 T2100,60 T2400,60'} V120 H0 Z`

function Wave({ className, fill }: { className: string; fill: string }) {
  return (
    <svg
      className={`absolute bottom-0 left-0 h-28 w-[200%] motion-reduce:animate-none ${className}`}
      viewBox="0 0 2400 120"
      preserveAspectRatio="none"
    >
      <path d={wavePath} className={fill} />
    </svg>
  )
}

function Background() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {circles.map(({ className, kind, delay }) =>
        kind === 'fill' ? (
          <span
            key={className}
            className={`absolute rounded-full bg-navy-100 animate-pulse-soft motion-reduce:animate-none dark:bg-navy-900 ${className}`}
            style={{ animationDelay: `${delay}s` }}
          />
        ) : (
          <span
            key={className}
            className={`absolute rounded-full border-2 border-navy-200 animate-ripple motion-reduce:animate-none dark:border-navy-700 ${className}`}
            style={{ animationDelay: `${delay}s` }}
          />
        ),
      )}

      <Wave className="animate-wave-slow" fill="fill-navy-50 dark:fill-navy-950" />
      <Wave className="animate-wave" fill="fill-navy-100 dark:fill-navy-900" />
    </div>
  )
}

export default Background
