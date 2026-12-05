"use client";

/**
 * Minimal, self-hosted consent store for individual external services.
 *
 * - Nothing is stored unless the user explicitly ticks "remember my choice"
 *   when activating a service. Without that, consent only lasts for the
 *   current page view (in-memory).
 * - Remembered consents live in localStorage under a single key and can be
 *   revoked at any time (on the service placeholder itself or on the
 *   privacy policy page).
 */

export type ConsentService = "google-maps" | "google-recaptcha";

const STORAGE_KEY = "cc-consent";
const CHANGE_EVENT = "cc-consent-change";

const sessionConsents = new Set<ConsentService>();

function readStored(): ConsentService[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStored(services: ConsentService[]) {
  try {
    if (services.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    }
  } catch {
    // Storage unavailable (e.g. blocked) – consent stays in-memory only.
  }
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function hasConsent(service: ConsentService): boolean {
  return sessionConsents.has(service) || readStored().includes(service);
}

export function isConsentRemembered(service: ConsentService): boolean {
  return readStored().includes(service);
}

export function grantConsent(service: ConsentService, remember: boolean) {
  sessionConsents.add(service);
  if (remember) {
    const stored = readStored();
    if (!stored.includes(service)) writeStored([...stored, service]);
  }
  notify();
}

export function revokeConsent(service: ConsentService) {
  sessionConsents.delete(service);
  writeStored(readStored().filter((s) => s !== service));
  notify();
}

export function subscribeConsent(listener: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}
