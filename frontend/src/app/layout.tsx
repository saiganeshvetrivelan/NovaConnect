import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaConnect",
  description: "Courses, assignments and campus communication",
};

import { AppProvider } from "./context/AppContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
