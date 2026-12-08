"use client";

import { Content, Header, Item, Root, Trigger } from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import styles from "./homepage-faq.module.css";

export function HomeFaq() {
  return (
    <Root
      type="single"
      collapsible
      defaultValue="projects"
      className={styles["faq"]}
      data-home-layout=""
    >
      <Item value="projects" className={styles["faqItem"]} data-scroll-card data-home-reveal="1">
        <Question number="01">What types of projects do you take on?</Question>
        <Answer>
          S S INFRA provides construction for residential, commercial, institutional and industrial
          projects, and interior design for homes, offices and institutions.
        </Answer>
      </Item>
      <Item value="interiors" className={styles["faqItem"]} data-scroll-card data-home-reveal="2">
        <Question number="02">Can I enquire about interior design only?</Question>
        <Answer>
          Yes. You can enquire about interior design for an existing space. Share the rooms in
          scope, how you use them and any finishes or layouts you have in mind.
        </Answer>
      </Item>
      <Item value="timelines" className={styles["faqItem"]} data-scroll-card data-home-reveal="3">
        <Question number="03">What affects the construction timeline?</Question>
        <Answer>
          The size and condition of the site, design decisions, material availability and the scope
          of the work all affect the timeline. Include your target dates when you get in touch.
        </Answer>
      </Item>
      <Item value="enquiry" className={styles["faqItem"]} data-scroll-card data-home-reveal="4">
        <Question number="04">What should I include in my enquiry?</Question>
        <Answer>
          Share the location, project type and approximate scope. Existing plans, site photographs
          or a target completion date can help start the discussion.{" "}
          <a href="#enquiry" className="font-semibold text-accent-ink underline underline-offset-4">
            Go to the enquiry form
          </a>
          .
        </Answer>
      </Item>
    </Root>
  );
}

function Question({ children, number }: { children: string; number: string }) {
  return (
    <Header>
      <Trigger className={styles["faqTrigger"]}>
        <span className={styles["faqNumber"]} aria-hidden="true">
          <svg viewBox="0 0 106 72" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 35C0 15 16 0 38 0H106C87 0 77 13 70 27C61 44 52 57 26 57C13 57 5 62 0 72Z" />
          </svg>
          <span>{number}</span>
        </span>
        <span>{children}</span>
        <span className={styles["faqIcon"]} aria-hidden="true" />
      </Trigger>
    </Header>
  );
}

function Answer({ children }: { children: ReactNode }) {
  return (
    <Content className={styles["faqAnswer"]}>
      <p data-section-copy>{children}</p>
    </Content>
  );
}
