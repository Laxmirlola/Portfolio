import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "400", "700", "900"],
});

const SITE_URL = "https://portfolio-ten-theta-52.vercel.app";
const DESCRIPTION =
  "Laxmirlola Behera, full stack developer (B.Tech CSE, KIIT, 2026). Projects in React, Node.js, Spring Boot, FastAPI and AI (RAG, LLM APIs). Open to full-time developer roles.";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className}`}>{children}</body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Laxmirlola Behera | Full Stack Developer",
    template: "%s | Laxmirlola Behera",
  },
  description: DESCRIPTION,
  keywords: [
    "Laxmirlola Behera",
    "full stack developer",
    "React",
    "Node.js",
    "Spring Boot",
    "FastAPI",
    "RAG",
    "KIIT",
    "fresher",
  ],
  icons: {
    icon: "/flower.ico",
  },
  applicationName: "Laxmirlola Behera Portfolio",
  authors: [
    {
      name: "Laxmirlola Behera",
      url: "https://www.linkedin.com/in/laxmirlola-behera/",
    },
  ],
  creator: "Laxmirlola Behera",
  publisher: "Laxmirlola Behera",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Laxmirlola Behera | Full Stack Developer",
    description: DESCRIPTION,
    siteName: "Laxmirlola Behera",
  },
  twitter: {
    card: "summary",
    title: "Laxmirlola Behera | Full Stack Developer",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#120012",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};
