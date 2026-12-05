# Datenschutz-Audit Camp Currie Website

Stand: 05.12.2026 · Umfang: gesamtes Repository (Next.js 15, statischer Export `output: "export"`)

> Dieses Dokument ist eine technische Bestandsaufnahme, keine Rechtsberatung. Alle mit
> **ZU ERGÄNZEN** / **ZU PRÜFEN** markierten Punkte (im Code als `<Todo>` / `<Check>`, auf der
> Website gelb hervorgehoben) müssen vor dem Livegang vom Betreiber bzw. einer rechtskundigen
> Person geklärt werden.

---

## 1. Ergebnis in Kürze

| Bereich | Vorher | Nachher |
|---|---|---|
| Externe Verbindungen vor Einwilligung | **Google reCAPTCHA** (`www.google.com`, `www.gstatic.com`) beim Aufruf von `/de/kontakt-formular/` | **keine** auf allen 11 Seiten (Browser-Test, siehe Abschnitt 5) |
| Cookies vor Einwilligung | keine im Test (mit echtem Site-Key setzt reCAPTCHA `_GRECAPTCHA`) | keine |
| LocalStorage / SessionStorage | `activeNavIndex` beim Klick auf einen Navigationspunkt | nichts; nur `cc-consent`, wenn der Nutzer „Auswahl merken“ aktiv ankreuzt |
| AdSimple | Datenschutzerklärung und Impressum aus dem AdSimple-Generator (inkl. Tracking-Parameter `tid=123037921` in Links und Quellenhinweisen) | vollständig entfernt, beide Seiten eigenständig neu geschrieben |
| Cookie-Banner | `react-cookie-consent` installiert, Banner auskommentiert, ungenutzte `CookieGate`/`CookieConsentContext` | entfernt; ein globaler Banner ist nicht erforderlich (siehe Abschnitt 4) |
| Google Maps | keine Einbettung (nur externe Links); auskommentierter Geoapify-Kartenversuch | Zwei-Klick-Einbettung mit lokalem Platzhalter, Hinweistext und Widerruf |
| Google Fonts | Datenschutzerklärung behauptete eine Google-Fonts-Nutzung | Fonts werden über `next/font` beim Build lokal eingebunden, ohne Verbindung zu Google (verifiziert); Text korrigiert |

---

## 2. Bestandsaufnahme (Befunde)

### 2.1 Cookies und Speicher im Browser
- **Kein Cookie wird von der Website selbst gesetzt.** next-intl-Middleware ist deaktiviert (`src/middleware.ts.disabled`), daher auch kein `NEXT_LOCALE`-Cookie.
- `src/components/ui/MainNavigation/components/NavItems.tsx` schrieb `activeNavIndex` in den LocalStorage. Diese Speicherung war für den Dienst nicht unbedingt erforderlich (§ 165 Abs. 3 TKG 2021). **Entfernt:** Der aktive Menüpunkt wird jetzt aus der URL abgeleitet.
- `src/components/Cookies/*`: `CookieBanner` (react-cookie-consent, Cookie `cookieConsent`, 150 Tage), `CookieGate` (importierte `js-cookie`, das nicht installiert war) und `CookieConsentContext` waren ungenutzt oder auskommentiert. **Entfernt**, ebenso die Pakete `react-cookie-consent` und `@types/js-cookie`.

### 2.2 Externe Skripte, APIs und Netzwerkverbindungen
| Dienst | Fundstelle | Wann wird verbunden | Status |
|---|---|---|---|
| Google reCAPTCHA v2 | `src/components/Forms/ContactForm.tsx` (`react-google-recaptcha`) | **vorher: sofort beim Seitenaufruf** | jetzt Zwei-Klick |
| EmailJS (`api.emailjs.com`) | `src/app/utils/sendEmailjs.ts` | erst beim Absenden des Formulars (aktive Handlung des Nutzers) | unverändert, in der Datenschutzerklärung beschrieben |
| Google Maps (Embed) | neu: `src/components/Consent/GoogleMapsEmbed.tsx` | erst nach Klick auf „Karte laden“ | neu |
| Geoapify / MapTiler | ehem. `src/app/[locale]/kontakt/components/StreetMap/*` | nicht eingebunden (toter Code mit API-Keys) | **gelöscht**, inkl. Pakete `maplibre-gl` und `@vis.gl/react-maplibre` |
| picsum.photos | `messages/de/animals.json` (Platzhalterbilder) | derzeit nicht ausgeliefert (Rassen-Detailseiten sind als `page_.tsx` deaktiviert) | siehe offene Punkte |
| Google Fonts | `src/app/[locale]/layout.tsx` (`next/font/google`) | **nie zur Laufzeit**: Fonts werden beim Build heruntergeladen und lokal ausgeliefert | ok |
| Links (Google Maps, ÖBB, Facebook, Instagram, YouTube, Partnerseiten) | `messages/de/*.json`, `ContactScreen.tsx` | nur beim Klick | ok, in der Datenschutzerklärung erwähnt |

