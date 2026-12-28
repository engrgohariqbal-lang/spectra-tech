import Image from "next/image";

export function ModelImage({ src, alt, ...props }) {
  if (!src) {
    return (
      <span className="text-sm font-medium text-slate-400">
        Photo on request
      </span>
    );
  }
  return <Image src={src} alt={alt} fill {...props} />;
}
