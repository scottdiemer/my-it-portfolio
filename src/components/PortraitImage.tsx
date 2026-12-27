import { getImageProps, type ImageProps } from "next/image";

type PortraitImageProps = ImageProps & {
  maxSourceWidth?: number;
};

export default function PortraitImage({
  maxSourceWidth = 960,
  ...imageProps
}: PortraitImageProps) {
  const { props } = getImageProps(imageProps);

  const candidates = props.srcSet
    ?.split(",")
    .map((candidate) => candidate.trim())
    .filter((candidate) => {
      const match = candidate.match(/\s(\d+)w$/);

      return !match || Number(match[1]) <= maxSourceWidth;
    });

  const srcSet = candidates?.join(", ");

  const src = candidates?.length
    ? candidates[candidates.length - 1].split(/\s+/)[0]
    : props.src;

  return <img {...props} src={src} srcSet={srcSet} alt={props.alt} />;
}
