import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { brand, description } from "@/lib/client-content";
import { WhatsAppChat } from "@/components/whatsapp-chat";
import { ConsultationProvider } from "@/components/consultation-dialog";
import "lenis/dist/lenis.css";
import "../styles.css";

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "400 750",
  display: "swap",
  adjustFontFallback: false,
  variable: "--site-sans",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "600", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: false,
  variable: "--site-serif",
});

export const metadata: Metadata = {
  title: brand,
  description,
  openGraph: { type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable + " " + cormorant.variable}>
      <body>
        <ConsultationProvider>
          {children}
          <WhatsAppChat />
        </ConsultationProvider>
      </body>
    </html>
  );
}
