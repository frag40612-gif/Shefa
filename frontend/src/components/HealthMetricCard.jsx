import React from 'react'

const HealthMetricCard = ({
  title,
  value,
  unit = '',
  icon,
  status,
  statusMessage,
  progress,
  progressMax,
  children
}) => {
  return (
    <div className="shefa-content-card p-6 border border-shefa-light-blue/30 hover:border-shefa-primary/20 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-shefa-text">{title}</h3>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-center">
        <div className={`text-4xl font-bold mb-2 ${status?.color || 'text-shefa-primary'}`}>
          {value || '--'} {unit && <span className="text-xl">{unit}</span>}
        </div>
        {statusMessage && (
          <p className={`text-sm ${status?.color || 'text-shefa-muted'}`}>{statusMessage}</p>
        )}
        {progress !== undefined && progressMax && (
          <>
            <div className="w-full bg-shefa-light-blue/50 rounded-full h-2.5 mt-3 overflow-hidden">
              <div
                className="bg-shefa-primary h-2.5 rounded-full transition-all"
                style={{ width: `${Math.min((progress / progressMax) * 100, 100)}%` }}
              />
            </div>
            {progressMax === 10000 && (
              <p className="text-sm text-shefa-muted mt-2">الهدف: {progressMax.toLocaleString()} خطوة</p>
            )}
          </>
        )}
        {children}
      </div>
    </div>
  )
}

export default HealthMetricCard
