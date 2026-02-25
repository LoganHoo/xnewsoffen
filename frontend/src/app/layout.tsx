import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '健康资讯头条 | Health News',
  description: '中英文双语健康资讯平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
