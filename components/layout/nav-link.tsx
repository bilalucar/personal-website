'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const NavLink = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => {
  const pathname = usePathname();
  const isCurrent = !href.includes('#') && pathname === href;

  return (
    <Link href={href} className={className} aria-current={isCurrent ? 'page' : undefined}>
      {children}
    </Link>
  );
};
