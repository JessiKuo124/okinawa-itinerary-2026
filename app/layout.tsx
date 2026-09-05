import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '沖繩四天三夜｜旅行行程',
  description: '2026 年 10 月沖繩四天三夜的手機版旅行行程與導航。',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
