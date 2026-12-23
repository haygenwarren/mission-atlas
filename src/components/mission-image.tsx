import Image from "next/image";
import { pictureSource } from "@/lib/missions";

// A mission's picture filling a frame of the given shape, cropped to fit.
// `first` marks a picture at the top of the page, fetched straight away
// rather than when scrolled near. `credit` is printed in a corner of the
// picture, for one whose licence asks for the credit with every use.
export default function MissionImage({
  src,
  sizes,
  className = "",
  first = false,
  credit,
}: {
  src: string;
  sizes: string;
  className?: string;
  first?: boolean;
  credit?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-picture ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        preload={first}
        fetchPriority={first ? "high" : undefined}
        className="object-cover"
      />
      {credit && (
        <span className="absolute right-1.5 bottom-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] leading-tight text-white">
          {credit}
        </span>
      )}
    </div>
  );
}

// Who made the picture, under what licence, and where it came from, as
// Creative Commons licences ask.
export function ImageCredit({
  mission,
  className = "",
}: {
  mission: {
    imageCredit: string | null;
    imageLicense: string | null;
    imageLicenseUrl: string | null;
    imageSourceUrl: string | null;
  };
  className?: string;
}) {
  const { imageCredit, imageLicense, imageLicenseUrl, imageSourceUrl } =
    mission;

  if (!imageCredit || !imageLicense || !imageSourceUrl) return null;

  return (
    <p className={`text-xs text-muted ${className}`}>
      Image: {imageCredit} ·{" "}
      {imageLicenseUrl ? (
        <a href={imageLicenseUrl} className="hover:underline">
          {imageLicense}
        </a>
      ) : (
        imageLicense
      )}{" "}
      ·{" "}
      <a href={imageSourceUrl} className="hover:underline">
        {pictureSource(imageSourceUrl)}
      </a>
    </p>
  );
}
