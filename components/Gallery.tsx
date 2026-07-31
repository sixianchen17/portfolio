import { getImageDims } from "@/lib/image-dimensions";

type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export default function Gallery({ images }: { images: GalleryImage[] }) {
  return (
    <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {images.map((image) => {
        const dims = getImageDims(image.src);
        return (
          <figure key={image.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              width={dims.width}
              height={dims.height}
              loading="lazy"
              className="h-auto w-full rounded-xl border border-stone-200 shadow-sm"
            />
            {image.caption ? (
              <figcaption className="mt-2 text-sm text-stone-500">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}
