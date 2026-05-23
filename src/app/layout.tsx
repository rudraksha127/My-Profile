import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rudraksh Udiya — Red Ranger | Full-Stack Developer",
  description: "Power Rangers themed portfolio of Rudraksh Udiya — Full-Stack Developer, AWS SME, 7× Certified. IT'S MORPHIN TIME!",
  keywords: ["Rudraksh Udiya", "Power Rangers", "Portfolio", "Full-Stack Developer", "AWS SME", "React", "Next.js"],
  openGraph: {
    title: "Rudraksh Udiya — Red Ranger Portfolio",
    description: "Full-Stack Developer | AWS SME | 7× Certified. IT'S MORPHIN TIME!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="theme-color" content="#000000" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-full bg-black text-white antialiased overflow-x-hidden">
        {/* Atmosphere Layers - Fixed background */}
        <div className="gradient-mesh" />
        <div className="morphin-grid" id="morphin-grid" />
        
        {/* SVG Noise Filter */}
        <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

        {children}
      </body>
    </html>
  );
}
