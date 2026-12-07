import type { Metadata } from "next";
import { Inter_Tight, EB_Garamond } from "next/font/google";
import "@/app/globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const label = EB_Garamond({
  variable: "--font-label",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Léo McKenna — Basso Cantante",
  description: "Personal website of Léo McKenna, Canadian bass-baritone based in Paris. Performing with Ensemble Aedes, Les Métaboles, and across Europe and North America.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${display.variable} ${label.variable}`}>
        <Providers>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
