"use client";

import { useState } from "react";
import Image from "next/image";
import { Instagram } from "lucide-react";
import AccordionGallery, {
  type AccordionGalleryItem,
} from "@/components/reactbits/AccordionGallery";
import { Modal } from "@/components/ui/Modal";
import { businessInfo } from "@/data/business";

const GALLERY_ITEMS: AccordionGalleryItem[] = [
  {
    image: "/images/cloud-coffee.jpg",
    label: "Cloud Coffee",
    alt: "Traditional terracotta teapot pouring hot desi Cloud Coffee",
  },
  {
    image: "/images/iced-espresso-fusion.jpg",
    label: "Orange Spritz",
    alt: "Layered citrus orange espresso spritz over ice",
  },
  {
    image: "/images/cafe-momos-burger.jpg",
    label: "Momos & Burgers",
    alt: "Steamed momos in dark bamboo steamer beside crispy burger",
  },
  {
    image: "/images/food-collection.jpg",
    label: "Special Pizza",
    alt: "Artisanal wood-fired pizza and grilled sourdough sandwich",
  },
  {
    image: "/images/latte-art-pour.jpg",
    label: "Latte Craft",
    alt: "Barista pouring steamed milk into espresso forming latte art",
  },
];

export function Gallery() {
  const [selected, setSelected] = useState<AccordionGalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="border-t border-border bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-accent">
              @meetatcoffeeleela_
            </p>
            <h2 className="mt-2 font-poster text-[clamp(2.6rem,5.5vw,4.5rem)] uppercase leading-[0.9] text-ink">
              Moments At The Bar
            </h2>
            <p className="mt-2 text-xs text-ink-soft sm:text-sm">
              Hover or tap any panel to expand · Click an open panel to enlarge.
            </p>
          </div>

          <a
            href={businessInfo.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial w-fit"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Follow Instagram</span>
          </a>
        </div>

        <div className="mt-10">
          <AccordionGallery
            items={GALLERY_ITEMS}
            defaultIndex={2}
            accentColor="#E31837"
            overlayColor="#1A070E"
            textColor="#F6EDE3"
            height={460}
            gap={10}
            radius={14}
            expandRatio={0.52}
            tilt={8}
            parallax={0.5}
            trigger="hover"
            grayscale
            showLabels
            onItemClick={(item) => setSelected(item)}
          />
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.label ?? "Gallery moment"}
      >
        {selected ? (
          <div className="p-4 sm:p-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D0810]">
              <Image
                src={selected.image}
                alt={selected.alt ?? selected.label ?? ""}
                fill
                sizes="(max-width: 768px) 95vw, 720px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <p className="font-display text-xl font-bold uppercase tracking-[0.06em] text-ink">
                {selected.label}
              </p>
              <a
                href={businessInfo.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                @meetatcoffeeleela_ →
              </a>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
