"use client"

export const TextInput = ({
    placeholder,
    onChange,
    label
}: {
    placeholder: string;
    onChange: (value: string) => void;
    label: string;
}) => {
    return <div className="pt-4">
        <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-ink-500">{label}</label>
        <input onChange={(e) => onChange(e.target.value)} type="text" id="first_name" className="block w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink-900 placeholder:font-normal placeholder:text-ink-500 focus:border-ink-900 focus:outline-none focus:ring-0" placeholder={placeholder} />
    </div>
}