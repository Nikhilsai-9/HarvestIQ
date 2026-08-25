import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import GlobalChatbot from "@/components/GlobalChatbot";
import "./globals.css";

export const metadata: Metadata = {
  title: "HarvestIQ — Agricultural Decision Intelligence",
  description: "Simulate uncertain farming conditions, compare possible outcomes, understand downside risk, and choose resilient farming strategies.",
  icons: {
    icon: "/harvestiq-icon.png",
    shortcut: "/harvestiq-icon.png",
    apple: "/harvestiq-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen">
        <LanguageProvider>
          <AuthProvider>
            {children}
            <GlobalChatbot />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
