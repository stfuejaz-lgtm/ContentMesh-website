"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export function VideoEmbed({
  videoId,
  thumbnail,
  title,
}: {
  videoId: string;
  thumbnail: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-3xl bg-neutral-900"
    >
      <Image
        src={thumbnail}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 800px"
        className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-2xl transition-transform duration-300 group-hover:scale-110">
          <Play className="h-8 w-8 translate-x-1 fill-current" />
        </span>
      </span>
    </button>
  );
}
