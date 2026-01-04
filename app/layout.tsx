import type { Metadata } from "next";
import { outfit } from "@/lib/font";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "CBE Utilities",
  description: "CBE Utilities",
};

//DEV GUZOGO FIVE
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}
