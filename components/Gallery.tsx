import Image from "next/image";
import { galleryImages } from "@/lib/data/site";

export default function Gallery() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
      {galleryImages.map((img, i) => (
        <div
          key={img.src}
          className={`group relative overflow-hidden rounded-[20px] bg-sand shadow-sm ${
            i === 0 ? "col-span-2 aspect-[16/10] md:aspect-[16/9]" : "aspect-square"
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
          />
        </div>
      ))}
    </div>
  );
}
