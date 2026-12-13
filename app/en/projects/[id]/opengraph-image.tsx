import { getOgImageAlt, getProjectDetailOgImage, getProjectListOgImage } from '@i18n/og-image';
import { getProjectStaticParams } from '@i18n/projects';
import { OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from '@lib/og/image';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectStaticParams();
}

export const alt = getOgImageAlt(getProjectListOgImage('en'));
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default async function Image({ params }: Props) {
  const { id } = await params;

  return renderOgImage(getProjectDetailOgImage('en', id));
}
