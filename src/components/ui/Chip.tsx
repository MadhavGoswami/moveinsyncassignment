import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  className?: string;
};

export default function Chip({ children, className = "" }: ChipProps) {
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}
