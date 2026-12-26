"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  CakeSlice,
  Coffee,
  Flame,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MenuDetails } from "@/components/menu/MenuDetails";
import { useTheme } from "@/hooks/useTheme";
import { businessInfo } from "@/data/business";
import { menuCategories, menuItems } from "@/data/menu";
import { cn, formatMenuPrice } from "@/lib/utils";
import type { MenuCategoryId, MenuItem, MenuSectionGroup } from "@/types";

interface TrayEntry {
  key: string;
  item: MenuItem;
  variantLabel?: string;
  unitPrice: number;
  qty: number;
}

const GROUP_CARDS: {
  id: Exclude<MenuSectionGroup, "all">;
  title: string;
  status: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "beverages", title: "Beverages", status: "Pages 1–7", icon: Coffee },
  { id: "food", title: "Food", status: "Pages 8–16", icon: UtensilsCrossed },
  { id: "desserts", title: "Desserts", status: "Page 17", icon: CakeSlice },
];

export function MenuPageClient() {
  const { theme, toggleTheme, mounted } = useTheme();
  const searchParams = useSearchParams();

  const [activeGroup, setActiveGroup] = useState<MenuSectionGroup>("beverages");
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const [tray, setTray] = useState<TrayEntry[]>([]);
  const [serviceMode, setServiceMode] = useState<"dine-in" | "take-away">("dine-in");
  const [guestName, setGuestName] = useState("");
  const [tableNo, setTableNo] = useState("");
  const [mobileTrayOpen, setMobileTrayOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync URL query params (?group=beverages|food|desserts & ?focus=search)
  useEffect(() => {
    const g = searchParams.get("group");
    if (g === "beverages" || g === "food" || g === "desserts") {
      setActiveGroup(g);
      setActiveCategory("all");
    }
    if (searchParams.get("focus") === "search") {
      setTimeout(() => searchInputRef.current?.focus(), 120);
    }
  }, [searchParams]);

  // ⌘K / Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const groupCounts = useMemo(
    () => ({
      beverages: menuItems.filter((i) => i.group === "beverages").length,
      food: menuItems.filter((i) => i.group === "food").length,
      desserts: menuItems.filter((i) => i.group === "desserts").length,
    }),
    []
  );

  const subCategories = useMemo(
    () =>
      menuCategories.filter(
        (c) => c.id === "all" || activeGroup === "all" || c.group === activeGroup
      ),
    [activeGroup]
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (q) {
        const cat = menuCategories.find((c) => c.id === item.category);
        const hit =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (cat?.label.toLowerCase().includes(q) ?? false) ||
          (item.subGroup?.toLowerCase().includes(q) ?? false);
        if (!hit) return false;
      } else if (activeGroup !== "all" && item.group !== activeGroup) {
        return false;
      }
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (vegOnly && item.dietary !== "veg") return false;
      return true;
    });
  }, [activeGroup, activeCategory, vegOnly, searchQuery]);

  const categoryLabelMap = useMemo(
    () => new Map(menuCategories.map((c) => [c.id, c.shortLabel])),
    []
  );

  const addToTray = (item: MenuItem, variantIdx = 0) => {
    const variant = item.variants?.[variantIdx];
    const key = variant ? `${item.id}::${variant.label}` : item.id;
    const unitPrice = variant?.price ?? item.price;

    setTray((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) => (e.key === key ? { ...e, qty: e.qty + 1 } : e));
      }
      return [...prev, { key, item, variantLabel: variant?.label, unitPrice, qty: 1 }];
    });
  };

  const updateQty = (key: string, delta: number) => {
    setTray((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const removeFromTray = (key: string) => setTray((prev) => prev.filter((e) => e.key !== key));
  const totalItems = tray.reduce((s, e) => s + e.qty, 0);
  const subtotal = tray.reduce((s, e) => s + e.unitPrice * e.qty, 0);
  const getItemQty = (id: string) =>
    tray.filter((e) => e.item.id === id).reduce((s, e) => s + e.qty, 0);

  const whatsappUrl = useMemo(() => {
    if (!tray.length) return "";
    const lines = [
      `Hi Coffee Leela! (${serviceMode === "dine-in" ? "Dine In" : "Take Away"})`,
      guestName.trim() ? `Name: ${guestName.trim()}` : "",
      serviceMode === "dine-in" && tableNo.trim() ? `Table: ${tableNo.trim()}` : "",
      "",
      "My menu shortlist:",
      ...tray.map(
        (e) =>
          `• ${e.item.name}${e.variantLabel ? ` (${e.variantLabel})` : ""} × ${e.qty} — ₹${
            e.unitPrice * e.qty
          }`
      ),
      "",
      `Estimated Subtotal: ₹${subtotal}`,
    ].filter(Boolean);
    return `https://wa.me/919899697788?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [tray, serviceMode, guestName, tableNo, subtotal]);

  const activeCategoryMeta = menuCategories.find((c) => c.id === activeCategory);

  const TrayPanel = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            Table Shortlist
          </p>
          <h2 className="font-poster text-2xl uppercase tracking-wide text-ink">
            {totalItems > 0 ? `${totalItems} Selected` : "Your Tray"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {tray.length > 0 ? (
            <button
              type="button"
              onClick={() => setTray([])}
              className="border border-border-strong px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-ink-muted hover:border-accent hover:text-accent"
            >
              Clear
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setMobileTrayOpen(false)}
            aria-label="Close tray"
            className="inline-flex h-8 w-8 items-center justify-center border border-border-strong text-ink lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Dine In / Take Away */}
      <div className="mt-4 grid grid-cols-2 border border-border-strong bg-bg">
        <button
          type="button"
          onClick={() => setServiceMode("dine-in")}
          className={cn(
            "py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors",
            serviceMode === "dine-in"
              ? "bg-[#410B1F] text-[#F6EDE3]"
              : "text-ink-muted hover:text-ink"
          )}
        >
          Dine In
        </button>
        <button
          type="button"
          onClick={() => setServiceMode("take-away")}
          className={cn(
            "py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors",
            serviceMode === "take-away"
              ? "bg-[#410B1F] text-[#F6EDE3]"
              : "text-ink-muted hover:text-ink"
          )}
        >
          Take Away
        </button>
      </div>

      {/* Guest Info */}
      <div className="mt-4 grid grid-cols-12 gap-2.5">
        <div className={serviceMode === "dine-in" ? "col-span-8" : "col-span-12"}>
          <label
            htmlFor="guest-name"
            className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft"
          >
            Guest Name
          </label>
          <input
            id="guest-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Your name"
            className="mt-1 h-10 w-full border border-border-strong bg-bg px-3 text-xs text-ink placeholder:text-ink-soft focus:border-accent focus:outline-none"
          />
        </div>
        {serviceMode === "dine-in" ? (
          <div className="col-span-4">
            <label
              htmlFor="table-no"
              className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft"
            >
              Table
            </label>
            <input
              id="table-no"
              type="text"
              value={tableNo}
              onChange={(e) => setTableNo(e.target.value)}
              placeholder="T4"
              className="mt-1 h-10 w-full border border-border-strong bg-bg px-2 text-center text-xs text-ink placeholder:text-ink-soft focus:border-accent focus:outline-none"
            />
          </div>
        ) : null}
      </div>

      {/* Selected Items */}
      <div className="mt-5 flex-1 overflow-y-auto pr-1">
        {tray.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-border-strong bg-bg/60 px-4 py-10 text-center">
            <ShoppingBag className="h-6 w-6 text-accent" aria-hidden="true" />
            <p className="mt-3 font-display text-sm font-bold uppercase tracking-wider text-ink">
              Empty Tray
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Tap <strong>+</strong> on any drink or dish to build your shortlist.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            <AnimatePresence initial={false}>
              {tray.map((entry) => (
                <motion.li
                  key={entry.key}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 14 }}
                  className="flex items-center gap-3 border border-border bg-bg p-2"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#1D0810]">
                    <Image
                      src={entry.item.image}
                      alt={entry.item.imageAlt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold uppercase tracking-wide text-ink">
                      {entry.item.name}
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      ₹{entry.unitPrice}
                      {entry.variantLabel ? ` · ${entry.variantLabel}` : ""}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(entry.key, -1)}
                        aria-label={`Decrease ${entry.item.name}`}
                        className="inline-flex h-6 w-6 items-center justify-center border border-border-strong bg-surface text-ink hover:border-accent"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1rem] text-center text-xs font-bold text-ink">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(entry.key, 1)}
                        aria-label={`Increase ${entry.item.name}`}
                        className="inline-flex h-6 w-6 items-center justify-center border border-border-strong bg-surface text-ink hover:border-accent"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-display text-sm font-bold text-ink">
                      ₹{entry.unitPrice * entry.qty}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromTray(entry.key)}
                      aria-label={`Remove ${entry.item.name}`}
                      className="text-ink-soft hover:text-accent"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      {/* Subtotal + CTA */}
      <div className="mt-4 space-y-3 border-t border-border pt-4">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
            Subtotal Estimate
          </span>
          <span className="font-poster text-3xl text-ink">₹{subtotal}</span>
        </div>

        <p className="text-[11px] leading-relaxed text-ink-soft">
          Frontend preview only — pay at the café counter or send your shortlist on WhatsApp.
        </p>

        {tray.length > 0 ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial btn-editorial-solid w-full"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
        ) : (
          <a
            href={businessInfo.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial w-full"
          >
            Get Directions
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Header matching homepage 3-zone rhythm */}
      <header className="sticky top-0 z-40 border-b border-border bg-[var(--color-nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-ink hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <span className="h-5 w-px bg-border" aria-hidden="true" />
            <Link href="/" aria-label="Coffee Leela Home" className="flex items-center">
              <BrandLogo theme={theme} mounted={mounted} priority className="h-9 w-auto sm:h-10" />
            </Link>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden border border-border-strong bg-surface px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-ink md:inline-flex">
              Total : {totalItems} Items
            </span>

            <ThemeToggle theme={theme} onToggle={toggleTheme} mounted={mounted} />

            <button
              type="button"
              onClick={() => setMobileTrayOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 bg-accent px-3.5 font-display text-xs font-bold uppercase tracking-wider text-white lg:hidden"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              {totalItems}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-[1520px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:gap-7 lg:px-8">
        {/* LEFT COLUMN */}
        <main className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Page Poster Heading */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-accent">
                Official 17-Page Café Menu
              </p>
              <h1 className="mt-1 font-poster text-[clamp(2.6rem,6vw,4.5rem)] uppercase leading-[0.88] text-ink">
                Brew &amp; Kitchen
              </h1>
            </div>
            <p className="max-w-xs text-xs text-ink-soft">
              {menuItems.length} verified items · Press <kbd className="border border-border-strong px-1.5 py-0.5 font-sans">⌘K</kbd> to search
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Cloud Coffee, Kala Khatta, Alfredo, momos, Biscoff..."
              aria-label="Search menu items"
              className="h-13 w-full border border-border-strong bg-surface py-3.5 pl-11 pr-14 text-sm text-ink placeholder:text-ink-soft focus:border-accent focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-ink-muted hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* 3 Bold Category Cards (Wine / Surface / Crimson active!) */}
          <div className="grid gap-4 sm:grid-cols-3">
            {GROUP_CARDS.map((card) => {
              const Icon = card.icon;
              const isActive = activeGroup === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setActiveGroup(card.id);
                    setActiveCategory("all");
                  }}
                  className={cn(
                    "group relative flex h-32 flex-col justify-between overflow-hidden border p-5 text-left transition-all duration-300",
                    isActive
                      ? "border-[#410B1F] bg-[#410B1F] text-[#F6EDE3] shadow-medium"
                      : "border-border-strong bg-surface text-ink hover:border-accent"
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 transition-transform duration-500 group-hover:scale-110",
                      isActive ? "text-[#E31837]/25" : "text-ink/[0.06]"
                    )}
                  />
                  <span
                    className={cn(
                      "w-fit border px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.18em]",
                      isActive
                        ? "border-[#E31837] bg-[#E31837] text-white"
                        : "border-border-strong text-ink-muted"
                    )}
                  >
                    {card.status}
                  </span>
                  <div className="relative z-10">
                    <h2 className="font-poster text-3xl uppercase leading-none">{card.title}</h2>
                    <p
                      className={cn(
                        "mt-1 text-xs font-medium",
                        isActive ? "text-[#F6EDE3]/75" : "text-ink-soft"
                      )}
                    >
                      {groupCounts[card.id]} items
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sub-category strip + Veg toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {subCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "shrink-0 border px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] transition-colors",
                    activeCategory === cat.id
                      ? "border-accent bg-accent text-white"
                      : "border-border-strong bg-surface text-ink-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((p) => !p)}
              aria-pressed={vegOnly}
              className={cn(
                "inline-flex w-fit shrink-0 items-center gap-2 border px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] transition-colors",
                vegOnly
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-border-strong bg-surface text-ink hover:border-emerald-700"
              )}
            >
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              Veg Only
            </button>
          </div>

          {activeCategoryMeta?.addOnNote ? (
            <p className="border-l-2 border-accent bg-surface px-4 py-2 text-xs font-medium text-ink">
              Optional Add-On: <strong>{activeCategoryMeta.addOnNote}</strong>
            </p>
          ) : null}

          {/* 4-column tactile product grid */}
          {visibleItems.length === 0 ? (
            <div className="border border-dashed border-border-strong bg-surface px-6 py-16 text-center">
              <p className="font-poster text-2xl uppercase text-ink">No Matching Items</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                  setVegOnly(false);
                }}
                className="btn-editorial btn-editorial-solid mt-5"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => {
                  const qty = getItemQty(item.id);
                  const isVeg = item.dietary === "veg";

                  return (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        "group relative flex flex-col justify-between overflow-hidden border bg-surface p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft",
                        qty > 0 ? "border-accent" : "border-border hover:border-border-strong"
                      )}
                    >
                      {qty > 0 ? (
                        <span className="absolute right-2 top-2 z-10 flex h-6 min-w-[1.5rem] items-center justify-center bg-accent px-1.5 text-[11px] font-bold text-white">
                          {qty}
                        </span>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="relative aspect-square w-full overflow-hidden bg-[#1D0810]"
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 46vw, (max-width: 1280px) 28vw, 220px"
                          className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-105"
                        />
                        <span
                          title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
                          className={cn(
                            "absolute left-2 top-2 flex h-4 w-4 items-center justify-center bg-[#F6EDE3] border",
                            isVeg ? "border-emerald-700" : "border-red-700"
                          )}
                        >
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
                              isVeg ? "bg-emerald-600" : "bg-red-700"
                            )}
                          />
                        </span>
                        {item.badge ? (
                          <span className="absolute bottom-2 left-2 inline-flex items-center gap-0.5 bg-[#410B1F]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-wider text-[#F6EDE3]">
                            {item.badge === "MUST TRY" ? (
                              <Flame className="h-2.5 w-2.5 text-[#E31837]" aria-hidden="true" />
                            ) : (
                              <Sparkles className="h-2.5 w-2.5 text-[#E31837]" aria-hidden="true" />
                            )}
                            {item.badge}
                          </span>
                        ) : null}
                      </button>

                      <div className="mt-2.5 flex items-end justify-between gap-2 px-0.5">
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <h3 className="truncate font-display text-[15px] font-bold uppercase tracking-[0.03em] text-ink">
                            {item.name}
                          </h3>
                          <p className="text-xs font-semibold text-ink-muted">
                            {item.variants?.length ? "From " : ""}
                            {formatMenuPrice(item.price, item.currency)}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => addToTray(item)}
                          aria-label={`Add ${item.name} to shortlist`}
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                            qty > 0
                              ? "border-accent bg-accent text-white"
                              : "border-border-strong bg-bg text-ink hover:border-accent hover:bg-accent hover:text-white"
                          )}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </main>

        {/* RIGHT STICKY TABLE SHORTLIST */}
        <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
          <div className="sticky top-[5.2rem] h-[calc(100svh-6.6rem)] border border-border-strong bg-surface p-5 shadow-soft">
            {TrayPanel}
          </div>
        </aside>
      </div>

      {/* MOBILE TRAY DRAWER */}
      <AnimatePresence>
        {mobileTrayOpen ? (
          <div
            className="fixed inset-0 z-[90] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Table shortlist tray"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileTrayOpen(false)}
              className="absolute inset-0 bg-[var(--color-overlay)] backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 w-[90%] max-w-sm border-l border-border-strong bg-surface p-5 shadow-medium"
            >
              {TrayPanel}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      <MenuDetails
        item={selectedItem}
        categoryLabel={
          selectedItem ? (categoryLabelMap.get(selectedItem.category) ?? "") : ""
        }
        onClose={() => setSelectedItem(null)}
        onAddToTray={(item, variantIdx) => {
          addToTray(item, variantIdx);
          setSelectedItem(null);
        }}
      />
    </div>
  );
}
