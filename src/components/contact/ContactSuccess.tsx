"use client";

import { useEffect, useRef } from "react";

type ContactSuccessProps = {
  open: boolean;
  title: string;
  text: string;
  closeLabel: string;
  onClose: () => void;
};

function ContactSuccess({
  open,
  title,
  text,
  closeLabel,
  onClose,
}: ContactSuccessProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  // the native dialog handles focus, esc and the backdrop
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={event => {
        // a click outside the content lands on the dialog itself
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-white/8 bg-panel text-ink backdrop:bg-black/60"
    >
      <div className="space-y-4 p-6 sm:p-8">
        <h2 className="h2 text-accent">{title}</h2>
        <p className="text-ink/80">{text}</p>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="btn"
        >
          {closeLabel}
        </button>
      </div>
    </dialog>
  );
}

export { ContactSuccess };
