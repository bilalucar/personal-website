'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { TrackAttributes } from '@lib/analytics/events';

type Props = {
  href: string;
  className?: string;
  /** Analytics attributes from `trackAttributes`. */
  track?: TrackAttributes;
  children: ReactNode;
};

export const NavLink = ({ href, className, track, children }: Props) => {
  const pathname = usePathname();
  const isCurrent = !href.includes('#') && pathname === href;

  return (
    <Link href={href} className={className} aria-current={isCurrent ? 'page' : undefined} {...track}>
      {children}
    </Link>
  );
};
