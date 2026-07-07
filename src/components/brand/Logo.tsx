import Image from "next/image";

/**
 * makkook wordmark + rocket/arrow-M glyph. Shared brand mark with the IQ & EQ
 * app; the PNG lives in /public and is the brand-supplied logo.
 */
export function Logo({
  size = 32,
  withWordmark = true,
}: {
  size?: number;
  withWordmark?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src="/makkook-logo.png"
        alt="makkook"
        width={size}
        height={size}
        priority
      />
      {withWordmark && (
        <span className="text-lg font-semibold tracking-tight">
          makkook<span className="text-brand">.ai</span>
        </span>
      )}
    </span>
  );
}
