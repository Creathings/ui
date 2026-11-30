import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Creathings UI", description: "Component library and design system documentation." };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
