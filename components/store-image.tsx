import Image, { type ImageProps } from "next/image";

// Product and category photos. Ones hosted on another site are shown as they are, because the
// built-in resizer only handles this site's own files.
export default function StoreImage(props: ImageProps) {
  return <Image {...props} unoptimized={typeof props.src === "string" && !props.src.startsWith("/")} />;
}
