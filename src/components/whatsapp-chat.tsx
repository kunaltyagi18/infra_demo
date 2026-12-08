"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Armchair, Building2, ChevronRight, Factory, FileText, House, X } from "lucide-react";
import { ImageShine } from "@/components/image-shine";
import { SiteImage } from "@/components/site-image";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { brand, media, whatsapp } from "@/lib/client-content";
import styles from "./whatsapp-chat.module.css";

const topics = [
  {
    Icon: House,
    label: "Residential Construction",
    message: "Hello, I'm interested in Residential Construction services.",
  },
  {
    Icon: Building2,
    label: "Commercial Construction",
    message: "Hello, I'm interested in Commercial Construction services.",
  },
  {
    Icon: Factory,
    label: "Industrial Construction",
    message: "Hello, I'm interested in Industrial Construction services.",
  },
  {
    Icon: Armchair,
    label: "Interior Design",
    message: "Hello, I'd like to discuss Interior Design and fit-out for my space.",
  },
  {
    Icon: FileText,
    label: "Request a Quote",
    message: "Hello, I'd like to request a quote for my project. Could we discuss the details?",
  },
] as const;

export function WhatsAppChat() {
  return (
    <Dialog.Root modal={false}>
      <div className={styles["widget"]}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Chat on WhatsApp"
            aria-describedby="whatsapp-launcher-tooltip"
            className={styles["launcher"]}
          >
            <WhatsAppIcon size={30} />
          </button>
        </Dialog.Trigger>
        <span id="whatsapp-launcher-tooltip" role="tooltip" className={styles["tooltip"]}>
          Let&apos;s build your dream
        </span>

        <Dialog.Content className={styles["panel"]}>
          <header className={styles["header"]}>
            <SiteImage
              src={media("s-s-infra-white-mark.png")}
              alt=""
              unoptimized
              className={styles["logo"]}
            />
            <div>
              <Dialog.Title className={styles["title"]}>{brand}</Dialog.Title>
              <p className={styles["subtitle"]}>Construction &amp; Interiors</p>
            </div>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close WhatsApp chat" className={styles["close"]}>
                <X size={22} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </header>
          <div className={styles["body"]} data-lenis-prevent>
            <Dialog.Description className={styles["welcome"]}>
              Hello! <span aria-hidden="true">👋</span>
              <br />
              Welcome to {brand}.
              <br />
              Planning to build or transform your space? How can we help you?
            </Dialog.Description>
            <ul aria-label="WhatsApp enquiry topics" className={styles["topics"]}>
              {topics.map(({ Icon, label, message }) => (
                <li key={label}>
                  <Dialog.Close asChild>
                    <a
                      className={styles["topic"]}
                      href={`${whatsapp}?text=${encodeURIComponent(message)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles["topicIcon"]}>
                        <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                      </span>
                      <span>{label}</span>
                      <ChevronRight size={18} aria-hidden="true" />
                      <ImageShine />
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
            <Dialog.Close asChild>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles["chat"]}
              >
                <WhatsAppIcon size={23} />
                Chat on WhatsApp
                <ImageShine />
              </a>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </div>
    </Dialog.Root>
  );
}