Kein Analytics, kein Tag Manager, kein Pixel, keine Social-Media-Plugins und keine YouTube-Einbettungen gefunden.

### 2.3 Kontaktformular und personenbezogene Daten
- Das Formular fragt Name, E-Mail, Betreff und Nachricht ab und hat eine Pflicht-Checkbox zur Datenschutzerklärung.
- **Tatsächlich an EmailJS übermittelt** werden `name`, `email`, `message`, `reply_to`, `to_email`, `recaptcha_token` und `timestamp`. Der **Betreff wird nicht übermittelt** (funktionaler Fehler, siehe offene Punkte).
- `console.log("Template params:", …)` hat alle Formulardaten in die Browser-Konsole geschrieben. **Entfernt**, ebenso zwei weitere Debug-Logs.
- `src/app/[locale]/kontakt-formular/action/contact-action.ts` ist eine ungenutzte Server Action (bei statischem Export ohnehin nicht lauffähig).

### 2.4 AdSimple und Generatoren
- `PrivacyDe.tsx` (1.616 Zeilen): AdSimple-Generator-Text (Fassung 20.11.2025-123037921) mit `tid`-Parametern in Links und Quellenhinweis. Er beschrieb Dienste, die so nicht eingesetzt werden (Google Fonts von Google-Servern, reCAPTCHA auf Basis berechtigten Interesses, allgemeine „Webdesign“-Kapitel).
- `ImprintDe.tsx`: Quellenhinweis „Impressum Generator von AdSimple“ mit Link.
- AdSimple-Skripte oder -Netzwerkaufrufe gab es nicht; es handelte sich nur um Text und Links. **Beides wurde vollständig ersetzt.**

### 2.5 Sprachversionen
- Aktiv ist ausschließlich **Deutsch** (`src/i18n/routing.ts`: `locales: ["de"]`, nur `messages/de/`). Englisch ist vorbereitet, aber auskommentiert.
- `datenschutz/page.tsx` rendert für `en` ebenfalls die deutsche Fassung. Wird Englisch aktiviert, braucht es englische Fassungen von Impressum, Datenschutzerklärung und der Zwei-Klick-Texte (die Texte der Consent-Komponenten sind derzeit fest auf Deutsch hinterlegt).

---

## 3. Durchgeführte Änderungen

