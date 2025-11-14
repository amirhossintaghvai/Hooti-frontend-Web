import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "هوتی بات | Hootibot ",
  description: "Hootibot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
    >
      <body
        className="[&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:bg-gray-100
  [&::-webkit-scrollbar-thumb]:bg-accent/40
  dark:[&::-webkit-scrollbar-track]:bg-neutral-700"
      >
        {children}
      </body>
    </html>
  );
}
