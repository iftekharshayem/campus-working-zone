import { cn } from '../../lib/utils'

function Alert({ variant = 'default', className = '', ...props }) {
  const variants = {
    default: 'border-[#dfe8dc] bg-[#f5f8f3] text-[#49624c]',
    destructive: 'border-red-200 bg-red-50 text-red-700',
    success: 'border-[#d9e8d7] bg-[#eff6ed] text-[#456849]',
  }
  return (
    <div
      role="alert"
      className={cn('rounded-xl border px-3 py-2.5 text-xs leading-5', variants[variant], className)}
      {...props}
    />
  )
}

export { Alert }
