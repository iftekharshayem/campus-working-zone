import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Button = forwardRef(({ className = '', variant = 'primary', size = 'md', ...props }, ref) => {
  const variants = {
    primary: 'bg-[#244b38] text-white hover:bg-[#193b2b] shadow-sm',
    secondary: 'bg-white text-[#294735] border border-[#dce5dc] hover:bg-[#f2f6f0]',
    ghost: 'text-[#617064] hover:bg-[#edf2eb] hover:text-[#244b38]',
    danger: 'bg-red-50 text-red-700 hover:bg-red-100',
  }
  const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-5 py-3 text-sm' }
  return <button ref={ref} className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:opacity-50', variants[variant], sizes[size], className)} {...props} />
})
Button.displayName = 'Button'
export { Button }