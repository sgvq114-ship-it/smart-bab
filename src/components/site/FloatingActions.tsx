import { lazy, Suspense, useState } from "react";

import symbol from "@/assets/smartbab-symbol.png.asset.json";
import { whatsappLink } from "@/lib/business";

import { WhatsappIcon } from "./WhatsappIcon";

const AdvisorChat = lazy(() => import("./AdvisorChat"));

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  // Once opened, the chat stays mounted so closing it keeps the conversation.
  const [mounted, setMounted] = useState(false);
  const action =
    "flex h-14 items-center gap-2.5 rounded-full px-4 font-display text-sm font-semibold shadow-xl transition-transform hover:-translate-y-0.5 motion-reduce:transition-none";

  return (
    <>
      {!open && (
        <div className="fixed bottom-4 left-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:left-6">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="راسلنا على واتساب"
            className={`${action} bg-whatsapp text-whatsapp-foreground`}
          >
            <WhatsappIcon className="size-6" />
            <span className="hidden sm:inline">واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setMounted(true);
              setOpen(true);
            }}
            className={`${action} cursor-pointer border border-primary bg-card text-foreground`}
          >
            <img src={symbol.url} alt="" width={485} height={545} className="h-8 w-auto" />
            اسأل المستشار
          </button>
        </div>
      )}
      {mounted && (
        <Suspense fallback={null}>
          <AdvisorChat open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
