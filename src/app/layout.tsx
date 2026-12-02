import Script from "next/script";
import type { Metadata } from "next";
import content from "@/data/upper-east/vi.json";
import "./globals.css";

export const metadata: Metadata = {
  title: content.title,
  description: content.description,
  icons: { icon: content.darkLogo },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="vi" className="antialiased" suppressHydrationWarning><head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;600&display=swap" /></head><body suppressHydrationWarning>
        <script src="/demo-form.js" async />{children}  <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body></html>;
}
