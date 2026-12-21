export default function Loading() {
    return <div className="w-full animate-pulse">
        <div className="h-8 w-56 bg-ink-900/10 rounded-lg mt-8 mb-6" />
        <div className="h-36 bg-ink-900/10 rounded-2xl" />
        <div className="grid grid-cols-3 gap-5 mt-8">
            <div className="h-24 bg-ink-900/10 rounded-xl" />
            <div className="h-24 bg-ink-900/10 rounded-xl" />
            <div className="h-24 bg-ink-900/10 rounded-xl" />
        </div>
        <div className="h-64 bg-ink-900/10 rounded-2xl mt-8" />
    </div>
}