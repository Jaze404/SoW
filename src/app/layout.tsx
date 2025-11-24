import type { Metadata } from "next";
import { Poppins, Noto_Serif, Roboto, Raleway } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import LayoutWrapper from "@/components/LayoutWrapper";

// Kelly font stack - Primary fonts
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Serif font for special content
const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Konkani Platform - Connect Artists & Event Organizers",
  description: "Discover talented Konkani artists, create memorable cultural events, and celebrate our rich heritage. Join the premier platform for Konkani community connections.",
  keywords: ["Konkani", "artists", "events", "cultural", "community", "music", "dance", "heritage"],
  authors: [{ name: "Konkani Platform Team" }],
  openGraph: {
    title: "Konkani Platform - Connect Artists & Event Organizers",
    description: "Discover talented Konkani artists, create memorable cultural events, and celebrate our rich heritage.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${raleway.variable} ${poppins.variable} ${notoSerif.variable} bg-duotone-neutral-50`}>
      <body className="font-sans antialiased bg-duotone-neutral-50 dark:bg-black text-duotone-neutral-900 dark:text-gray-100" suppressHydrationWarning={true}>
        <ThemeProvider>
        <LanguageProvider>
            <LayoutWrapper>
            {children}
            </LayoutWrapper>
        </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}