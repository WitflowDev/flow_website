import Image from 'next/image';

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
        sizes="100vw"
        className="block h-auto w-full max-w-none"
      />
    </section>
  );
}
