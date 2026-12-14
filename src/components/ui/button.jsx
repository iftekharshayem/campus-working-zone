import { forwardRef } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

// Button follows the shadcn/ui component pattern and supports the app's visual variants.
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63866d] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[#244b38] text-white shadow-sm hover:bg-[#193b2b]',
        primary: 'bg-[#244b38] text-white shadow-sm hover:bg-[#193b2b]',
        secondary: 'border border-[#dce5dc] bg-white text-[#294735] hover:bg-[#f2f6f0]',
        ghost: 'text-[#617064] hover:bg-[#edf2eb] hover:text-[#244b38]',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
        danger: 'bg-red-50 text-red-700 hover:bg-red-100',
      },
      size: {
        default: 'h-10 px-4 py-2.5',
        md: 'h-10 px-4 py-2.5',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-11 rounded-xl px-5',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

const Button = forwardRef(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
))
Button.displayName = 'Button'

export { Button, buttonVariants }
