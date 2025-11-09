import { notFound } from "next/navigation";
import { Locale, routing } from "@/i18n/routing";
import {
  Annie_Use_Your_Telescope,
  Anton,
  Anton_SC,
  Roboto_Flex,
} from "next/font/google";
import "../globals.css";
import { getStaticMessages } from "@/i18n/request";
import { TranslationProvider } from "@/i18n/TranslationProvider";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const antonSC = Anton_SC({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton-sc",
});

const annie = Annie_Use_Your_Telescope({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-annie",
});

const roboto = Roboto_Flex({
  weight: ["200", "400", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getStaticMessages(locale);

  return (
    <html
      lang={locale as Locale}
      className={`${anton.variable} ${antonSC.variable} ${annie.variable} ${roboto.variable} font-sans`}
    >
      <body>
        <TranslationProvider locale={locale} messages={messages}>
          {children}
        </TranslationProvider>
      </body>
    </html>
  );
}
