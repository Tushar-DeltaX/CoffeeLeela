import type { Metadata, Viewport } from "next";
import { Anton, Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coffee Leela — Brewed with Love. | Rajendra Nagar, Sahibabad",
  description:
    "Coffee Leela in Sector 3, Rajendra Nagar, Sahibabad, Ghaziabad. Desi hot Cloud Coffee, specialty iced espresso fusions, pizzas, momos, sliders, burgers & desserts.",
  openGraph: {
    title: "Coffee Leela — Brewed with Love.",
    description: "A little coffee. A lot of moments. Sector 3, Rajendra Nagar, Sahibabad.",
    type: "website",
    locale: "en_IN",
    siteName: "Coffee Leela",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6EDE3" },
    { media: "(prefers-color-scheme: dark)", color: "#1A0A0F" },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Default theme matches the reference video's warm cream editorial canvas.
 * Persists user toggle cleanly in localStorage with zero flash.
 */
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('coffee-leela-theme');
    var theme = (stored === 'dark' || stored === 'light') ? stored : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${anton.variable} ${barlowCondensed.variable} ${dmSans.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#E31837] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
