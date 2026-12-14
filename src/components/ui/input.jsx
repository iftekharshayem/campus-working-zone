import React from 'react'
import { cn } from '../../lib/utils'

const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn('flex h-11 w-full rounded-xl border border-[#dfe6dc] bg-white px-4 py-3 text-sm text-[#26352a] ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#a0aaa0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63866d] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50', className)}
    {...props}
  />
))
Input.displayName = 'Input'

export { Input }
