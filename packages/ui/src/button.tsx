"use client";

import { ReactNode, useState } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void | Promise<void>;
  disabled?: boolean;
}

export const Button = ({ onClick, children, disabled }: ButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading || disabled) return;
    setLoading(true);
    try {
      await onClick();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      disabled={loading || disabled}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-ink-700 focus:outline-none focus:ring-4 focus:ring-accent/60 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      )}
      {loading ? "Processing…" : children}
    </button>
  );
};