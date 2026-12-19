import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOVIEYEAR | כל סרט. כל שנה.",
  description: "גלו חברות הפקה וסרטים מכל תקופות הקולנוע.",
  applicationName: "MOVIEYEAR"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
