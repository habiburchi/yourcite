import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ASSETS } from "../config";
import { applySteps, removeSteps, type GuideStep } from "../data/guide";

function Steps({ steps }: { steps: GuideStep[] }) {
  return (
    <div className="guide-steps">
      {steps.map((step, i) => (
        <div className="guide-step" key={step.title}>
          <div className="guide-pic">
            {step.image && (
              <img
                src={`${ASSETS}/guide/${step.image}`}
                alt=""
                loading="lazy"
              />
            )}
          </div>
          <h4>
            {i + 1}. {step.title}
          </h4>
          <p>{step.desc}</p>
        </div>
      ))}
    </div>
  );
}

export function GuideModal({ onClose }: { onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <div
      className="guide-overlay"
      style={{ position: "fixed", inset: 0, zIndex: 100 }}
      onClick={onClose}
    >
      <div
        className="guide-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtn}
          className="guide-close"
          onClick={onClose}
          aria-label="Tutup panduan"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        <div className="guide-scroll">
          <h2 id="guide-title" className="guide-heading">
            HOW TO APPLY
          </h2>
          <p className="guide-sub">
            How to apply your press-on nails easily and achieve a flawless look
            every time.
          </p>
          <Steps steps={applySteps} />

          <h2 className="guide-heading remove">HOW TO REMOVE</h2>
          <p className="guide-sub">
            Remove your press-on nails gently to keep your natural nails
            healthy.
          </p>
          <Steps steps={removeSteps} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
