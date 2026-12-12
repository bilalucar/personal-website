import { EducationDetail, getEducationStaticParams } from '@containers/education/detail';

export const dynamicParams = false;

export function generateStaticParams() {
  return getEducationStaticParams();
}

export default async function EducationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <EducationDetail lang='tr' id={id} />;
}
