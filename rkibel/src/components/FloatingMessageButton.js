"use client";

import { useEffect, useState } from "react";

function MessageIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5.5h14v10H9l-4 3v-13Z" />
      <path strokeLinecap="round" d="M8.5 9h7M8.5 12h4.5" />
    </svg>
  );
}

export default function FloatingMessageButton() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#home");
    if (!hero) return;

    const updateFromBounds = () => {
      setHeroVisible(hero.getBoundingClientRect().bottom > 0);
    };
    updateFromBounds();

    if (!("IntersectionObserver" in window)) {
      window.addEventListener("scroll", updateFromBounds, { passive: true });
      window.addEventListener("resize", updateFromBounds);
      return () => {
        window.removeEventListener("scroll", updateFromBounds);
        window.removeEventListener("resize", updateFromBounds);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onModalState = (event) => setModalOpen(Boolean(event.detail?.open));
    window.addEventListener("contact-modal-state", onModalState);
    return () => window.removeEventListener("contact-modal-state", onModalState);
  }, []);

  const openContact = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent("open-contact", {
      detail: {
        x: event.clientX || bounds.left + bounds.width / 2,
        y: event.clientY || bounds.top + bounds.height / 2,
      },
    }));
  };

  const visible = !heroVisible && !modalOpen;

  return (
    <button
      type="button"
      onClick={openContact}
      aria-label="Send me a message"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`floating-message-button fixed right-4 z-[60] grid h-14 w-14 place-items-center rounded-full border border-cyan-300/25 bg-[#07111f]/90 text-cyan-100 shadow-lg shadow-cyan-950/30 backdrop-blur-xl hover:border-cyan-300/55 hover:bg-[#0a1828] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:right-6 ${visible ? "floating-message-button-visible" : ""}`}
    >
      <MessageIcon />
    </button>
  );
}
