import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { Privacy } from '@containers/legal/privacy';
import { getPrivacyMetadata } from '@i18n/metadata';
import { getPrivacyBreadcrumbJsonLd } from '@i18n/structured-data';

export const metadata: Metadata = getPrivacyMetadata('en');

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={getPrivacyBreadcrumbJsonLd('en')} />
      <Privacy lang='en' />
    </>
  );
}
