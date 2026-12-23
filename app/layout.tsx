import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravi Teja Muppirisetty | Data Analytics & Data Science",
  description:
    "Data Science Intern at Innomatics Research Labs. Computer Science graduate building practical data analytics, machine learning, and Python projects.",
  openGraph: {
    title: "Ravi Teja Muppirisetty | Data Analytics & Data Science",
    description:
      "Data Science Intern · Python · SQL · Machine Learning · Data Analytics",
    url: "https://portfolio-22r01a6248s-projects.vercel.app/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
