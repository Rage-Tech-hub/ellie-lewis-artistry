import type { ReactNode } from "react";

// Marks anything the owner must supply or approve before launch.
// Search the project for "<Ph" to list every placeholder.
export function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="ph" title="Owner to supply or approve before launch">
      {children}
    </span>
  );
}

export function PhBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ph-block" role="note">
      <p className="text-xs font-bold uppercase tracking-wider">Placeholder: {label}</p>
      <div className="mt-2 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
