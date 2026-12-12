import type { Metadata } from 'next';
import { RootShell } from '@components/layout/root-shell';
import { getMetadata } from '@i18n/metadata';
import '../globals.css';

export const metadata: Metadata = getMetadata('en');

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang='en'>{children}</RootShell>;
}
