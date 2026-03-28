import type { Metadata } from "next";

import { displayFont, sansFont } from "@/lib/fonts";
import { baseMetadata } from "@/lib/metadata";
import "@/styles/globals.css";

export const metadata: Metadata = baseMetadata;

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="vi">
      <body className={`${sansFont.variable} ${displayFont.variable} font-sans`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Bo qua dieu huong va di den noi dung chinh
        </a>
        {children}
      </body>
    </html>
  );
}
