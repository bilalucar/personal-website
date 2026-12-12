import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { CookiePolicy } from '@containers/legal/cookie-policy';
import { getCookiePolicyMetadata } from '@i18n/metadata';
import { getCookiePolicyBreadcrumbJsonLd } from '@i18n/structured-data';

export const metadata: Metadata = getCookiePolicyMetadata('tr');

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={getCookiePolicyBreadcrumbJsonLd('tr')} />
      <CookiePolicy lang='tr' />
    </>
  );
}
