import { brand, media } from "@/lib/client-content";
import { SiteImage } from "@/components/site-image";

export function SiteLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a href="/#top" className="inline-flex shrink-0 flex-col items-center align-top">
      <SiteImage
        className={`site-logo-mark block w-auto ${footer ? "h-20 sm:h-[84px]" : "h-[50px]"}`}
        src={media("s-s-infra-white-mark.png")}
        unoptimized
        loading={footer ? "lazy" : "eager"}
        alt={brand}
      />
      <span
        className={`font-medium whitespace-nowrap text-primary uppercase ${footer ? "text-[7px] leading-[15px]" : "text-[6px] leading-[10px]"}`}
      >
        Engineering the Future
      </span>
    </a>
  );
}
