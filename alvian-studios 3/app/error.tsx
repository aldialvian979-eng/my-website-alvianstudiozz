"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app error]", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay">Something tore</p>
      <h1 className="mt-3 font-display text-4xl text-ink">That didn't load right</h1>
      <p className="mt-3 text-ink/60">
        Something went wrong on our end. Try again — if it keeps happening, give it a minute and
        come back.
      </p>
      <button
        onClick={reset}
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-medium text-vellum transition-colors hover:bg-brass hover:text-ink focus-visible:ring-2 focus-visible:ring-brass"
      >
        Try again
      </button>
    </div>
  );
}
