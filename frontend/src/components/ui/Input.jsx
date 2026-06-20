import { forwardRef } from 'react'

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => (
  <div>
    {label && <label className="label">{label}</label>}
    <input
      ref={ref}
      className={`input ${error ? 'border-rose-400 focus:ring-rose-100' : ''} ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
  </div>
))

Input.displayName = 'Input'
export default Input
