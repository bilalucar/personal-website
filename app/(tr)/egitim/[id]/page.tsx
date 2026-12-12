import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { EducationDetail, getEducationStaticParams } from '@containers/education/detail';
import { getEducationDetailMetadata } from '@i18n/metadata';
import { getEducationBreadcrumbJsonLd } from '@i18n/structured-data';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getEducationStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  return getEducationDetailMetadata('tr', id);
}

export default async function EducationDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <>
      <JsonLd data={getEducationBreadcrumbJsonLd('tr', id)} />
      <EducationDetail lang='tr' id={id} />
    </>
  );
}
