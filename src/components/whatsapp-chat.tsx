"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { brand, whatsapp } from "@/lib/client-content";

export function WhatsAppChat() {
  return (
    <Dialog.Root modal={false}>
      <div className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40">
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Chat on WhatsApp"
            className="grid size-12 cursor-pointer place-items-center rounded-full border border-emerald-600/75 bg-emerald-100 text-emerald-800 shadow-md ring-1 ring-emerald-500/35 ring-offset-2 ring-offset-background transition-[background-color,border-color,box-shadow,translate] hover:border-emerald-600 hover:bg-emerald-200 hover:ring-emerald-500/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 motion-safe:hover:-translate-y-0.5 sm:size-14"
          >
            <WhatsAppIcon size={27} />
          </button>
        </Dialog.Trigger>
        <Dialog.Content className="absolute right-0 bottom-full mb-3 max-h-[calc(100*var(--site-dvh)-6rem-env(safe-area-inset-bottom))] w-[min(19rem,calc(100*var(--site-vw)-2rem-env(safe-area-inset-right)))] overflow-y-auto rounded-xl border border-border bg-card text-primary shadow-xl motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:slide-in-from-bottom-2">
          <div className="flex items-center gap-2.5 border-b border-emerald-200 bg-emerald-100 px-4 py-2 text-emerald-900">
            <WhatsAppIcon size={22} className="shrink-0" />
            <Dialog.Title className="flex-1 font-sans text-sm font-semibold">
              {brand} on WhatsApp
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close WhatsApp chat"
                className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-emerald-700"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <div className="space-y-3 p-4">
            <Dialog.Description className="text-sm leading-relaxed text-muted-foreground">
              Have a question about a construction or interiors project? Chat with our team.
            </Dialog.Description>
            <Dialog.Close asChild>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-emerald-600/65 bg-emerald-50 px-3.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Open WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </div>
    </Dialog.Root>
  );
}
