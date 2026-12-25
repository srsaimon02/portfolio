import type { Metadata } from "next";
import "./globals.css";
 
export const metadata: Metadata = {
  metadataBase: new URL("https://www.saimonsadequr.com"),
  title: "Saimon",
  description: "Saimon Sadequr Rahman, final-year computer science student at the University of Nottingham. Projects and resume.",
  icons: { icon: "/logo.svg" },
  openGraph: { type: "website", siteName: "Saimon" },
  twitter: { card: "summary_large_image" },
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
 