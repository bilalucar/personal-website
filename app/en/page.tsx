import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { Home } from '@containers/home';
import { getHomeMetadata } from '@i18n/metadata';
import { getProfilePageJsonLd } from '@i18n/structured-data';

export const metadata: Metadata = getHomeMetadata('en');

export default function HomePage() {
  return (
    <>
      <JsonLd data={getProfilePageJsonLd('en')} />
      <Home lang='en' />
    </>
  );
}
