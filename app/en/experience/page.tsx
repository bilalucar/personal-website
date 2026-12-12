import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { ExperienceList } from '@containers/experience/list';
import { getExperienceListMetadata } from '@i18n/metadata';
import { getExperienceBreadcrumbJsonLd } from '@i18n/structured-data';

export const metadata: Metadata = getExperienceListMetadata('en');

export default function ExperienceListPage() {
  return (
    <>
      <JsonLd data={getExperienceBreadcrumbJsonLd('en')} />
      <ExperienceList lang='en' />
    </>
  );
}
