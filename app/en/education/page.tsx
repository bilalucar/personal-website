import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { EducationList } from '@containers/education/list';
import { getEducationListMetadata } from '@i18n/metadata';
import { getEducationBreadcrumbJsonLd } from '@i18n/structured-data';

export const metadata: Metadata = getEducationListMetadata('en');

export default function EducationListPage() {
  return (
    <>
      <JsonLd data={getEducationBreadcrumbJsonLd('en')} />
      <EducationList lang='en' />
    </>
  );
}
