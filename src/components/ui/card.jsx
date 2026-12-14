import { cn } from '../../lib/utils'

function Card({ className, ...props }) {
  return <div className={cn('rounded-2xl border border-[#e7ebe4] bg-white text-[#202820] shadow-[0_8px_30px_rgba(34,57,39,0.04)]', className)} {...props} />
}
function CardHeader({ className, ...props }) {
  return <div className={cn('flex flex-col space-y-1.5 px-5 pt-5', className)} {...props} />
}
function CardTitle({ className, ...props }) {
  return <h3 className={cn('font-semibold leading-none tracking-tight', className)} {...props} />
}
function CardDescription({ className, ...props }) {
  return <p className={cn('text-sm text-[#7b877d]', className)} {...props} />
}
function CardContent({ className, ...props }) {
  return <div className={cn('px-5 pb-5', className)} {...props} />
}
function CardFooter({ className, ...props }) {
  return <div className={cn('flex items-center px-5 pb-5', className)} {...props} />
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
