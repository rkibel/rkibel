"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEND_TIMEOUT_MS = 25_000;

function CloseIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 3-7.7 18-4.1-7.2L2 9.7 21 3Z" />
      <path strokeLinecap="round" d="m9.2 13.8 4.3-4.3" />
    </svg>
  );
}

export default function ContactModal() {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: "50vw", y: "72vh" });
  const [sendState, setSendState] = useState("idle");
  const closeTimer = useRef(null);
  const focusTimer = useRef(null);
  const requestController = useRef(null);
  const firstFieldRef = useRef(null);
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const nameField = register("name", { required: "Please tell me your name." });

  const close = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(focusTimer.current);
    requestController.current?.abort();
    requestController.current = null;
    setIsOpen(false);
    closeTimer.current = window.setTimeout(() => {
      setIsMounted(false);
      setSendState("idle");
      window.dispatchEvent(new CustomEvent("contact-modal-state", { detail: { open: false } }));
      returnFocusRef.current?.focus?.();
      returnFocusRef.current = null;
    }, 580);
  }, []);

  useEffect(() => {
    const open = (event) => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(focusTimer.current);
      requestController.current?.abort();
      requestController.current = null;
      returnFocusRef.current = document.activeElement;
      const x = event.detail?.x > 0 ? `${event.detail.x}px` : "50vw";
      const y = event.detail?.y > 0 ? `${event.detail.y}px` : "72vh";
      setOrigin({ x, y });
      setSendState("idle");
      setIsMounted(true);
      window.dispatchEvent(new CustomEvent("contact-modal-state", { detail: { open: true } }));
      requestAnimationFrame(() => setIsOpen(true));
      focusTimer.current = window.setTimeout(() => firstFieldRef.current?.focus(), 450);
    };

    window.addEventListener("open-contact", open);
    return () => {
      window.removeEventListener("open-contact", open);
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(focusTimer.current);
      requestController.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled]), a[href]',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, isMounted]);

  const onSubmit = async (data) => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, SEND_TIMEOUT_MS);

    setSendState("sending");
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Unable to send message");
      if (requestController.current !== controller) return;
      reset();
      setSendState("sent");
    } catch {
      if (requestController.current !== controller || (controller.signal.aborted && !timedOut)) return;
      setSendState("error");
    } finally {
      window.clearTimeout(timeout);
      if (requestController.current === controller) {
        requestController.current = null;
      }
    }
  };

  if (!isMounted) return null;

  const fieldClass = "mt-2 block w-full rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/15";

  return (
    <div
      className={`message-aperture fixed inset-0 z-[80] grid items-start justify-items-center px-4 py-8 sm:place-items-center sm:px-6 ${isOpen ? "message-aperture-open" : ""}`}
      style={{ "--cutout-x": origin.x, "--cutout-y": origin.y }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="message-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="message-scrim pointer-events-none absolute inset-0 bg-slate-950/[0.88] backdrop-blur-md" />
      <div ref={dialogRef} className={`message-card relative max-h-[calc(100svh-4rem)] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border border-cyan-300/20 bg-[#07111f]/[0.98] p-5 shadow-2xl shadow-cyan-950/50 sm:p-8 ${isOpen ? "message-card-open" : ""}`}>
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />

        {sendState !== "sent" && (
          <button
            type="button"
            onClick={close}
            aria-label="Close message form"
            className="modal-close-button absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <CloseIcon />
          </button>
        )}

        {sendState === "sent" ? (
          <div className="message-success relative flex min-h-[28rem] flex-col items-center justify-center text-center" aria-live="polite">
            <div className="message-success-orbit mb-6 grid h-20 w-20 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/10 text-emerald-200">
              <PlaneIcon />
            </div>
            <p id="message-title" className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-300">Sent</p>
            <p className="mt-3 max-w-sm leading-7 text-slate-300">Thanks for reaching out. I&apos;ll get back to you as soon as I can.</p>
            <button type="button" onClick={close} className="mt-7 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-300/50 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              Back to the site
            </button>
          </div>
        ) : (
          <>
            <div className="relative pr-12">
              <h2 id="message-title" className="max-w-xl text-xl font-medium leading-8 text-slate-200 sm:text-2xl">
                Have a question or just want to say hello? Feel free to drop me a note.
              </h2>
            </div>

            <form
              onSubmit={(event) => {
                void handleSubmit(onSubmit)(event);
              }}
              className="relative mt-7"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-200">
                  Name
                  <input
                    {...nameField}
                    ref={(element) => { nameField.ref(element); firstFieldRef.current = element; }}
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                  {errors.name && <span className="mt-1.5 block text-xs text-cyan-200">{errors.name.message}</span>}
                </label>
                <label className="block text-sm font-medium text-slate-200">
                  Email
                  <input
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                    {...register("email", { required: "Please add your email.", pattern: { value: emailPattern, message: "That email looks incomplete." } })}
                    className={fieldClass}
                  />
                  {errors.email && <span className="mt-1.5 block text-xs text-cyan-200">{errors.email.message}</span>}
                </label>
              </div>
              <label className="mt-5 block text-sm font-medium text-slate-200">
                Subject <span className="font-normal text-slate-500">(optional)</span>
                <input {...register("subject")} maxLength={150} placeholder="What’s on your mind?" className={fieldClass} />
              </label>
              <label className="mt-5 block text-sm font-medium text-slate-200">
                Message
                <textarea
                  rows="5"
                  maxLength={5000}
                  placeholder="Type your message here..."
                  {...register("message", { required: "What would you like to say?" })}
                  className={`${fieldClass} resize-none`}
                />
                {errors.message && <span className="mt-1.5 block text-xs text-cyan-200">{errors.message.message}</span>}
              </label>

              <div className="hidden" aria-hidden="true">
                <label>
                  Website
                  <input {...register("website")} tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={sendState === "sending"}
                  className={`send-message-button relative inline-flex min-w-[10.5rem] items-center justify-center gap-2 overflow-hidden rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 disabled:pointer-events-none ${sendState === "sending" ? "is-sending" : ""}`}
                >
                  <span className="send-plane"><PlaneIcon /></span>
                  <span>{sendState === "sending" ? "Sending..." : "Send message"}</span>
                </button>
                {sendState === "error" && <p className="text-sm text-rose-300" role="alert">That didn&apos;t send. Please try again or email me directly.</p>}
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
