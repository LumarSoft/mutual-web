"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNewYearGreeting } from "@/lib/new-year-greeting";
import { NewYearConfetti } from "./NewYearConfetti";

const LUMARSOFT_URL = "https://lumarsoft.com";

// The New Year greeting, on entering the admin panel
export function NewYearGreeting() {
  const { open, close } = useNewYearGreeting();
  return open ? <GreetingDialog onClose={close} /> : null;
}

function GreetingDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // showModal, not the `open` attribute: it brings the backdrop, Escape and the focus trap
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="new-year-title"
      onCancel={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-3xl bg-white text-center text-ink-900 shadow-lift backdrop:bg-pine-950/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative px-6 pb-5 pt-14">
        <NewYearConfetti />
        <p className="font-display text-5xl font-extrabold tabular-nums tracking-tight text-pine-700">2027</p>
        <h2 id="new-year-title" className="mt-4 font-display text-xl font-bold text-pine-950">
          ¡Feliz año nuevo!
        </h2>
        <p className="mt-2 text-balance text-ink-500">Gracias por trabajar con Lumarsoft. Te deseamos un gran 2027.</p>
        <button
          onClick={onClose}
          className="mt-6 h-12 w-full rounded-2xl bg-pine-800 font-semibold text-white transition hover:bg-pine-700"
        >
          Continuar
        </button>
        <a
          href={LUMARSOFT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex h-11 items-center gap-1.5 px-3 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
        >
          lumarsoft.com
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </dialog>
  );
}
