type Level = 0 | 1 | 2 | 3 | 4

type StrengthMeterProps = {
  /** 0 = empty, 1 = weak … 4 = very strong */
  level: Level
  label: string
}

const barColor: Record<Level, string> = {
  0: 'bg-slate-200 dark:bg-slate-800',
  1: 'bg-red-600 dark:bg-red-400',
  2: 'bg-amber-600 dark:bg-amber-400',
  3: 'bg-emerald-600 dark:bg-emerald-400',
  4: 'bg-emerald-600 dark:bg-emerald-400',
}

const labelColor: Record<Level, string> = {
  0: 'text-slate-600 dark:text-slate-300',
  1: 'text-red-600 dark:text-red-400',
  2: 'text-amber-600 dark:text-amber-400',
  3: 'text-emerald-600 dark:text-emerald-400',
  4: 'text-emerald-600 dark:text-emerald-400',
}

function StrengthMeter({ level, label }: StrengthMeterProps) {
  return (
    <div className="grid gap-1.5" data-level={level}>
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={`h-1.5 rounded-full transition-colors ${
              segment <= level ? barColor[level] : barColor[0]
            }`}
          />
        ))}
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Strength:{' '}
        <strong className={`font-semibold ${labelColor[level]}`}>{label}</strong>
      </p>
    </div>
  )
}

export default StrengthMeter
