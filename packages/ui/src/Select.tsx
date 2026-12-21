"use client"
export const Select = ({ options, onSelect }: {
    onSelect: (value: string) => void;
    options: {
        key: string;
        value: string;
    }[];
}) => {
    return <select onChange={(e) => {
        onSelect(e.target.value)
    }} className="block w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-0">
        {options.map(option => <option key={option.key} value={option.key}>{option.value}</option>)}
  </select>
}