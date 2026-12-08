"use client";

import { useEffect, useState } from "react";
import { Content, List, Root, Trigger } from "@radix-ui/react-tabs";
import { Armchair, ArrowUpRight, Check, HardHat } from "lucide-react";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { media } from "@/lib/client-content";
import styles from "./featured-services-showcase.module.css";

type Service = {
  id: string;
  photo: string;
  alt: string;
  caption: string;
  title: string;
  label: string;
  description: string;
  items: readonly string[];
  href: string;
};

export function FeaturedServicesShowcase({ services }: { services: readonly [Service, Service] }) {
  const [active, setActive] = useState(services[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const activeIndex = active === services[0].id ? 0 : 1;
  const preview = services.find(({ id }) => id === hovered);

  useEffect(() => {
    const selectFromHash = () => {
      const service = services.find(({ id }) => `#${id}` === location.hash);
      if (service) {
        setActive(service.id);
        setHovered(null);
      }
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [services]);

  return (
    <Root
      value={active}
      onValueChange={(value) => {
        setActive(value);
        setHovered(null);
      }}
      activationMode="manual"
      className={styles["showcase"]}
      data-scroll-card
    >
      <List
        aria-label="Featured services"
        className={styles["tabList"]}
        data-active-index={activeIndex}
        onPointerLeave={() => setHovered(null)}
        onPointerCancel={() => setHovered(null)}
      >
        {services.map(({ id, label }, index) => {
          const Icon = index === 0 ? HardHat : Armchair;
          return (
            <Trigger
              key={id}
              value={id}
              aria-controls={id}
              className={styles["tab"]}
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  window.matchMedia("(any-hover: hover)").matches
                ) {
                  setHovered(id);
                }
              }}
            >
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              {label}
            </Trigger>
          );
        })}
      </List>

      <div className={styles["panels"]}>
        {services.map(({ id, title, label, description, items, href, caption }) => (
          <Content
            key={id}
            id={id}
            value={id}
            className={`${styles["panel"]} scroll-mt-24`}
            forceMount
            inert={active !== id}
            aria-hidden={active !== id ? true : undefined}
            tabIndex={active === id ? 0 : -1}
          >
            <div className={styles["copy"]}>
              <h3 data-card-heading>{label}</h3>
              <p data-section-copy>{description}</p>
              <ul className={styles["categories"]} aria-label={`${title} categories`}>
                {items.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
              <a href={href} className={`${styles["explore"]} resort-action`}>
                Explore {title} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>

            <figure className={styles["frame"]}>
              <a href={href} className={styles["photo"]} aria-label={`Explore ${title}`}>
                {services.map(({ id: imageId, photo, alt }) => {
                  const visible = imageId === (id === active && preview ? preview.id : id);
                  return (
                    <SiteImage
                      key={imageId}
                      src={media(photo)}
                      alt={alt}
                      data-visible={visible}
                      aria-hidden={!visible || undefined}
                      loading="lazy"
                      sizes="(min-width: 1740px) 850px, (min-width: 960px) 51vw, 100vw"
                    />
                  );
                })}
                <ImageShine label="Explore" />
              </a>
              <figcaption className={styles["caption"]}>
                {id === active && preview ? preview.caption : caption}
              </figcaption>
            </figure>
          </Content>
        ))}
      </div>
    </Root>
  );
}
