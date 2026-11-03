import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaik Rasheed Baba | Data Scientist & AI/ML Engineer",
  description:
    "Portfolio of Shaik Rasheed Baba — Recent Data Science Graduate, Entry-Level Data Analyst, and Junior AI/ML Engineer.",
  keywords: [
    "Data Science",
    "Machine Learning",
    "Data Analyst",
    "Python",
    "Power BI",
    "Streamlit",
    "RAG",
    "Computer Vision",
    "Fresher",
    "Recent Graduate",
    "Hyderabad",
  ],
  authors: [{ name: "Shaik Rasheed Baba" }],
  openGraph: {
    title: "Shaik Rasheed Baba | Portfolio",
    description:
      "Recent Data Science Graduate · Entry-Level Data Analyst · Junior AI/ML Engineer. Immediate joiner.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
