import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { ExperienceDetail, getExperienceStaticParams } from '@containers/experience/detail';
import { getExperienceDetailMetadata } from '@i18n/metadata';
import { getExperienceBreadcrumbJsonLd } from '@i18n/structured-data';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getExperienceStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  return getExperienceDetailMetadata('en', id);
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <>
      <JsonLd data={getExperienceBreadcrumbJsonLd('en', id)} />
      <ExperienceDetail lang='en' id={id} />
    </>
  );
}
