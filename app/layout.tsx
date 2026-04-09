import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PlatformBootstrap from "@/components/PlatformBootstrap";
import { ViewTransitions } from "next-view-transitions";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import AnimationProvider from "@/components/providers/AnimationProvider";
import DynamicCursorGlow from "@/components/ui/DynamicCursorGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://apexdriveacademy.com"),
  title: {
    default: "Apex Drive Academy — Smart Driving Lessons",
    template: "%s | Apex Drive Academy",
  },
  alternates: {
    canonical: "./",
  },
  description:
    "Learn to drive with Apex Drive Academy. Dynamic scheduling, transparent rubric tracking, flexible split payments, and instructor matching that actually works.",
  keywords: [
    "driving school",
    "driving lessons",
    "learn to drive",
    "driving instructor",
    "road test preparation",
    "teen drivers",
  ],
  openGraph: {
    title: "Apex Drive Academy",
    description: "The smartest driving school in the city.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Apex Drive Academy — Platform Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Drive Academy — Smart Driving Lessons",
    description: "Learn to drive with the city's highest-rated instructors. Dynamic scheduling and rubric tracking.",
    images: ["/logo.png"], // Twitter will use the full width from OG fallback
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1631",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning={true}>
        <head>
          <link rel="preconnect" href="https://maps.googleapis.com" />
          <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
          {/* Preemptive Asset Priming: Download the high-fidelity hero model while the JS hydrates */}
          <link rel="preload" href="/models/Volkswagen_T-Roc_fast.obj" as="fetch" crossOrigin="anonymous" />
        </head>
        <body className={`${inter.variable} ${montserrat.variable} bg-brand-dark text-brand-off-white font-sans antialiased min-h-screen`}>
          <noscript>
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, padding: '12px', textAlign: 'center', background: '#F5A623', color: '#0E1631', fontWeight: 'bold', zIndex: 99999 }}>
              Apex Drive Academy requires JavaScript to function. Please enable it in your browser settings for the full 3D experience.
            </div>
          </noscript>
          <SmoothScrollProvider>
            <AnimationProvider>
              {/* Accessibility: Skip to Content Link for keyboard users */}
              <a href="#main-content" className="skip-to-content">
                Skip to content
              </a>

              {/* Boots the Composite Pattern module tree on first render */}
              <PlatformBootstrap />
              <DynamicCursorGlow />
              <Navbar />
              <main id="main-content" className="relative pt-16">
                {children}
              </main>

              <Footer />
            </AnimationProvider>
          </SmoothScrollProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
