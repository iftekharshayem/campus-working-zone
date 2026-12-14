import { cn } from '../../lib/utils'

function Card({ className = '', ...props }) {
  return <section className={cn('rounded-2xl border border-[#e7ebe4] bg-white shadow-[0_8px_30px_rgba(34,57,39,0.04)]', className)} {...props} />
}
function CardHeader({ className = '', ...props }) {
  return <div className={cn('px-5 pt-5', className)} {...props} />
}
function CardContent({ className = '', ...props }) {
  return <div className={cn('px-5 pb-5', className)} {...props} />
}
export { Card, CardHeader, CardContent }