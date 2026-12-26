"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Flame, MapPin, Phone, Sparkles } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { buttonLinkClasses } from "@/components/ui/Button";
import { businessInfo } from "@/data/business";
import { cn, formatMenuPrice } from "@/lib/utils";
import type { MenuItem } from "@/types";

interface MenuDetailsProps {
  item: MenuItem | null;
  categoryLabel: string;
  onClose: () => void;
  onAddToTray?: (item: MenuItem, variantIdx: number) => void;
}

export function MenuDetails({
  item,
  categoryLabel,
  onClose,
  onAddToTray,
}: MenuDetailsProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    setSelectedVariantIdx(0);
  }, [item?.id]);

  const activePrice = item?.variants?.[selectedVariantIdx]?.price ?? item?.price ?? null;
  const isVeg = item?.dietary === "veg";

  return (
    <Modal open={Boolean(item)} onClose={onClose} title={item?.name ?? "Menu item details"}>
      {item ? (
        <div className="grid md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full bg-[var(--color-surface-alt)] md:col-span-5 md:aspect-auto md:min-h-[400px]">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            {item.badge ? (
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#B87950] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#171310]">
                {item.badge === "MUST TRY" ? (
                  <Flame className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                )}
                {item.badge}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                    isVeg
                      ? "border-emerald-600/40 bg-emerald-600/10 text-emerald-500"
                      : "border-red-600/40 bg-red-600/10 text-red-500"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      isVeg ? "bg-emerald-600" : "bg-red-600"
                    )}
                  />
                  {isVeg ? "Veg" : "Non-Veg"}
                </span>

                <span className="rounded-full border border-border-strong bg-surface px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  {categoryLabel}
                </span>
                {item.subGroup ? (
                  <span className="rounded-full border border-border bg-[var(--color-surface-alt)] px-3 py-1 text-[10px] font-medium text-ink-muted">
                    {item.subGroup}
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-3xl font-light leading-tight text-ink">
                {item.name}
              </h3>

              <p className="font-display text-3xl font-medium text-accent">
                {formatMenuPrice(activePrice, item.currency)}
              </p>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.description}
              </p>

              {/* Interactive size / variant selector */}
              {item.variants?.length ? (
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    Choose Size / Option
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((v, idx) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-xs font-medium transition-all",
                          idx === selectedVariantIdx
                            ? "border-accent bg-accent text-[var(--color-accent-ink)]"
                            : "border-border-strong bg-surface text-ink hover:border-accent"
                        )}
                      >
                        {v.label} · ₹{v.price}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {item.addOnNote ? (
                <p className="rounded-2xl border border-dashed border-border-strong bg-[var(--color-surface-alt)]/70 px-4 py-3 text-xs text-ink-muted">
                  <strong className="font-semibold text-ink">Optional Add-On:</strong>{" "}
                  {item.addOnNote}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
              {onAddToTray ? (
                <button
                  type="button"
                  onClick={() => onAddToTray(item, selectedVariantIdx)}
                  className={buttonLinkClasses("primary", "md")}
                >
                  Add to Tray · {formatMenuPrice(activePrice, item.currency)}
                </button>
              ) : (
                <a
                  href={businessInfo.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonLinkClasses("primary", "md")}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Visit Café
                </a>
              )}
              {businessInfo.contact.phoneHref ? (
                <a
                  href={businessInfo.contact.phoneHref}
                  className={buttonLinkClasses("outline", "md")}
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  Call Café
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
