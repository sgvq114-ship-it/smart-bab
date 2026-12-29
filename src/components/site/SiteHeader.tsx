import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import symbol from "@/assets/smartbab-symbol.png.asset.json";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "الألوان والموديلات" },
  { to: "/view-360", label: "عرض 360°" },
  { to: "/measure", label: "دليل القياس" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-3 z-40 mx-3 mt-3 max-w-6xl rounded-3xl border border-border bg-background/80 text-foreground backdrop-blur-lg xl:mx-auto">
      <div className="flex h-16 items-center justify-between gap-4 ps-4 pe-2.5">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <img src={symbol.url} alt="" width={485} height={545} className="h-11 w-auto" />
          <span className="font-display text-lg font-semibold">
            سمارت <span className="text-primary">باب</span>
          </span>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="py-2 text-ink-muted transition-colors hover:text-ink-foreground data-[status=active]:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="h-11 rounded-2xl px-4 sm:px-5">
            <Link to="/quote" onClick={close}>
              اطلب عرض سعر
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="قائمة الجوال"
          className="border-t border-ink-border lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              activeOptions={{ exact: true, includeSearch: false }}
              className="block border-b border-ink-border px-5 last:border-b-0 py-4 data-[status=active]:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
