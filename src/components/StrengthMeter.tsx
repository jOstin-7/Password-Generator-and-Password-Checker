import './StrengthMeter.css'

type StrengthMeterProps = {
  /** 0 = empty, 1 = weak … 4 = very strong */
  level: 0 | 1 | 2 | 3 | 4
  label: string
}

function StrengthMeter({ level, label }: StrengthMeterProps) {
  return (
    <div className="meter" data-level={level}>
      <div className="meter__bars" aria-hidden="true">
        {[1, 2, 3, 4].map((segment) => (
          <span
            key={segment}
            className={`meter__bar${segment <= level ? ' is-filled' : ''}`}
          />
        ))}
      </div>
      <p className="meter__label">
        Strength: <strong>{label}</strong>
      </p>
    </div>
  )
}

export default StrengthMeter