| Datei | Änderung |
|---|---|
| `src/components/Consent/consent-store.ts` | **neu:** eigenständiger Consent-Speicher pro Dienst. Standardmäßig gilt die Einwilligung nur für den aktuellen Seitenaufruf. Nur bei „Auswahl merken“ wird `localStorage["cc-consent"]` angelegt. |
| `src/components/Consent/useConsent.ts` | **neu:** React-Hook; startet immer mit „keine Einwilligung“, damit das statische HTML nie ein Embed enthält |
| `src/components/Consent/ConsentPlaceholder.tsx` | **neu:** Zwei-Klick-Platzhalter mit Hinweistext, Link zur Datenschutzerklärung, Checkbox „Auswahl merken“ und optionalem lokalem Hintergrundbild |
| `src/components/Consent/GoogleMapsEmbed.tsx` | **neu:** Google-Maps-Embed (ohne API-Key) nach Einwilligung, Platzhalter `/images/map/cc-osm-map.jpg` (lokal, aus OpenStreetMap-Daten, siehe Abschnitt 9), Button „Karte ausblenden und Einwilligung widerrufen“ |
| `src/components/Consent/ConsentSettings.tsx` | **neu:** Übersicht und Widerruf aller Einwilligungen auf der Datenschutzseite |
| `src/components/Legal/LegalParts.tsx` | **neu:** Bausteine für die Rechtstexte inkl. sichtbarer Markierungen `ZU ERGÄNZEN` / `ZU PRÜFEN` (`data-legal-todo`) |
| `src/app/[locale]/kontakt/ContactScreen.tsx` | Karte eingebunden; auskommentierten `CookieGate`/StreetMap-Code entfernt |
| `src/components/Forms/ContactForm.tsx` | reCAPTCHA wird erst nach Klick auf „Spamschutz laden“ gemountet. Widerruf-Button lädt die Seite neu, weil Google globale iframes einfügt, die sich sonst nicht entfernen lassen. Fehlermeldung verweist auf E-Mail/Telefon. Debug-Logs mit Personendaten entfernt. |
| `src/components/ui/MainNavigation/components/NavItems.tsx` | LocalStorage entfernt, aktiver Menüpunkt kommt aus der URL |
| `src/components/PageWrapper.tsx` | `CookieConsentProvider` und Banner-Kommentar entfernt |
| `src/components/Cookies/` | gelöscht |
| `package.json` / `package-lock.json` | `react-cookie-consent` und `@types/js-cookie` entfernt |
| `src/app/[locale]/datenschutz/PrivacyDe.tsx` | vollständig neu, nur tatsächlich eingesetzte Verarbeitungen (13 Abschnitte) |
| `src/app/[locale]/impressum/screens/ImprintDe.tsx` | vollständig neu: § 5 ECG, § 25 MedienG, Bildnachweise, ohne AdSimple |

---

## 4. Ist ein globaler Cookie-Banner nötig? Nein.

Gemäß § 165 Abs. 3 TKG 2021 ist eine Einwilligung nur für Speicher- und Lesezugriffe auf dem Endgerät erforderlich, die nicht unbedingt nötig sind. Einwilligungspflichtige Datenübermittlungen an Dritte (Art. 6 DSGVO) gibt es nur bei Google Maps und Google reCAPTCHA. Beide werden jetzt **kontextbezogen per Zwei-Klick** abgefragt, genau dort, wo der Dienst gebraucht wird. Darüber hinaus gibt es kein Tracking, keine Analyse und keine Werbung. Ein globaler Banner würde daher nichts abfragen, was nicht schon lokal abgefragt wird. Er wurde bewusst **nicht** implementiert.

Wird später ein Analyse-, Werbe- oder Social-Media-Dienst ergänzt, muss diese Bewertung neu erfolgen.

---

## 5. Verifikation mit Browser-Netzwerktests

**Vorgehen:** statischer Build (`npm run build`), Auslieferung von `out/` über einen lokalen HTTP-Server, Headless Chromium (Playwright). Für jede Seite wurde ein frischer Browser-Kontext ohne Vorbelastung verwendet; die Seite wurde komplett gescrollt und auf `networkidle` gewartet. Protokolliert wurden alle Requests an fremde Hosts, alle Cookies sowie LocalStorage und SessionStorage.

Geprüfte Seiten: `/de/`, `/de/ueber-uns/`, `/de/haus-und-hof/`, `/de/tiere/`, `/de/news/`, eine News-Detailseite, `/de/mitmachen/`, `/de/kontakt/`, `/de/kontakt-formular/`, `/de/impressum/`, `/de/datenschutz/`.

