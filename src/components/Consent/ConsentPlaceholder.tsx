"use client";
import { ReactNode, useId, useState } from "react";
import { pageRoutes } from "@/config/page-routes";

interface ConsentPlaceholderProps {
  title: string;
  /** Explains which provider is contacted and which data is transferred. */
  description: ReactNode;
  buttonLabel: string;
  onAccept: (remember: boolean) => void;
  locale?: string;
  /** Optional locally hosted background image (no external request). */
  backgroundImage?: string;
  /** Attribution shown directly on the preview (required by the image licence). */
  backgroundCredit?: ReactNode;
  className?: string;
}

/**
 * Two-click placeholder: renders only local content. The external service is
 * mounted by the parent once `onAccept` has been called.
 */
export default function ConsentPlaceholder({
  title,
  description,
  buttonLabel,
  onAccept,
  locale = "de",
  backgroundImage,
  backgroundCredit,
  className = "",
}: ConsentPlaceholderProps) {
  const [remember, setRemember] = useState(false);
  const checkboxId = useId();

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-gray-200 bg-beige ${className}`}
    >
      {backgroundImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover blur-sm scale-105 opacity-60"
        />
      )}
      <div className="relative flex h-full w-full items-center justify-center p-4">
        <div className="max-w-xl rounded-lg bg-white/95 p-5 shadow-lg space-y-3">
          <p className="paragraph-semibold">{title}</p>
          <div className="paragraph-light-xs text-gray-700 space-y-2">
            {description}
          </div>
          <p className="paragraph-light-xs text-gray-700">
            Details in unserer{" "}
            <a
              href={`${pageRoutes.dataPrivacy(locale)}/`}
              className="underline text-primary"
            >
              Datenschutzerklärung
            </a>
            . Sie können Ihre Einwilligung jederzeit widerrufen.
          </p>
          <label
            htmlFor={checkboxId}
            className="flex items-center gap-2 paragraph-light-xs cursor-pointer"
          >
            <input
              id={checkboxId}
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4"
            />
            Auswahl in diesem Browser merken
          </label>
          <button
            type="button"
            onClick={() => onAccept(remember)}
            className="rounded bg-primary px-4 py-2 text-white hover:opacity-90"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
      {backgroundCredit && (
        <span className="absolute bottom-1 right-2 text-[11px] text-gray-800 bg-white/80 px-1 rounded">
          {backgroundCredit}
        </span>
      )}
    </div>
  );
}
