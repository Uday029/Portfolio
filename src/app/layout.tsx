import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Udayveer Singh Chaudhary | Fresher Developer",
  description: "Portfolio of Udayveer Singh Chaudhary, showcasing a passion for minimal design and full-stack development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-black text-[#f5f5f7] selection:bg-[#f5f5f7] selection:text-black overflow-x-hidden">
        <div className="grain-overlay" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
