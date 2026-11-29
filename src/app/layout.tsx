import type { Metadata } from "next";
import "./globals.css";
import { geistMono, geistSans } from "@/lib/fonts";

const description =
  "Software Engineer. Incoming at Mastercard, Computer Science at the University of Guelph.";

// The preview image comes from ./opengraph-image.tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://marcusgeorgievski.com"),
  title: "Marcus Georgievski",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Marcus Georgievski",
    description,
    url: "https://marcusgeorgievski.com",
    siteName: "Marcus Georgievski",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcus Georgievski",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <main className="flex min-h-svh w-full flex-col justify-center px-6 py-16 md:px-10">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-20">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
