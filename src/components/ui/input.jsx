import { cn } from '../../lib/utils'

function Input({ className = '', ...props }) {
  return <input className={cn('w-full rounded-xl border border-[#dfe6dc] bg-white px-4 py-3 text-sm text-[#26352a] outline-none transition placeholder:text-[#a0aaa0] focus:border-[#63866d] focus:ring-4 focus:ring-[#dce9dc]/60', className)} {...props} />
}
export { Input }