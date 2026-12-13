import { getExperienceStaticParams } from '@containers/experience/detail';
import { getExperienceDetailOgImage, getExperienceListOgImage, getOgImageAlt } from '@i18n/og-image';
import { OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from '@lib/og/image';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getExperienceStaticParams();
}

export const alt = getOgImageAlt(getExperienceListOgImage('tr'));
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default async function Image({ params }: Props) {
  const { id } = await params;

  return renderOgImage(getExperienceDetailOgImage('tr', id));
}
