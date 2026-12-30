"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const field = "mt-1 w-full rounded-xl border border-lilac bg-transparent px-4 py-3";

export default function Enquiry() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [subject, setSubject] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const open = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="mailto:"]',
      );
      if (!link) return;
      event.preventDefault();
      setSubject(decodeURIComponent(link.href.split("subject=")[1] ?? "General enquiry"));
      setSent(false);
      dialog.current?.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\n\n${data.get("message")}`;
    window.location.href = `mailto:hello@softform.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="enquiry-title"
      className="w-[min(92vw,26rem)] rounded-3xl bg-paper p-6 text-ink backdrop:bg-ink/50"
    >
      <h2 id="enquiry-title" className="text-xl font-semibold">{subject}</h2>
      {sent ? (
        <p role="status" className="mt-4">Your email app should open. Press send there to finish.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3 text-sm">
          <label className="block">
            Name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block">
            Phone
            <input name="phone" type="tel" required pattern="[0-9+ ]{8,15}" autoComplete="tel" className={field} />
          </label>
          <label className="block">
            Message (optional)
            <textarea name="message" rows={3} className={field} />
          </label>
          <button className="w-full rounded-full bg-ink py-3 font-semibold text-paper">
            Continue to email
          </button>
        </form>
      )}
      <form method="dialog">
        <button className="mt-3 w-full py-2 text-sm underline">Close</button>
      </form>
    </dialog>
  );
}
