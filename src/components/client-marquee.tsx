import { clients, media } from "@/lib/client-content";
import { SiteImage } from "@/components/site-image";
import { ImageShine } from "@/components/image-shine";
import styles from "./client-marquee.module.css";

const rows = [clients.slice(0, 5), clients.slice(5)];

export function ClientMarquee() {
  return (
    <div className={styles["marquee"]} data-scroll-card>
      <div className={styles["rows"]}>
        {rows.map((row, index) => (
          <div
            key={row[0]?.[0]}
            className={styles["viewport"]}
            data-direction={index === 1 ? "right" : "left"}
          >
            <div className={styles["track"]}>
              {[0, 1, 2].map((copy) => (
                <ul key={copy} className={styles["list"]} aria-hidden={copy > 0 || undefined}>
                  {row.map(([name, image, description]) => (
                    <li key={name} className={styles["card"]}>
                      <div className={styles["logo"]}>
                        <SiteImage src={media(image)} alt="" sizes="144px" loading="lazy" />
                        <ImageShine />
                      </div>
                      <p className={styles["name"]}>{name}</p>
                      <p data-section-copy className={styles["description"]}>
                        {description}
                      </p>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
