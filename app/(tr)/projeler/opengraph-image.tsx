import { getOgImageAlt, getProjectListOgImage } from '@i18n/og-image';
import { OG_IMAGE_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from '@lib/og/image';

export const alt = getOgImageAlt(getProjectListOgImage('tr'));
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function Image() {
  return renderOgImage(getProjectListOgImage('tr'));
}
