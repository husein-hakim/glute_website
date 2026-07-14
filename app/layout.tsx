import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://buttmaxx.app"),
  title: { default: "ButtMaxx — AI Glute Workout App", template: "%s" },
  description: "Personalized glute workout plans, clothes-on progress scans, nutrition support, and Coach Ava for iPhone.",
  applicationName: "ButtMaxx",
  category: "Health & Fitness",
  keywords: ["glute workout app", "personalized glute workout plan", "butt workout", "AI workout planner", "glute workout for women"],
  icons: { icon: "/assets/buttmaxx-icon.png", apple: "/assets/buttmaxx-icon.png" },
  openGraph: { type: "website", siteName: "ButtMaxx", locale: "en_US", title: "ButtMaxx — Stop guessing. Grow with a plan.", description: "AI glute training built around your goals, equipment, schedule, and progress.", images: [{ url: "/og.png", width: 1200, height: 630, alt: "ButtMaxx — Stop guessing. Grow with a plan." }] },
  twitter: { card: "summary_large_image", title: "ButtMaxx — AI Glute Workout App", description: "Stop guessing. Grow with a plan.", images: ["/og.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fff6f8", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
