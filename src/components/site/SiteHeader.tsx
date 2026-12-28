import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import symbol from "@/assets/smartbab-symbol.png.asset.json";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "الموديلات" },
  { to: "/view-360", label: "عرض 360°" },
  { to: "/measure", label: "دليل القياس" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-border bg-ink text-ink-foreground">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <img src={symbol.url} alt="" width={485} height={545} className="h-11 w-auto" />
          <span className="font-display text-lg font-semibold">
            سمارت <span className="text-primary">باب</span>
          </span>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-8 md:flex">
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
          <Button asChild className="h-11 px-5">
            <Link to="/quote" onClick={close}>
              اطلب عرض سعر
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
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
          className="border-t border-ink-border md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              activeOptions={{ exact: true, includeSearch: false }}
              className="block border-b border-ink-border px-5 py-4 data-[status=active]:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
