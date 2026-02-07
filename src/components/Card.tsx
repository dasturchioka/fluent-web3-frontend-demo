import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-sm animate-fade-in ${className}`}
      style={{
        animation: "fadeIn 0.3s ease-out",
      }}
    >
      {title && (
        <h2 className="mb-4 text-base font-semibold text-slate-200">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}
