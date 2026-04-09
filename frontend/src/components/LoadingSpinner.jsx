import React from 'react'

const LoadingSpinner = ({ size = 'md', text = 'جاري التحميل...', variant = 'inline' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  const spinner = (
    <>
      <div
        className={`${sizeClasses[size]} border-4 border-white border-t-transparent rounded-full animate-spin`}
      />
      {text && (
        <p className={`mt-4 ${variant === 'splash' ? 'text-white/70' : 'text-shefa-muted'}`}>
          {text}
        </p>
      )}
    </>
  )

  if (variant === 'splash') {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center bg-shefa-splash text-white"
        style={{ direction: 'rtl' }}
      >
        {spinner}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div
        className={`${sizeClasses[size]} border-4 border-shefa-primary border-t-transparent rounded-full animate-spin`}
      />
      {text && <p className="mt-4 text-shefa-muted">{text}</p>}
    </div>
  )
}

export default LoadingSpinner
