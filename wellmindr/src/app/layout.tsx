// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WellMindr - Meds Reminder",
  description: "Never miss a dose again.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex justify-center min-h-screen bg-gray-50">
        {/* The children prop (your pages) will be wrapped in a fixed-width container 
            to simulate a mobile screen for a better design experience. */}
        <div className="w-full max-w-sm bg-white shadow-xl h-screen overflow-y-auto">
          {children}
        </div>
      </body>
    </html>
  );
}