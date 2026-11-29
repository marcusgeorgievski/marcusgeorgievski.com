import type { Metadata } from "next";
import "./globals.css";
import { geistMono, geistSans } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://marcusgeorgievski.com"),
  title: "Marcus Georgievski",
  description: "Personal site",
  openGraph: {
    title: "Marcus Georgievski",
    description: "Personal site",
    url: "https://marcusgeorgievski.com",
    siteName: "My Site",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "My Site",
      },
    ],
    type: "website",
  },
  twitter: {
    title: "Marcus Georgievski",
    description: "Personal site",
    images: ["/og.png"],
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
