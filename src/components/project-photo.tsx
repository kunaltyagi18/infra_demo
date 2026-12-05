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
  sizes = "(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw",
}: {
  file: string;
  caption: string;
  tile?: string;
  natural?: boolean;
  sizes?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-scroll-image
          aria-label={"Enlarge " + caption}
          className={`resort-shine-surface group relative min-h-0 overflow-hidden rounded-xl ${natural ? "block w-full" : tile}`}
        >
          <SiteImage
            src={media(file)}
            alt={caption}
            loading="lazy"
            className={
              natural ? "block h-auto w-full" : "absolute inset-0 h-full w-full object-cover"
            }
            sizes={sizes}
          />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-deep/90 to-transparent px-3 pt-8 pb-3 text-left text-xs font-semibold text-primary-foreground">
            {caption} <Maximize size={14} className="shrink-0" aria-hidden="true" />
          </span>
          <ImageShine label="View Photo" />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[95dvh] w-[min(94vw,60rem)] max-w-none overflow-auto border-0 bg-deep p-5 text-primary-foreground sm:max-w-none"
      >
        <DialogTitle className="pr-8 text-base font-sans">{caption}</DialogTitle>
        <ImageShineFrame className="relative mx-auto block max-w-full rounded-sm">
          <SiteImage
            className="mx-auto max-h-[78dvh] w-auto object-contain"
            src={media(file)}
            alt={caption}
            sizes="(min-width: 1024px) 960px, 90vw"
          />
        </ImageShineFrame>
      </DialogContent>
    </Dialog>
  );
}
