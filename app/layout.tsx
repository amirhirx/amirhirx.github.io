import type { Metadata } from "next";
import "./globals.css";
import LocalFont from "next/font/local";

const dastkhatBar = LocalFont({
  src: "../public/assets/fonts/DastkhatBar-Variable.woff2",
});

export const metadata: Metadata = {
  title: "AmirHossein | Software Developer",
  description:
    "AmirHossein is a software developer developer crafting fast, accessible, and beautifully designed web experiences with React, Next.js, and modern tooling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${dastkhatBar.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
