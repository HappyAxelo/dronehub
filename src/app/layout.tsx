import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const siteName = "Drone Knowledge & Skills Hub";
const siteDesc =
  "Africa's leading university hub for drone research, training, innovation and autonomous systems — African Centre of Excellence in IoT, University of Rwanda.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dronehub.ur.ac.rw"),
  title: {
    default: `${siteName} — ACEIoT, University of Rwanda`,
    template: `%s — Drone Hub`,
  },
  description: siteDesc,
  keywords: [
    "drone research",
    "UAV",
    "University of Rwanda",
    "ACEIoT",
    "autonomous systems",
    "drone training Africa",
    "photogrammetry",
    "computer vision",
  ],
  openGraph: {
    title: siteName,
    description: siteDesc,
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#003B8E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
