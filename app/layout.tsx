import type { Metadata } from "next";
import "./globals.css";
import LocalFont from "next/font/local";
import { cn } from "@/lib/utils";

const dastkhatBar = LocalFont({
  src: "../public/assets/fonts/DastkhatBar-Variable.woff2",
});

export const metadata: Metadata = {
  title: "AmirHossein | Software Developer",
  description:
    "AmirHossein is a software developer developer crafting fast, accessible, and beautifully designed web experiences with React, Next.js, and modern tooling.",
  verification: { google: "lya_RLjjoI5V1Tl6kalpM5ik9u-D1h0cjlz2ZIls9tQ" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={cn(
        "h-full",
        "antialiased",
        dastkhatBar.className,
        "font-sans",
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
