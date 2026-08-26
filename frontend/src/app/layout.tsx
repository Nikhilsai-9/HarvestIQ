import type { Metadata } from "next";
import Script from "next/script";
import { AuthProvider } from "@/context/AuthContext";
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

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-EH8V7P1703";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen">
        <AuthProvider>
          {children}
          <GlobalChatbot />
        </AuthProvider>
      </body>
    </html>
  );
}