| Test | Vorher | Nachher |
|---|---|---|
| Fremde Requests vor Einwilligung (11 Seiten) | `/de/kontakt-formular/`: `www.google.com/recaptcha/api.js`, `www.gstatic.com/recaptcha/…` | **0 auf allen Seiten** |
| Cookies vor Einwilligung | 0 | **0** |
| Local-/SessionStorage vor Einwilligung, auch nach Klick auf die Navigation | `activeNavIndex` (laut Code) | **leer** |
| Klick „Karte laden“ | – | Verbindungen zu `www.google.com`, `maps.gstatic.com`, `maps.googleapis.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `places.googleapis.com` |
| Karte widerrufen | – | iframe entfernt, nach Reload weiter ausgeblendet |
| „Auswahl merken“ + Karte laden | – | `cc-consent=["google-maps"]`, Karte nach Reload sichtbar |
| Widerruf auf `/de/datenschutz/` | – | `cc-consent` gelöscht, Kontaktseite ohne Google-Verbindung |
| Klick „Spamschutz laden“ (mit Googles öffentlichem Test-Site-Key) | – | `www.google.com`, `www.gstatic.com`, `fonts.gstatic.com`, Cookie `_GRECAPTCHA` |
| reCAPTCHA widerrufen | – | Seite neu geladen, 0 fremde Requests, 0 iframes |

`tsc --noEmit` und `next lint` laufen ohne Fehler.

Hinweis: Das Hosting selbst (Server-Header, CDN, eventuelle Hoster-Statistiken) ließ sich lokal nicht testen. Bitte nach dem Deployment die Netzwerkanalyse in den Browser-Entwicklertools auf der Live-Domain wiederholen.

---

## 6. Offene Punkte

### 6.1 Rechtlich (vom Betreiber bzw. einer rechtskundigen Person zu klären)
1. **Verantwortlicher / Rechtsform:** Claus Wiesinger als Einzelperson (landwirtschaftlicher Betrieb) oder ein Verein/eine Gemeinschaft „Camp Currie“? Bei einem Verein: Vereinsname, ZVR-Zahl, vertretungsbefugte Organe (Impressum + Datenschutz).
2. **Impressum § 5 ECG:** UID-Nummer, Firmenbuch (nur falls eingetragen, dann auch § 14 UGB), Kammerzugehörigkeit (Landwirtschaftskammer OÖ?), gewerbliche Tätigkeiten neben der Landwirtschaft (z. B. „Pferderast“, Beherbergung) inkl. Gewerbebehörde und Verweis auf die GewO.
3. **Bio-Kennzeichnung:** Die Startseite wirbt mit „Wir sind Bio zertifiziert“. Name und Code der Bio-Kontrollstelle angeben (Pflichtangabe nach EU-Öko-VO prüfen).
4. **§ 25 MedienG:** vorgeschlagene „grundlegende Richtung“ bestätigen oder auf die Angaben einer „kleinen Website“ reduzieren.
5. **Hosting (world4you):** Anbieter, Log-Speicherdauer (2 Wochen laut world4you-FAQ) und Rechtsgrundlage (Art. 6 Abs. 1 lit. f) sind eingetragen. Offen: die AV-Vereinbarung im Kundenbereich my.world4you.com unter „Dein Benutzer > Kundendaten“ digital abschließen.
6. **EmailJS:** Vertragspartner und Sitz, Auftragsverarbeitungsvertrag, Drittlandübermittlung und Garantien, Speicherdauer im EmailJS-Verlauf (im Konto prüfen bzw. deaktivieren).
7. **Rechtsgrundlage Kontaktformular:** Die bisherige Erklärung und die Checkbox stützen sich auf eine Einwilligung (Art. 6 Abs. 1 lit. a). Für Anfragen zu Mitgliedschaft, Kauf oder Patenschaft kommt lit. b in Betracht. Rechtsgrundlage und Checkbox-Text aufeinander abstimmen.
8. **E-Mail-Postfach:** Anbieter des Empfangspostfachs (GMX?) und Speicherdauer eingehender Anfragen festlegen.
9. **Google:** Den aktuellen DPF-Zertifizierungsstatus von Google LLC und die Speicherdauern laut Google ergänzen.
10. **Facebook-/Instagram-Seiten:** Information zur gemeinsamen Verantwortlichkeit mit Meta (EuGH C-210/16, Seiten-Insights) prüfen.
11. ~~Platzhalterbild der Karte~~ – **erledigt** (siehe Abschnitt 9): ersetzt durch eine eigene OSM-Vorschau. Das Google-Luftbild der Hofkarte wurde ebenfalls ersetzt (siehe Abschnitt 10).
12. **OS-Plattform-Link:** Die EU-Plattform zur Online-Streitbeilegung wurde 2025 eingestellt. Daher wurde kein Link aufgenommen. Bitte bestätigen.
13. **Stand-Datum** der Datenschutzerklärung eintragen.

### 6.2 Technisch
1. **Umgebungsvariablen beim Build:** Fehlt `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, stürzt das Formular nach dem Klick auf „Spamschutz laden“ ab (react-google-recaptcha ohne Site-Key). Im Deployment sicherstellen, dass alle `NEXT_PUBLIC_EMAILJS_*`- und reCAPTCHA-Variablen gesetzt sind.
2. **Betreff wird nicht übertragen:** `subjectId` fehlt in den `templateParams` an EmailJS (`ContactForm.tsx`). Das ist nicht datenschutzrelevant, aber ein funktionaler Fehler.
3. **reCAPTCHA-Alternative:** Für maximale Datensparsamkeit könnte reCAPTCHA durch einen lokalen Spamschutz ersetzt werden (Honeypot-Feld + Zeitprüfung). Vorher prüfen, ob die EmailJS-Vorlage serverseitig eine reCAPTCHA-Prüfung verlangt.
4. **Kartencode mit API-Keys gelöscht** (StreetMap + Pakete). Die Schlüssel für Geoapify und MapTiler stehen aber weiterhin in der Git-Historie: Beim jeweiligen Anbieter widerrufen bzw. die Konten löschen, falls nicht mehr genutzt.
5. **picsum.photos-Platzhalter** in `messages/de/animals.json`: Vor einer Aktivierung der Rassen-Detailseiten durch lokale Bilder ersetzen, sonst entstehen Verbindungen zu einem Drittanbieter.
6. **Sprachversionen:** Bei Aktivierung von Englisch die Rechtstexte und Consent-Texte übersetzen. Die Texte liegen derzeit in den Komponenten, nicht in `messages/`.
7. **Hosting-Konfiguration:** Es gibt keine Root-Seite `/` (Weiterleitung auf `/de/` muss der Hoster übernehmen). Empfohlene Header: `Referrer-Policy: strict-origin-when-cross-origin`, optional eine Content-Security-Policy, die `google.com`/`gstatic.com` nur in `frame-src`/`script-src` erlaubt.
8. `PrivacyPolicyCheckbox.tsx` verlinkt fest auf `/de/datenschutz`. Bei weiteren Sprachen locale-abhängig machen.
9. `README.md` erwähnt noch Formspree als Formular-Dienst. Veraltet, tatsächlich wird EmailJS genutzt.
10. Ungenutzte Server Action `kontakt-formular/action/contact-action.ts` kann entfernt werden.

