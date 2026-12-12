import type { Metadata, Viewport } from 'next';
import { RootShell } from '@components/layout/root-shell';
import { THEME_COLOR } from '@constants/profile';
import { getLayoutMetadata } from '@i18n/metadata';
import '../globals.css';

export const metadata: Metadata = getLayoutMetadata('tr');

export const viewport: Viewport = {
  themeColor: THEME_COLOR
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang='tr'>{children}</RootShell>;
}
