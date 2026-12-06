import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/portfolio";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Bashir Hassan | Full Stack Software Developer",
    template: "%s | Bashir Hassan",
  },
  description:
    "Bashir Hassan is a backend-focused software developer building Go and Python applications, APIs, and practical AI workflows.",
  applicationName: "Bashir Hassan Portfolio",
  authors: [{ name: profile.name, url: profile.site }],
  openGraph: {
    type: "website",
    url: profile.site,
    title: "Bashir Hassan | Full Stack Software Developer",
    description:
      "Selected software projects across Go, Python, web development, and AI workflows.",
    siteName: "Bashir Hassan Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Bashir Hassan | Full Stack Software Developer",
    description:
      "Selected software projects across Go, Python, web development, and AI workflows.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
