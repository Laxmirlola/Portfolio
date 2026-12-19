import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "400", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.svg" sizes="any" />
      </head>
      <body className={`${poppins.className}`}>{children}</body>
    </html>
  );
}

export const metadata: Metadata = {
  title: {
    default: "Laxmirlola Behera ✷ Portfolio",
    template: "%s - Laxmirlola Behera",
  },
  description:
    "Laxmirlola Behera — Full Stack Developer (Java, Spring Boot, React, Node.js) building AI-powered applications. B.Tech CSE, KIIT University, 2026. Projects, skills and contact.",
  keywords: [
    "Laxmirlola Behera",
    "Full Stack Developer",
    "Java",
    "Spring Boot",
    "React",
    "AI",
    "KIIT",
    "Portfolio",
  ],
  openGraph: {
    title: "Laxmirlola Behera | Full Stack Developer",
    description:
      "Full-stack developer building AI-powered apps with Java, Spring Boot, React and Node.js.",
    url: "https://portfolio-ten-theta-52.vercel.app/",
    siteName: "Laxmirlola Behera",
    type: "website",
  },
  icons: {
    icon: "./flower.ico",
  },
  applicationName: "Laxmirlola Behera Portfolio",
  authors: [
    {
      name: "Laxmirlola Behera",
      url: "https://www.linkedin.com/in/laxmirlola-behera/",
    },
  ],
  generator: "Next.js",
  referrer: "origin",
  themeColor: "#120012",
  colorScheme: "dark",
  viewport: "width=device-width, initial-scale=1",
  creator: "Laxmirlola Behera",
  publisher: "Laxmirlola Behera",
};
