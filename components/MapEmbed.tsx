"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

type MapEmbedProps = {
  src: string;
  mapsUrl: string;
};

export default function MapEmbed({ src, mapsUrl }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title="Jadhav Multispeciality Hospital location"
        src={src}
        className="h-[450px] w-full"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <div className="flex h-[260px] flex-col items-center justify-center bg-sand px-6 text-center">
      <MapPin size={30} className="text-sage-deep" aria-hidden="true" />
      <p className="mt-3 font-body text-[14px] text-ink/70">Load the interactive map only when you need directions.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => setLoaded(true)} className="rounded-full bg-bark px-4 py-2.5 font-ui text-[12px] font-medium text-linen hover:bg-sage">
          Load map
        </button>
        <a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full border border-hairline bg-card px-4 py-2.5 font-ui text-[12px] font-medium text-bark hover:bg-linen">
          Open Google Maps
        </a>
      </div>
    </div>
  );
}
