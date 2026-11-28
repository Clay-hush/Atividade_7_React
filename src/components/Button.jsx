export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = variant === 'secondary' ? 'border border-ink/15 text-ink hover:border-leaf hover:text-leaf dark:border-white/20 dark:text-white' : 'bg-leaf text-white hover:bg-[#3c6148]'
  return <button className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 ${styles} ${className}`} {...props}>{children}</button>
}
