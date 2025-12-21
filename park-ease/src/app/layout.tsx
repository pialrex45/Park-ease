import "@styles/globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "@context/AuthContext";
import Navbar from "@components/layout/Navbar";
import Footer from "@components/layout/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Park Ease",
  description: "Frontend-only demo for Park Ease",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col font-sans`}>
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
