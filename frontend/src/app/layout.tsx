import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Thực Chiến Team — Hồ Sơ Đội Ngũ (PM, BA, FE, BE)",
  description:
    "Website giới thiệu tổng quan năng lực đội ngũ AI Thực Chiến và hồ sơ chi tiết 4 thành viên: PM, BA, FE, BE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