---

## 7. Test reproduzieren

```bash
npm run build                      # mit gesetzten NEXT_PUBLIC_*-Variablen
npx serve out -l 4173              # oder: cd out && python3 -m http.server 4173
```
Dann im Browser (privates Fenster) die Entwicklertools öffnen, Tab „Netzwerk“ mit „Cache deaktivieren“, und jede Seite aufrufen. Vor einem Klick auf „Karte laden“ bzw. „Spamschutz laden“ dürfen nur Anfragen an die eigene Domain erscheinen. Unter „Anwendung“ dürfen weder Cookies noch Storage-Einträge vorhanden sein.

---

## 8. Nachtrag: reCAPTCHA entfernt, Kontaktformular ohne Einwilligungs-Checkbox

- **Google reCAPTCHA vollständig entfernt** (inkl. `react-google-recaptcha`, `@types/react-google-recaptcha`, Consent-Eintrag `google-recaptcha`). Hintergrund: BVwG 13.09.2024, W298 2274626-1/8E (reCAPTCHA ohne vorherige Einwilligung unzulässig) und Ziel „ohne Consent-Banner“. Ersatz: lokaler Spamschutz in `ContactForm.tsx` / `validation.ts` (`isLikelyBot`) – Honeypot-Feld `website` + Mindestausfüllzeit 3 s; Bots erhalten eine Schein-Erfolgsmeldung, es wird nichts gesendet. Einschränkung: Schützt nicht vor direkten Aufrufen der EmailJS-API; dafür greifen die IP-Rate-Limits von EmailJS.
- **Einwilligungs-Checkbox ersetzt** durch reinen Datenschutzhinweis (`PrivacyNotice.tsx`, Texte in `messages/de/contact-form.json`). Rechtsgrundlage jetzt Art. 6 Abs. 1 lit. f (allgemeine Anfragen) bzw. lit. b (vertragsbezogene Anfragen).
- **Betreff wird jetzt an EmailJS übermittelt** (`subject`, aus `emailSubject` der Auswahl). In der EmailJS-Vorlage `{{subject}}` einbauen, sonst wird er nicht angezeigt.
- **Datenschutzerklärung:** EmailJS Pte. Ltd. (Singapur), Server in den USA (AWS), SCCs, Unterauftragsverarbeiter, DPA als Teil der Nutzungsbedingungen; Löschfrist Anfragen 6 Monate nach Abschluss; neuer Abschnitt 7 „Spamschutz“.
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` wird nicht mehr benötigt (Punkt 6.2.1 entfällt für reCAPTCHA).

**Pflicht im EmailJS-Dashboard:** Falls in der Vorlage unter *Settings* die reCAPTCHA-Prüfung aktiviert ist, **deaktivieren** – sonst lehnt EmailJS alle Nachrichten ab. Empfohlen: dort auch „Email History“/Speicherung deaktivieren.

**Noch offen:** E-Mail-Anbieter des Postfachs, verbundener Versanddienst („Email Services“), Status Versandverlauf, Abgleich der EmailJS-Anschrift.

## 9. Nachtrag: OpenStreetMap-Kartenvorschau (05.12.2026)

- **Vorher:** Platzhalter der Kontaktseite war ein Google-Satelliten-Screenshot (`cc-google-map.jpg`, gelöscht).
- **Jetzt:** `public/images/map/cc-osm-map.jpg` (1280×720, 94 KB), einmalig erzeugt aus 32 Kacheln des OSM-Standardstils (tile.openstreetmap.org, eigener User-Agent, kein Bulk-Download), auf Zoom ≈ 16,6 skaliert, damit Ausschnitt und Markerposition dem alten Bild entsprechen. Standort laut OSM: Gebäude „Ottensschlag 16“ (48.39256, 14.88803). Der Marker ist selbst gezeichnet (kein Google-Pin).
- **Lizenz:** OSM-Daten unter ODbL; Pflicht ist der Vermerk „© OpenStreetMap-Mitwirkende“ mit Hinweis auf die ODbL (https://www.openstreetmap.org/copyright). Angebracht direkt unten rechts auf der Vorschau (`backgroundCredit` in `ConsentPlaceholder`) sowie in den Bildnachweisen des Impressums.
- **Datenschutzerklärung Abschnitt 8:** Text zum Vorschaubild ergänzt (lokal, aus OSM-Daten, keine Verbindung zu Google oder OSM). Abschnitt 9: OSM-Lizenzlink als externer Link genannt.
- **Netzwerktest:** siehe unten bzw. Abschnitt 4 – vor Einwilligung keine Anfragen an Google- oder OSM-Server.

## 10. Nachtrag: Hofkarte mit basemap.at-Orthofoto (05.12.2026)

- **Grund:** Die interaktive Hofkarte auf „Haus und Hof“ nutzte einen Google-Satelliten-Screenshot (`cc-google-map.png`) ohne vollständigen Quellenvermerk. Laut Google-Geo-Richtlinien fällt die Satellitenansicht unter die Einschränkungen von Google Earth (keine kommerzielle/werbliche Nutzung, Firmenprofile ausdrücklich ausgeschlossen); zudem wäre die vollständige Attribution inkl. Bildlieferanten direkt am Bild nötig.
- **Jetzt:** `public/images/map/cc-basemap-orthofoto.jpg` (1666×959, 376 KB) aus dem Orthofoto-Layer `bmaporthofoto30cm` von basemap.at (WMTS laut GetCapabilities, Web Mercator). Einmalig aus 112 Kacheln (Zoom 18) erzeugt und verkleinert.
- **Lizenz:** basemap.at, Open Government Data Österreich, CC BY 4.0, kommerzielle Nutzung erlaubt. Pflichtvermerk „Datenquelle: basemap.at“ mit Link auf https://basemap.at/ – angebracht unten rechts direkt auf der Karte (`attribution`-Prop in `InteractiveMap`) sowie in den Bildnachweisen des Impressums inkl. Hinweis auf die Änderungen (Ausschnitt, Marker, Flächen).
- **Ausrichtung:** Ausschnitt per Bildkorrelation exakt am alten Google-Bild ausgerichtet (Maßstab 0,9975 bezogen auf Zoom 17, pixelgenauer Versatz). Dadurch bleiben die Flächenkoordinaten in `haus-und-hof/data/mapType.ts` unverändert gültig; Sichtkontrolle mit allen Flächen durchgeführt.
- **Marker:** selbst gezeichnet, Position Gebäude „Ottensschlag 16“ laut OSM (48.39256, 14.88803).
- `cc-google-map.png` gelöscht; keine Google-Bildinhalte mehr im Projekt.

