# Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Workflow with Local (Multi-Languages)

This project is multilanguage which is why strings that refelcts the content of the webpage.
Only store it in the folder messages/[locale]/page-name.json

Thats why its important to never use content inside the project!

### Adding new content to languages

To new strings that are used as content go the ./messages/ and to the corresponding langugae (de / en)
inside the .json file add the new content

For new pages which will lead to ad a new locale file its important to add the new file to the request.ts
``
messages: {
      ...(await import(`../../messages/${locale}/common.json`)).default,
      ...(await import(`../../messages/${locale}/home.json`)).default,
      ...(await import(`../../messages/${locale}/about.json`)).default,
      ...(await import(`../../messages/${locale}/faq.json`)).default,
      ...(await import(`../../messages/${locale}/contact.json`)).default,
      ...(await import(`../../messages/${locale}/footer.json`)).default,
      ...(add new directory)
    }
``

### Adding new language to the project

- Create new folder with the corresponding language (like "fr") and apply the files to it.
- Apply changes in routing.ts for navigation
- Add new langugae in middleware.ts

## Contact Form

Contact form is used by [Formspree](https://formspree.io/)

## Using Contents

<a href="https://iconscout.com/lottie-animations/home-movement-worker" class="text-underline font-size-sm" target="_blank">Home Movement Worker</a> by <a href="https://iconscout.com/de/contributors/tanjilmah/:assets" class="text-underline font-size-sm">Animaio Studio</a> on <a href="https://iconscout.com" class="text-underline font-size-sm">IconScout</a>
