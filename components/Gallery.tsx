"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/lib/data/site";

export default function Gallery() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
      {galleryImages.map((img, i) => (
        <motion.div
          key={img.src}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.3, delay: (i % 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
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
        </motion.div>
      ))}
    </div>
  );
}
