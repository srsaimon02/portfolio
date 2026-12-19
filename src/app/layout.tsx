import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saimon",
  description: "Saimon, computer science student. Draw some walls and watch breadth-first search find its way through them.",
  icons: { icon: "/logo_animated.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="font-sans text-ink bg-white antialiased">
        {children}
      </body>
    </html>
  );
}