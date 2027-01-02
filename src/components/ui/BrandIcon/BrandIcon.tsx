import type { IconSpec, ImageIcon } from '../../../data/types';
import { isImageIcon } from './isImageIcon';

interface BrandIconProps {
  spec: IconSpec | ImageIcon;
  /** Tailwind のサイズクラス（例: "size-9"） */
  sizeClass?: string;
}

/** react-icons のアイコン、または画像のロゴを装飾として表示する */
export const BrandIcon = ({ spec, sizeClass = 'size-9' }: BrandIconProps) => {
  if (isImageIcon(spec)) {
    return (
      <img
        src={spec.imageSrc}
        alt=""
        aria-hidden="true"
        className={`${sizeClass} shrink-0 object-contain`}
      />
    );
  }
  const Icon = spec.icon;
  return <Icon aria-hidden="true" className={`${sizeClass} shrink-0 ${spec.colorClass}`} />;
};

export default BrandIcon;
