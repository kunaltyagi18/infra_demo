import { clients, media } from "@/lib/client-content";
import { SiteImage } from "@/components/site-image";
import styles from "./client-marquee.module.css";

const rows = [clients.slice(0, 5), clients.slice(5)];
type Client = (typeof clients)[number];

function ClientLogo({ client: [name, image], eager = false }: { client: Client; eager?: boolean }) {
  return (
    <li className={styles["tile"]}>
      <SiteImage
        src={media(image)}
        alt={name}
        sizes="(min-width: 768px) 152px, 120px"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "low" : undefined}
      />
    </li>
  );
}

export function ClientMarquee() {
  return (
    <div className={styles["marquee"]} data-scroll-card>
      <ul className={`${styles["grid"]} ${styles["stillLogos"]}`} aria-label="S S INFRA clients">
        {clients.map((client) => (
          <ClientLogo key={client[0]} client={client} />
        ))}
      </ul>
      <div className={styles["rows"]} aria-hidden="true">
        {rows.map((row, index) => (
          <div
            key={index}
            className={styles["viewport"]}
            data-direction={index === 1 ? "right" : "left"}
          >
            <div className={styles["track"]}>
              {[0, 1].map((copy) => (
                <ul key={copy} className={styles["list"]}>
                  {row.map((client) => (
                    <ClientLogo key={client[0]} client={client} eager />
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

export function ClientGrid() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="scroll-mt-24 border-t border-border bg-background"
    >
      <div className="site-section-shell site-section-space">
        <header className="mb-6 md:mb-8">
          <h2 id="clients-heading" className="font-semibold text-primary">
            Respected Clients &amp; Partners
          </h2>
          <p data-section-copy className="mt-3 max-w-xl text-muted-foreground">
            S S INFRA has worked with clients across education, healthcare, retail and
            manufacturing.
          </p>
        </header>
        <ul className={styles["grid"]} aria-label="S S INFRA clients">
          {clients.map((client) => (
            <ClientLogo key={client[0]} client={client} />
          ))}
        </ul>
      </div>
    </section>
  );
}
