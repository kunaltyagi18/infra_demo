import { brand, media } from "@/lib/client-content";
import { SiteImage } from "@/components/site-image";

export function SiteLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a href="/#top" className="inline-flex shrink-0 flex-col items-center align-top">
      <SiteImage
        className={`site-logo-mark block w-auto ${footer ? "h-[88px] sm:h-[92px]" : "h-[51px]"}`}
        src={media("s-s-infra-white-mark.png")}
        unoptimized
        loading={footer ? "lazy" : "eager"}
        alt={brand}
      />
      <span
        className={`whitespace-nowrap text-primary uppercase ${footer ? "text-[7px] leading-[15px] font-medium" : "mt-0.5 text-[6px] leading-[7px] font-semibold tracking-tight"}`}
      >
        Engineering the Future
      </span>
    </a>
  );
}
