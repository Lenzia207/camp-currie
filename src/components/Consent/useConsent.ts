"use client";
import { useCallback, useEffect, useState } from "react";
import {
  ConsentService,
  grantConsent,
  hasConsent,
  isConsentRemembered,
  revokeConsent,
  subscribeConsent,
} from "./consent-store";

/**
 * React binding for the consent store. Always starts with `false` so that
 * server-rendered HTML never contains the external embed.
 */
export function useConsent(service: ConsentService) {
  const [granted, setGranted] = useState(false);
  const [remembered, setRemembered] = useState(false);

  useEffect(() => {
    const sync = () => {
      setGranted(hasConsent(service));
      setRemembered(isConsentRemembered(service));
    };
    sync();
    return subscribeConsent(sync);
  }, [service]);

  const grant = useCallback(
    (remember: boolean) => grantConsent(service, remember),
    [service]
  );
  const revoke = useCallback(() => revokeConsent(service), [service]);

  return { granted, remembered, grant, revoke };
}
