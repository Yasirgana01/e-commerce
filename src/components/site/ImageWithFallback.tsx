import type { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string;
};

export function ImageWithFallback({
  fallbackSrc = "/placeholder.svg",
  alt,
  ...props
}: Props) {
  return (
    <img
      {...props}
      alt={alt}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src.endsWith(fallbackSrc)) return;
        image.src = fallbackSrc;
      }}
    />
  );
}
