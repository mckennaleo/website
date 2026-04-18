import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "@/app/globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Léo McKenna — Basso Cantante",
  description: "Personal website of Léo McKenna, Canadian bass-baritone based in Paris. Performing with Ensemble Aedes, Les Métaboles, and across Europe and North America.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={geist.variable}>
        <Providers>
          <Navigation />
          <main className="min-h-screen bg-cream">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
