import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@components/json-ld';
import { ProjectDetail } from '@containers/projects/detail';
import {
  getProject,
  getProjectBreadcrumbJsonLd,
  getProjectDetailMetadata,
  getProjectStaticParams,
  getSoftwareApplicationJsonLd
} from '@i18n/projects';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  return getProjectDetailMetadata('tr', id);
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={getProjectBreadcrumbJsonLd('tr', id)} />
      <JsonLd data={getSoftwareApplicationJsonLd('tr', project)} />
      <ProjectDetail lang='tr' id={id} />
    </>
  );
}
