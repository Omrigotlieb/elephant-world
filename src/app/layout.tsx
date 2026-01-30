import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elephant World - Learn About Elephants for Kids!",
  description: "Discover amazing elephant facts, meet different species, and learn how to help save these gentle giants! An educational website for kids ages 6-12.",
  keywords: ["elephants", "kids", "education", "animals", "wildlife", "conservation", "african elephant", "asian elephant"],
  authors: [{ name: "Elephant World" }],
  openGraph: {
    title: "Elephant World - Learn About Elephants for Kids!",
    description: "Discover amazing elephant facts, meet different species, and learn how to help save these gentle giants!",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
