import type { Metadata } from "next";
import "./globals.css";
import ChatBox from "@/ui/ChatBox";

export const metadata: Metadata = {
  title: "هوتی بات | Hotibot ",
  description: "Hotibot",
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
        <>
          {children}
          <ChatBox />
        </>
      </body>
    </html>
  );
}
