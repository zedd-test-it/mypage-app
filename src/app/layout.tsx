import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sam Altman | CEO of OpenAI — Shaping the Future of AI",
  description:
    "Sam Altman — OpenAI CEO, 연쇄 창업가, AI 비전가. AGI 실현을 향한 비전과 투자 기회를 소개합니다.",
  keywords: [
    "Sam Altman",
    "OpenAI",
    "ChatGPT",
    "AI 투자",
    "AGI",
    "인공지능",
    "벤처캐피탈",
  ],
  openGraph: {
    title: "Sam Altman | CEO of OpenAI",
    description:
      "OpenAI CEO 샘 알트먼의 비전, 성과, 그리고 투자 기회를 소개합니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
