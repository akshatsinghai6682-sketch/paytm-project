import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "../provider";
import { Navbar } from "../components/Navbar";

export const metadata: Metadata = {
  title: "PayFlow Wallet",
  description: "Secure, real-time digital wallet and e-commerce platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <Providers>
        <body className="font-sans antialiased">
          <div className="min-w-screen min-h-screen bg-surface">
            <Navbar />
            {children}
          </div>
        </body>
      </Providers>
    </html>
  );
}
