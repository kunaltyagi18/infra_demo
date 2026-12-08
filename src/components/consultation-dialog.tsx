"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Armchair, ArrowLeft, ArrowRight, HardHat, Mail, X } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type FormEvent,
  type ReactNode,
} from "react";
import { brand, services } from "@/lib/client-content";
import { createConsultationMailto } from "@/lib/consultation-mailto";
import { enquiryLimits, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry-validation";
import styles from "./consultation-dialog.module.css";

const categories = [
  { name: "Construction", label: "Civil Construction", icon: HardHat },
  { name: "Interiors", label: "Interiors", icon: Armchair },
] as const;

const contactFields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
  { name: "city", label: "Project location (optional)", type: "text", required: false },
] as const;
const emptyContact = { name: "", email: "", phone: "", city: "", message: "" };
const stepTitles = ["What can we help with?", "What are you planning?", "How can we reach you?"];
const autoOpenDelay = 10_000;

type Category = (typeof categories)[number]["name"];
type Step = 0 | 1 | 2;
type Launch = (trigger: HTMLElement, fallback?: string) => void;
const ConsultationContext = createContext<Launch | null>(null);

export function ConsultationLink({
  href = "/contact#enquiry",
  focusFallback,
  onClick,
  ...props
}: ComponentPropsWithoutRef<"a"> & { focusFallback?: string }) {
  const launch = useContext(ConsultationContext);

  return (
    <a
      {...props}
      href={href}
      aria-haspopup={launch ? "dialog" : undefined}
      onClick={(event) => {
        onClick?.(event);
        if (
          !launch ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        launch(event.currentTarget, focusFallback);
      }}
    />
  );
}

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [category, setCategory] = useState<Category>("Construction");
  const [projectType, setProjectType] = useState("");
  const [contact, setContact] = useState(emptyContact);
  const [feedback, setFeedback] = useState<EnquiryErrors>({});
  const [draftRequested, setDraftRequested] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const contactForm = useRef<HTMLFormElement>(null);
  const returnTarget = useRef<HTMLElement | null>(null);
  const fallbackTarget = useRef<HTMLElement | null>(null);
  const shown = useRef(false);

  useEffect(() => {
    let timer: number;
    function openWhenAvailable() {
      if (shown.current) return;
      if (heading.current) {
        shown.current = true;
        return;
      }
      const focused = document.activeElement;
      if (
        document.querySelector('[role="dialog"], #site-mobile-menu-toggle[aria-expanded="true"]') ||
        focused?.matches("input, textarea, select, [contenteditable]")
      ) {
        timer = window.setTimeout(openWhenAvailable, 1500);
        return;
      }

      shown.current = true;
      returnTarget.current =
        focused instanceof HTMLElement && focused !== document.body ? focused : null;
      fallbackTarget.current =
        document.getElementById("home-consultation-trigger") ??
        Array.from(
          document.querySelectorAll<HTMLElement>(
            '.resort-header [aria-haspopup="dialog"], #site-mobile-menu-toggle',
          ),
        ).find((trigger) => trigger.getClientRects().length > 0) ??
        null;
      setStep(0);
      setProjectType("");
      setContact(emptyContact);
      setFeedback({});
      setDraftRequested(false);
      setOpen(true);
    }

    function schedule() {
      window.clearTimeout(timer);
      shown.current = false;
      timer = window.setTimeout(openWhenAvailable, autoOpenDelay);
    }

    function resumeFromHistory(event: PageTransitionEvent) {
      if (event.persisted) schedule();
    }

    schedule();
    window.addEventListener("pageshow", resumeFromHistory);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", resumeFromHistory);
    };
  }, [pathname]);

  useEffect(() => {
    if (open) heading.current?.focus({ preventScroll: true });
  }, [open, step]);

  useEffect(() => {
    if (open && step === 2) {
      contactForm.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [feedback, open, step]);

  function launch(trigger: HTMLElement, fallback?: string) {
    shown.current = true;
    returnTarget.current = trigger;
    fallbackTarget.current = fallback ? document.getElementById(fallback) : null;
    setOpen(true);
  }

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraftRequested(false);
    const service = categories.find(({ name }) => name === category)?.label ?? category;
    const summary = `Consultation request for ${service}.\nProject type: ${projectType}.`;
    data.set("subject", `Project consultation — ${service}`);
    data.set("message", [summary, contact.message.trim()].filter(Boolean).join("\n\n"));

    const validation = validateEnquiry(data);
    if (!validation.ok) {
      setFeedback(validation.errors);
      return;
    }
    setFeedback({});
    setDraftRequested(true);
    window.location.href = createConsultationMailto(validation.values);
  }

  return (
    <ConsultationContext.Provider value={launch}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles["overlay"]} />
          <Dialog.Content
            className={styles["dialog"]}
            aria-describedby={undefined}
            data-lenis-prevent=""
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              heading.current?.focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const trigger = returnTarget.current;
              const target = trigger?.getClientRects().length ? trigger : fallbackTarget.current;
              target?.focus({ preventScroll: true });
            }}
          >
            <Dialog.Close asChild>
              <button type="button" className={styles["close"]} aria-label="Close consultation">
                <X size={18} aria-hidden="true" />
              </button>
            </Dialog.Close>
            <header className={styles["header"]}>
              <p className={styles["eyebrow"]}>{brand} · Project consultation</p>
              <Dialog.Title ref={heading} tabIndex={-1} className={styles["title"]}>
                {stepTitles[step]}
              </Dialog.Title>
              <div className={styles["progress"]}>
                <span>Step {step + 1} of 3</span>
                <div
                  className={styles["progressTrack"]}
                  role="progressbar"
                  aria-label="Consultation progress"
                  aria-valuemin={0}
                  aria-valuemax={3}
                  aria-valuenow={step + 1}
                >
                  {[0, 1, 2].map((index) => (
                    <span key={index} data-complete={index <= step} />
                  ))}
                </div>
              </div>
            </header>
            {step === 0 ? (
              <div className={styles["step"]} key="service">
                <div role="group" aria-label="Choose a service" className={styles["options"]}>
                  {categories.map(({ name, label, icon: Icon }) => (
                    <button
                      type="button"
                      key={name}
                      className={styles["option"]}
                      onClick={() => {
                        setCategory(name);
                        setStep(1);
                      }}
                    >
                      <Icon size={21} aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            ) : step === 1 ? (
              <div className={styles["step"]} key="type">
                <div role="group" aria-label="Choose a project type" className={styles["options"]}>
                  {[
                    ...services
                      .filter((item) => item.category === category)
                      .map(({ name }) => name),
                    "Not sure yet",
                  ].map((name) => (
                    <button
                      type="button"
                      className={styles["option"]}
                      key={name}
                      onClick={() => {
                        setProjectType(name);
                        setStep(2);
                      }}
                    >
                      <span>{name}</span> <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <button type="button" className={styles["back"]} onClick={() => setStep(0)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
              </div>
            ) : (
              <form
                ref={contactForm}
                className={styles["step"]}
                key="contact"
                onSubmit={openEmailDraft}
                onChange={() => setDraftRequested(false)}
                noValidate
              >
                <p className={styles["selection"]}>
                  {projectType === "Not sure yet" ? category : projectType}
                </p>
                <div className={styles["fields"]}>
                  {contactFields.map(({ name, label, type, required, ...attributes }) => (
                    <div className={styles["field"]} key={name}>
                      <label htmlFor={`consultation-${name}`}>{label}</label>
                      <input
                        {...attributes}
                        id={`consultation-${name}`}
                        name={name}
                        type={type}
                        required={required}
                        value={contact[name]}
                        maxLength={enquiryLimits[name]}
                        aria-invalid={feedback[name] ? true : undefined}
                        aria-describedby={feedback[name] ? `consultation-error-${name}` : undefined}
                        onChange={(event) => setContact({ ...contact, [name]: event.target.value })}
                      />
                      {feedback[name] && (
                        <span className={styles["error"]} id={`consultation-error-${name}`}>
                          {feedback[name]}
                        </span>
                      )}
                    </div>
                  ))}
                  <div className={`${styles["field"]} ${styles["wide"]}`}>
                    <label htmlFor="consultation-message">Project notes (optional)</label>
                    <textarea
                      id="consultation-message"
                      name="message"
                      rows={2}
                      maxLength={enquiryLimits.message - 160}
                      value={contact.message}
                      aria-invalid={feedback.message ? true : undefined}
                      aria-describedby={feedback.message ? "consultation-error-message" : undefined}
                      onChange={(event) => setContact({ ...contact, message: event.target.value })}
                    />
                    {feedback.message && (
                      <span className={styles["error"]} id="consultation-error-message">
                        {feedback.message}
                      </span>
                    )}
                  </div>
                </div>
                {draftRequested && (
                  <p role="status" className={styles["selection"]}>
                    Review and send the draft in your email app.
                  </p>
                )}
                <div className={styles["actions"]}>
                  <button
                    type="button"
                    className={styles["back"]}
                    onClick={() => {
                      setDraftRequested(false);
                      setStep(1);
                    }}
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> Back
                  </button>
                  <button type="submit" className={styles["primary"]}>
                    <Mail size={16} aria-hidden="true" /> Open email draft
                  </button>
                </div>
              </form>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ConsultationContext.Provider>
  );
}
