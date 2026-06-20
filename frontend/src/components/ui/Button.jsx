export default function Button({ variant = 'primary', className = '', children, ...props }) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
  }
  return (
    <button className={`btn ${variants[variant] || ''} ${className}`} {...props}>
      {children}
    </button>
  )
}
