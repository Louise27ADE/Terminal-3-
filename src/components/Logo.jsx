export default function Logo({ variant = 'nav', className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="TERMINAL 3"
      className={`logo logo--${variant}${className ? ` ${className}` : ''}`}
      loading={variant === 'nav' ? 'eager' : 'lazy'}
    />
  )
}
