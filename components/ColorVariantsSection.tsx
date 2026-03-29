"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useState } from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineClipboardDocumentCheck,
  HiOutlineDocumentText,
  HiOutlineIdentification,
  HiOutlineMapPin,
  HiOutlineShieldCheck,
  HiOutlineTag,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";

const VARIANTS = [
  {
    id: "do",
    label: "Đỏ",
    src: "/Do-min.png",
    swatch: "bg-gradient-to-br from-red-300 to-red-500",
    priceAccent: "bg-gradient-to-r from-rose-500 via-red-500 to-orange-400",
  },
  {
    id: "bac",
    label: "Bạc",
    src: "/Bac-min.png",
    swatch: "bg-gradient-to-br from-neutral-300 to-neutral-500",
    priceAccent: "bg-gradient-to-r from-neutral-400 via-slate-400 to-zinc-500",
  },
  {
    id: "vang",
    label: "Vàng",
    src: "/Vang-min.png",
    swatch: "bg-gradient-to-br from-amber-300 to-yellow-500",
    priceAccent: "bg-gradient-to-r from-amber-400 via-yellow-400 to-lime-400",
  },
  {
    id: "den",
    label: "Đen",
    src: "/Den-min.png",
    swatch: "bg-gradient-to-br from-neutral-700 to-neutral-950",
    priceAccent: "bg-gradient-to-r from-neutral-700 via-neutral-800 to-black",
  },
] as const;

type PriceRow = {
  label: string;
  amount: number;
  boldValue?: boolean;
  Icon: IconType;
};

function getPriceRows(colorLabel: string): PriceRow[] {
  return [
    {
      label: `Giá niêm yết · ${colorLabel}`,
      amount: 749_000_000,
      boldValue: true,
      Icon: HiOutlineTag,
    },
    { label: "Trước bạ", amount: 0, Icon: HiOutlineDocumentText },
    {
      label: "Đăng kiểm",
      amount: 340_000,
      Icon: HiOutlineClipboardDocumentCheck,
    },
    {
      label: "Bảo trì đường bộ",
      amount: 1_560_000,
      Icon: HiOutlineWrenchScrewdriver,
    },
    { label: "BH dân sự", amount: 480_700, Icon: HiOutlineShieldCheck },
    { label: "Biển số", amount: 20_000_000, Icon: HiOutlineIdentification },
  ];
}

const PRICE_TOTAL = 771_380_700;

function formatVnd(n: number): string {
  return n.toLocaleString("vi-VN");
}

export function ColorVariantsSection() {
  const [activeId, setActiveId] = useState<(typeof VARIANTS)[number]["id"]>("den");
  const reduceMotion = useReducedMotion();
  const active = VARIANTS.find((v) => v.id === activeId) ?? VARIANTS[0];
  const priceRows = getPriceRows(active.label);

  const t = reduceMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      aria-labelledby="color-variants-heading"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-black via-neutral-950 to-black"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_45%,rgba(255,255,255,0.06),transparent_65%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
            Tùy biến
          </p>
          <h2
            id="color-variants-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl"
          >
            Chọn màu xe của bạn
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/55 md:text-base">
            Ba phiên bản màu ngoại thất tinh tế, đồng nhất với thiết kế Limo Green.
          </p>
        </motion.div>

        <div className="relative mt-10 flex min-h-0 flex-1 flex-col items-center justify-center md:mt-14">
          <div className="grid w-full max-w-6xl grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] lg:gap-10 xl:gap-12">
            <div className="relative mx-auto aspect-[16/9] w-full min-w-0 min-h-0 md:aspect-[2/1] lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[22rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.src}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.02 }
                  }
                  transition={t}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.src}
                    alt={`VinFast Limo Green — ${active.label}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-center"
                    priority={false}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="price-breakdown-heading"
              className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-500/45 bg-transparent text-white shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)] backdrop-blur-sm"
            >
              <div className="flex min-h-0 flex-1 flex-col px-4 pb-3 pt-3 lg:px-5 lg:pb-4 lg:pt-4">
                <h3 id="price-breakdown-heading" className="sr-only">
                  Bảng giá tham khảo theo màu {active.label}
                </h3>
                <div className="mb-3 flex items-center gap-2 border-b border-white/15 pb-2.5">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${active.swatch} ring-1 ring-white/25`}
                    aria-hidden
                  />
                  <span className="text-[10px] font-medium text-white/70">
                    {active.label}
                  </span>
                </div>
                <div className="min-h-0 flex-1 overflow-auto [-webkit-overflow-scrolling:touch]">
                  <table className="w-full border-collapse text-[11px] leading-tight text-white/85">
                    <thead>
                      <tr className="border-b border-white/15">
                        <th
                          scope="col"
                          className="pb-2 pr-1 text-left font-semibold text-white/75"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <HiOutlineMapPin
                              className="h-3.5 w-3.5 shrink-0 text-white/50"
                              aria-hidden
                            />
                            Khu vực
                          </span>
                        </th>
                        <th
                          scope="col"
                          className="pb-2 pl-1 text-right font-semibold text-white/75"
                        >
                          <span className="block">HN · HCM</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {priceRows.map((row) => {
                        const RowIcon = row.Icon;
                        return (
                          <tr key={row.label}>
                            <td className="max-w-[11rem] py-2 pr-1 text-left align-top text-white/75">
                              <span className="inline-flex items-start gap-2">
                                <RowIcon
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/45"
                                  aria-hidden
                                />
                                <span>{row.label}</span>
                              </span>
                            </td>
                            <td
                              className={`py-2 pl-1 text-right tabular-nums text-white ${
                                row.boldValue
                                  ? "text-[12px] font-semibold"
                                  : "font-medium"
                              }`}
                            >
                              {formatVnd(row.amount)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="mt-3 shrink-0 rounded-xl border border-neutral-500/40 bg-white/[0.06] px-3 py-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold text-white/90">
                      Tổng
                    </span>
                    <span className="text-right text-xs font-bold tabular-nums tracking-tight text-white">
                      {formatVnd(PRICE_TOTAL)}
                    </span>
                  </div>
                </div>
                <p className="mt-2 shrink-0 text-[9px] italic leading-snug text-white/40">
                  * Tham khảo
                </p>
              </div>
            </motion.aside>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 md:mt-12 md:gap-4"
            role="radiogroup"
            aria-label="Màu ngoại thất"
          >
            {VARIANTS.map((v) => {
              const selected = v.id === activeId;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setActiveId(v.id)}
                  className={`group flex min-w-[100px] flex-col items-center gap-2 rounded-2xl px-4 py-3 transition-colors md:min-w-[120px] ${
                    selected
                      ? "bg-white/10 ring-1 ring-white/25"
                      : "bg-white/5 ring-1 ring-transparent hover:bg-white/[0.07]"
                  }`}
                >
                  <span
                    className={`h-10 w-10 rounded-full ${v.swatch} shadow-inner ring-2 ring-black/30 ${selected ? "ring-white/60" : "ring-white/10"}`}
                    aria-hidden
                  />
                  <span
                    className={`text-xs font-medium tracking-wide ${selected ? "text-white" : "text-white/55"}`}
                  >
                    {v.label}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
