"use client";

import { createContext, useContext, ReactNode } from "react";

// Define the structure of translation messages
type TranslationMessages = Record<string, string | Record<string, unknown>>;

// Define parameter types for translation interpolation
type TranslationParams = Record<string, string | number>;

interface TranslationContextType {
  locale: string;
  messages: TranslationMessages;
  t: (key: string, params?: TranslationParams) => string;
}

const TranslationContext = createContext<TranslationContextType | null>(null);

export function TranslationProvider({
  children,
  locale,
  messages,
}: {
  children: ReactNode;
  locale: string;
  messages: TranslationMessages;
}) {
  const t = (key: string, params?: TranslationParams): string => {
    const keys = key.split(".");
    let value: string | Record<string, unknown> | undefined = messages;

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k] as string | Record<string, unknown>;
      } else {
        value = undefined;
        break;
      }
    }

    let result = typeof value === "string" ? value : key;

    // Simple parameter replacement
    if (params && typeof result === "string") {
      Object.entries(params).forEach(([param, val]) => {
        result = result.replace(`{${param}}`, String(val));
      });
    }

    return result;
  };

  return (
    <TranslationContext.Provider value={{ locale, messages, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslations(namespace?: string) {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslations must be used within TranslationProvider");
  }

  return (key: string, params?: TranslationParams) => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return context.t(fullKey, params);
  };
}

export function useLocale() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useLocale must be used within TranslationProvider");
  }
  return context.locale;
}
