import type { Metadata } from "next";
import "./globals.css";
 
export const metadata: Metadata = {
  title: "Saimon",
  description: "Saimon Sadequr Rahman, final-year computer science student at the University of Nottingham. Story, projects, resume and contact.",
  icons: { icon: "/logo.svg" },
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
 