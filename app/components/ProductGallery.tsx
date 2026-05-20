"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  images: { url: string; alt: string }[];
  video?: string;
};

export default function ProductGallery({ images, video }: Props) {
  const [active, setActive] = useState(0);

  const total = images.length + (video ? 1 : 0);
  const activeIsVideo = video !== undefined && active === images.length;

  function prev() {
    setActive((i) => (i - 1 + total) % total);
  }

  function next() {
    setActive((i) => (i + 1) % total);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Main view */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg group">
        {activeIsVideo ? (
          <iframe
            src={toEmbedUrl(video!)}
            title="Video del producto"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : images[active] ? (
          <Image
            src={images[active].url}
            alt={images[active].alt}
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover transition-opacity duration-300"
            priority={active === 0}
          />
        ) : null}

        {/* Arrows — only when multiple slides */}
        {total > 1 && !activeIsVideo && (
          <>
            <button
              onClick={prev}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-surface/80 text-text opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-surface"
            >
              ←
            </button>
            <button
              onClick={next}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-surface/80 text-text opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-surface"
            >
              →
            </button>
          </>
        )}

        {/* Dot indicators */}
        {total > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Ir a imagen ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-colors duration-150 ${
                  active === i ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative flex-none w-16 h-20 overflow-hidden border-2 transition-colors duration-150 ${
                active === i ? "border-accent" : "border-transparent"
              }`}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="64px" />
            </button>
          ))}

          {video && (
            <button
              onClick={() => setActive(images.length)}
              className={`relative flex-none w-16 h-20 overflow-hidden border-2 transition-colors duration-150 flex items-center justify-center bg-text/5 ${
                active === images.length ? "border-accent" : "border-transparent"
              }`}
              aria-label="Ver vídeo"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 text-accent"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function toEmbedUrl(url: string): string {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  return url;
}
