"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function Album({ title, photos }: { title: string; photos: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [limit, setLimit] = useState(4);
  const count = photos.length;
  const move = (step: number) => setIndex(current => (current + step + count) % count);
  const control = "cursor-pointer rounded-full bg-white/10 px-4 py-3 text-sm font-bold hover:bg-brand";

  return (
    <section>
      <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-2xl bg-surface">
        {photos.slice(0, limit).map((src, i) => (
          <button
            key={src}
            type="button"
            className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden focus-visible:-outline-offset-4"
            aria-label={`View ${title}, photo ${i + 1} of ${count}`}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image src={src} alt="" fill sizes="(min-width: 1152px) 270px, (min-width: 768px) 24vw, 50vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-accent">{count} photos</p>
      <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      {count > 4 && (
        <button type="button" className="mt-4 cursor-pointer rounded-full border border-white/25 px-5 py-2 text-sm font-semibold hover:bg-brand"
          onClick={() => setLimit(limit < count ? limit + 12 : 4)}>
          {limit < count ? `Show ${Math.min(12, count - limit)} more ↓` : "Show fewer ↑"}
        </button>
      )}
      <dialog ref={dialog} aria-label={title}
        className="fixed inset-0 m-auto w-full max-w-6xl bg-transparent p-4 text-white backdrop:bg-black/95"
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="flex items-center justify-between gap-4 pb-4">
          <p className="text-sm font-semibold">{title}</p>
          <button className={control} onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className="relative h-[65dvh]">
          <Image key={photos[index]} src={photos[index]} alt={`${title}, photo ${index + 1}`}
            fill sizes="(min-width: 1152px) 1120px, 100vw" className="object-contain" />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button className={control} onClick={() => move(-1)}>← Previous</button>
          <span aria-live="polite" className="text-sm tabular-nums">{index + 1} / {count}</span>
          <button className={control} onClick={() => move(1)}>Next →</button>
        </div>
      </dialog>
    </section>
  );
}
