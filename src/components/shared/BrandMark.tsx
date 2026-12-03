import Image from 'next/image';

export default function BrandMark({ className }: { className: string }) {
  return (
    <Image
      src="/img/guardiao-marca.webp"
      alt=""
      width={56}
      height={56}
      className={className}
    />
  );
}
