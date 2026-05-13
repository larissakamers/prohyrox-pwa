import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PROHYROX",
  description: "Treinamento e acompanhamento de provas Hyrox.",
  manifest: "/manifest.json",
  applicationName: "Prohyrox",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Prohyrox",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/icon.svg?v=2",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body style={{ fontFamily: "var(--font-sans)" }}>
        <div
          style={{
            maxWidth: 430,
            margin: "0 auto",
            minHeight: "100dvh",
            position: "relative",
            background: "#fff",
            borderLeft: "1px solid #000",
            borderRight: "1px solid #000",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
