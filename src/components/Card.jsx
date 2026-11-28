export default function Card({ children, className = '' }) {
  return <article className={`rounded-3xl border border-ink/[.06] bg-white p-6 shadow-soft dark:border-white/[.08] dark:bg-white/[.04] ${className}`}>{children}</article>
}
