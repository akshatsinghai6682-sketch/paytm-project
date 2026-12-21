export function PageHeader({ eyebrow, title, accent }: { eyebrow: string; title: string; accent: string }) {
    return <header className="mb-8 pt-10">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-ink-500">{eyebrow}</div>
        <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
            {title} <span className="font-serif font-normal italic">{accent}</span>
        </h1>
    </header>
}
