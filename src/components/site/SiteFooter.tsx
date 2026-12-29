import { Link } from "@tanstack/react-router";

import logo from "@/assets/smartbab-logo.png.asset.json";
import { business, whatsappLink } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-background/85 pb-24 text-foreground sm:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <img
          src={logo.url}
          alt="سمارت باب - Smart Bab"
          width={603}
          height={500}
          loading="lazy"
          className="h-36 w-auto justify-self-start"
        />
        <div>
          <h2 className="font-semibold text-primary">تواصل معنا</h2>
          <ul className="mt-4 space-y-3 text-ink-muted">
            {business.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} dir="ltr" className="hover:text-ink-foreground">
                  {phone}
                </a>
              </li>
            ))}
            <li>{business.location}</li>
            <li>أوقات العمل: {business.hours}</li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-primary">روابط</h2>
          <ul className="mt-4 space-y-3 text-ink-muted">
            <li>
              <Link to="/quote" className="hover:text-ink-foreground">
                طلب عرض سعر
              </Link>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink-foreground"
              >
                واتساب
              </a>
            </li>
            <li>
              <a
                href={business.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink-foreground"
              >
                فيسبوك
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
