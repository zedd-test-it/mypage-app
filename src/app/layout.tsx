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
  title: "홍길동 | Frontend Developer",
  description:
    "사용자 경험에 진심인 프론트엔드 개발자 홍길동의 포트폴리오입니다. React, Next.js, TypeScript 전문.",
  keywords: [
    "프론트엔드 개발자",
    "포트폴리오",
    "React",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "홍길동 | Frontend Developer",
    description:
      "사용자 경험에 진심인 프론트엔드 개발자 홍길동의 포트폴리오입니다.",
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
