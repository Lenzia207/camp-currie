import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Locale, routing } from '@/i18n/routing';
import { Annie_Use_Your_Telescope, Anton, Anton_SC, Roboto_Flex } from 'next/font/google';
import '../globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-anton',
});

const antonSC = Anton_SC({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-anton-sc',
});

const annie = Annie_Use_Your_Telescope({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-annie',
});

const roboto = Roboto_Flex({
  weight: ['200', '400', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'de' }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${anton.variable} ${antonSC.variable} ${annie.variable} ${roboto.variable} font-sans`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
