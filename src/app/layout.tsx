import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TalenMo – Your Recruitment Partner for MSME Growth",
  description:
    "TalenMo supports growing businesses with reliable recruitment solutions from sourcing and screening to placement.",
  keywords: ["recruitment", "talent", "MSME", "hiring", "Nigeria", "Lagos"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}