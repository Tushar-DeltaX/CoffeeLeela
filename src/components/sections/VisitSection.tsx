"use client";

import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { businessInfo } from "@/data/business";
import { reviewSummary } from "@/data/reviews";

export function VisitSection() {
  return (
    <section
      id="visit"
      className="border-t border-border bg-[var(--color-bg-elevated)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-10">
        {/* LEFT DETAILS */}
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-block border border-border-strong px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
            Visit Coffee Leela
          </span>

          <h2 className="font-poster text-[clamp(2.8rem,6vw,5rem)] uppercase leading-[0.88] text-ink">
            Find Us In
            <br />
            <span className="text-accent">Sahibabad</span>
          </h2>

          <div className="space-y-4 border-t border-border pt-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <address className="not-italic leading-relaxed text-ink">
                {businessInfo.address.line1}, {businessInfo.address.line2},
                <br />
                {businessInfo.address.cityStatePin}, {businessInfo.address.country}
              </address>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="font-medium text-ink">{businessInfo.hours.summary}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {businessInfo.contact.phoneHref ? (
                <a
                  href={businessInfo.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-ink hover:text-accent"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {businessInfo.contact.phoneDisplay}
                </a>
              ) : null}

              {businessInfo.contact.whatsappHref ? (
                <a
                  href={businessInfo.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : null}
            </div>

            <a
              href={businessInfo.links.googleBusinessProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent"
            >
              <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
              <span>
                {reviewSummary.ratingDisplay} / 5.0 · {reviewSummary.reviewCountDisplay} on Google
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-2">
            <a
              href={businessInfo.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial btn-editorial-solid"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* RIGHT GOOGLE MAP PREVIEW */}
        <div className="overflow-hidden border border-border-strong bg-surface shadow-soft lg:col-span-7">
          <iframe
            title="Coffee Leela location map — Sector 3, Rajendra Nagar, Sahibabad"
            src={businessInfo.links.googleMapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0 lg:h-[440px]"
          />
        </div>
      </div>
    </section>
  );
}
