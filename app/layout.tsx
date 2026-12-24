import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'WISTAB ACCOUNT BOT', description: 'One AI. All Your Accounts. Complete Control.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
