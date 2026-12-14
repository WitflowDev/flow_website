import Image from 'next/image';

const MAX_HEIGHT_PX = 560;

type GraphicBannerProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  backgroundColor: string;
  showOnMobile?: boolean;
};

export default function GraphicBanner({
  src,
  alt,
  width,
  height,
  backgroundColor,
  showOnMobile = false,
}: GraphicBannerProps) {
  const maxWidthPx = Math.floor((MAX_HEIGHT_PX * width) / height);

  return (
    <section
      className={showOnMobile ? 'w-full' : 'hidden w-full md:block'}
      style={{ backgroundColor }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes={`(max-width: ${maxWidthPx}px) 100vw, ${maxWidthPx}px`}
        className="mx-auto block h-auto w-full object-contain"
        style={{ maxWidth: maxWidthPx, width: '100%', height: 'auto' }}
      />
    </section>
  );
}
