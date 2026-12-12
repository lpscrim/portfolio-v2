import { renderSocialImage } from "./lib/socialImage";

export const alt = "Lewis Scrimgeour: web design and development for artists, makers and independent businesses, Isle of Skye";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSocialImage();
}
