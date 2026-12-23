import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravi Teja Muppirisetty — Data Analytics & Data Science",
  description: "Portfolio of Ravi Teja Muppirisetty, Data Science Intern at Innomatics Research Labs. Projects in data analytics, machine learning, NLP and Python.",
  openGraph: {
    title: "Ravi Teja Muppirisetty — Data Analytics & Data Science",
    description: "Data Science Intern · Python · SQL · Analytics · Machine Learning",
    url: "https://portfolio-three-jade-r3sr07gl9e.vercel.app/",
    siteName: "Ravi Teja Muppirisetty Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}