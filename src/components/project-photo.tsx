import type { ReactNode } from "react";
import { Maximize } from "lucide-react";
import { ImageShine, ImageShineFrame } from "@/components/image-shine";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";

export function Photo({
  file,
  caption,
  tile = "aspect-[4/3]",
  natural = false,
  portfolio = false,
  contain = false,
  overlay,
  sizes = "(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw",
}: {
  file: string;
  caption: string;
  tile?: string;
  natural?: boolean;
  portfolio?: boolean;
  contain?: boolean;
  overlay?: ReactNode;
  sizes?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-scroll-image
          aria-label={"Enlarge " + caption}
          className={`resort-shine-surface group relative min-h-0 overflow-hidden ${portfolio ? "rounded-md" : "rounded-xl"} ${contain ? "bg-secondary" : ""} ${natural ? "block w-full" : tile}`}
        >
          <SiteImage
            src={media(file)}
            alt={caption}
            loading="lazy"
            className={
              natural
                ? "block h-auto w-full"
                : `absolute inset-0 h-full w-full ${contain ? "object-contain" : "object-cover"}`
            }
            sizes={sizes}
          />
          {overlay ??
            (portfolio ? (
              <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-border bg-card/95 text-primary">
                <Maximize size={17} aria-hidden="true" />
              </span>
            ) : (
              <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1.5 rounded-lg border border-border bg-card/95 px-2.5 py-1.5 text-left text-[length:var(--section-caption-size)] font-semibold leading-tight text-primary sm:inset-x-3 sm:bottom-3">
                {caption} <Maximize size={14} className="shrink-0" aria-hidden="true" />
              </span>
            ))}
          {portfolio || overlay ? <ImageShine /> : <ImageShine label="View Photo" />}
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[calc(95*var(--site-dvh))] w-[min(calc(94*var(--site-vw)),60rem)] max-w-none overflow-auto border border-border bg-card p-5 text-primary sm:max-w-none"
      >
        <DialogTitle className="pr-8 text-base font-sans">{caption}</DialogTitle>
        <ImageShineFrame className="relative mx-auto block max-w-full rounded-sm">
          <SiteImage
            className="mx-auto max-h-[calc(78*var(--site-dvh))] w-auto object-contain"
            src={media(file)}
            alt={caption}
            sizes="(min-width: 1024px) 960px, 90vw"
          />
        </ImageShineFrame>
      </DialogContent>
    </Dialog>
  );
}
