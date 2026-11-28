import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaik Rasheed Baba | Data Science & AI/ML Engineer",
  description:
    "Portfolio of Shaik Rasheed Baba — B.E. Data Science graduate building RAG pipelines, ML models, and edge computer vision. Open to entry-level Data Science, AI/ML, and Data Analytics roles in Hyderabad.",
  keywords: [
    "Data Science",
    "Machine Learning",
    "AI Engineer",
    "Generative AI",
    "RAG",
    "FAISS",
    "Python",
    "Data Analyst",
    "Power BI",
    "Streamlit",
    "Computer Vision",
    "YOLOv8",
    "Hyderabad",
    "Entry Level",
    "Fresher",
    "Recent Graduate",
  ],
  authors: [{ name: "Shaik Rasheed Baba" }],
  openGraph: {
    title: "Shaik Rasheed Baba | Data Science & AI/ML Portfolio",
    description:
      "B.E. Data Science graduate · RAG pipelines · 85.8% recall XGBoost · Edge AI vision · Open to work in Hyderabad.",
    type: "website",
    url: "https://rasheed-shaik-portfolio.vercel.app",
  },
  twitter: {
    card: "summary",
    title: "Shaik Rasheed Baba | Data Science & AI/ML Portfolio",
    description:
      "B.E. Data Science graduate building AI systems — RAG, ML pipelines, edge vision. Open to work.",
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
