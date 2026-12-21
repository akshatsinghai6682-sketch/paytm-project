import type { ReactNode } from "react";

export function Card({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}): JSX.Element {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-8">
      <h1 className="border-b border-line pb-4 text-lg font-extrabold tracking-tight text-ink-900">
        {title}
      </h1>
      <div>{children}</div>
    </div>
  );
}