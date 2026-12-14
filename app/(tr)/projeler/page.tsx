import type { Metadata } from 'next';
import { JsonLd } from '@components/json-ld';
import { ProjectList } from '@containers/projects/list';
import { getProjectBreadcrumbJsonLd, getProjectListMetadata } from '@i18n/projects';

export const metadata: Metadata = getProjectListMetadata('tr');

export default function ProjectListPage() {
  return (
    <>
      <JsonLd data={getProjectBreadcrumbJsonLd('tr')} />
      <ProjectList lang='tr' />
    </>
  );
}
