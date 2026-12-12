import { ExperienceDetail, getExperienceStaticParams } from '@containers/experience/detail';

export const dynamicParams = false;

export function generateStaticParams() {
  return getExperienceStaticParams();
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <ExperienceDetail lang='en' id={id} />;
}
