export default function PageIntro({ eyebrow, title, description }) {
  return <div className="mb-10 max-w-2xl"><p className="mb-3 text-xs font-bold uppercase tracking-[.2em] text-leaf">{eyebrow}</p><h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1><p className="mt-4 text-base leading-relaxed text-ink/60 dark:text-white/60">{description}</p></div>
}
