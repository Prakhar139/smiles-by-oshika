import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientProviders from "@/components/ClientProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Smiles By Oshika | Dr. Oshika Rai - Dentist (BDS)",
  description:
    "Dr. Oshika Rai is a passionate BDS-qualified dentist with expertise in root canal treatment, cosmetic dentistry, teeth cleaning, and more. Book a consultation today.",
  keywords: [
    "dentist",
    "dental care",
    "BDS",
    "root canal",
    "teeth cleaning",
    "cosmetic dentistry",
    "Dr. Oshika Rai",
    "smiles by oshika",
  ],
  openGraph: {
    title: "Smiles By Oshika | Dr. Oshika Rai - Dentist",
    description:
      "Quality dental care with a gentle, patient-first approach. Book your consultation with Dr. Oshika Rai.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClientProviders>
          <Navbar />
          <main className="flex-1 pt-16 sm:pt-20">{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}
