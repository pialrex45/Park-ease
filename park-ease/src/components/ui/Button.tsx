"use client";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean };

export default function Button({ className = "", loading, children, ...props }: Props) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 shadow-lg transition hover:bg-primary-light hover:shadow-xl disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-primary/40 ${className}`}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 border-2 border-white/60 border-t-transparent rounded-full animate-spin" />
          Loading
        </span>
      ) : children}
    </button>
  );
}
