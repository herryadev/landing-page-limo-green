"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { RefObject } from "react";
import type { IconType } from "react-icons";
import {
  TbAdjustmentsHorizontal,
  TbBatteryCharging,
  TbBolt,
  TbRulerMeasure,
} from "react-icons/tb";

type VideoSectionProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  loadVideo: boolean;
};

const SPEC_BOXES: { title: string; icon: IconType; items: { label: string; value: string }[] }[] = [
  {
    title: "Kích thước",
    icon: TbRulerMeasure,
    items: [
      { label: "Chỗ ngồi", value: "7" },
      { label: "D × R × C (mm)", value: "4740 × 1872 × 1728" },
      { label: "Cơ sở · Gầm · Mâm", value: "2840 mm · 170 mm · 18\"" },
    ],
  },
  {
    title: "Pin & sạc",
    icon: TbBatteryCharging,
    items: [
      { label: "NEDC", value: "450 km" },
      { label: "Pin", value: "60,13 kWh" },
      { label: "DC tối đa · 10–70%", value: "80 kW · 30 phút" },
    ],
  },
  {
    title: "Động lực",
    icon: TbBolt,
    items: [
      { label: "Công suất · Mô men", value: "150 kW · 280 Nm" },
      { label: "Dẫn động", value: "FWD" },
      { label: "Lái", value: "Eco · Comfort · Sport" },
    ],
  },
  {
    title: "Treo & phanh",
    icon: TbAdjustmentsHorizontal,
    items: [
      { label: "Treo trước", value: "MacPherson" },
      { label: "Treo sau", value: "Đa liên kết" },
      { label: "Phanh trước · sau", value: "Đĩa gió · đĩa" },
    ],
  },
  // {
  //   title: "Tiện nghi",
  //   icon: TbArmchair,
  //   items: [
  //     { label: "Đèn chiếu sáng phía trước", value: "LED" },
  //     { label: "Đóng/mở cốp sau", value: "Chỉnh cơ" },
  //     { label: "Điều hòa", value: "Tự động 1 vùng" },
  //     { label: "Màn hình giải trí", value: "10,1 inch cảm ứng" },
  //     { label: "Loa & ghế lái", value: "4 loa · Ghế chỉnh cơ 6 hướng" },
  //   ],
  // },
];

const SPEC_MID = (SPEC_BOXES.length - 1) / 2;
const SPEC_SPLIT = Math.ceil(SPEC_BOXES.length / 2);
const SPEC_LEFT = SPEC_BOXES.slice(0, SPEC_SPLIT);
const SPEC_RIGHT = SPEC_BOXES.slice(SPEC_SPLIT);

function specBoxVariants(index: number, reduceMotion: boolean | null) {
  if (reduceMotion) {
    return {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
      },
    };
  }
  const spreadX = 100;
  const spreadY = 48;
  return {
    hidden: {
      opacity: 0,
      scale: 0.78,
      x: (SPEC_MID - index) * spreadX,
      y: spreadY,
    },
    show: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 68,
        damping: 22,
        mass: 1.25,
      },
    },
  };
}

const specGridContainerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.14,
    },
  },
};

/** Matches visible title — reserves space so video aligns with foreground layout. */
const SECTION_TITLE_CLASS =
  "max-w-2xl px-6 text-center text-2xl font-medium tracking-tight text-white/95 md:text-3xl lg:text-5xl";

const SPEC_SECTION_HEADING_CLASS =
  "mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 md:mb-12 md:text-xs";

/** Shared dimensions for video + invisible spacer (must stay in sync). */
const VIDEO_SIZE_CLASS =
  "relative order-1 h-[min(48vh,500px)] w-full shrink-0 rounded-2xl sm:h-[min(50vh,560px)] lg:order-2 lg:h-[min(56vh,620px)] lg:w-[min(62vw,800px)] lg:max-w-[800px] xl:h-[min(60vh,680px)] xl:w-[min(64vw,920px)] xl:max-w-[920px]";

const SIDE_GAP_CLASS = "lg:gap-3 xl:gap-5";

function SpecCard({
  box,
  index,
  reduceMotion,
}: {
  box: (typeof SPEC_BOXES)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  const Icon = box.icon;
  return (
    <motion.div
      variants={specBoxVariants(index, reduceMotion)}
      className="rounded-2xl border border-white/[0.09] bg-gradient-to-br from-zinc-900/88 via-zinc-950/92 to-zinc-950/95 px-3.5 py-3.5 text-left shadow-[0_12px_40px_-8px_rgba(0,0,0,0.65),inset_0_0_0_1px_rgba(16,185,129,0.08)] backdrop-blur-md sm:px-4 sm:py-4"
    >
      <h3 className="mb-2.5 flex items-center gap-2 border-b border-white/[0.08] pb-2 text-sm font-semibold uppercase tracking-wide text-zinc-100 md:text-base">
        <Icon
          className="h-5 w-5 shrink-0 text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.35)] md:h-[22px] md:w-[22px]"
          aria-hidden
        />
        {box.title}
      </h3>
      <dl className="space-y-2.5 text-sm leading-snug md:text-[15px] md:leading-snug">
        {box.items.map((row) => (
          <div key={row.label}>
            <dt className="text-zinc-400">{row.label}</dt>
            <dd className="mt-1 font-semibold text-zinc-50">{row.value}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}

export function VideoSection({ videoRef, loadVideo }: VideoSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full bg-black">
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_100%_80%_at_50%_100%,rgba(34,197,94,0.12),transparent_55%)]" />

      {/* Optional battery glow */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute bottom-[22%] left-1/2 z-10 h-[28%] w-[42%] max-w-xl -translate-x-1/2 rounded-[40%] bg-emerald-400/25 blur-3xl"
          animate={{ opacity: [0.45, 0.75, 0.45], scale: [1, 1.04, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {reduceMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[22%] left-1/2 z-10 h-[28%] w-[42%] max-w-xl -translate-x-1/2 rounded-[40%] bg-emerald-400/20 blur-3xl"
        />
      )}

      {/* Video under gradient + vignette; layout mirrors foreground via invisible title lines */}
      <div className="pointer-events-none absolute inset-0 z-[4] flex flex-col items-center justify-center gap-3 overflow-y-auto px-4 pt-6 pb-10 md:gap-4 md:px-6 md:pb-12 lg:overflow-visible">
        <p className={`invisible ${SECTION_TITLE_CLASS}`} aria-hidden>
          Cấu trúc xe điện thông minh
        </p>
        <div className="w-full max-w-[min(100%,1600px)]">
          <p className={`invisible ${SPEC_SECTION_HEADING_CLASS}`} aria-hidden>
            Thông số cơ bản VinFast Limo Green
          </p>
          <div
            className={`flex flex-col items-stretch gap-3 md:gap-4 lg:flex-row lg:items-stretch lg:justify-center ${SIDE_GAP_CLASS}`}
          >
            <div
              className="order-2 hidden min-h-0 flex-1 lg:order-1 lg:block lg:max-w-[min(100%,280px)]"
              aria-hidden
            />
            <div className={`${VIDEO_SIZE_CLASS} overflow-hidden`}>
              {loadVideo ? (
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover opacity-95"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src="/animation.mp4" type="video/mp4" />
                </video>
              ) : (
                <div className="h-full w-full rounded-2xl bg-neutral-950" />
              )}
            </div>
            <div
              className="order-3 hidden min-h-0 flex-1 lg:order-3 lg:block lg:max-w-[min(100%,280px)]"
              aria-hidden
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 z-[5] bg-gradient-to-t from-black/70 via-black/35 to-black/55" />
      <div className="pointer-events-none absolute inset-0 z-[6] bg-[radial-gradient(ellipse_at_50%_50%,transparent_40%,rgba(0,0,0,0.5)_100%)]" />

      <div className="absolute inset-0 z-[7] flex flex-col items-center justify-center gap-3 overflow-y-auto px-4 pt-6 pb-10 md:gap-4 md:px-6 md:pb-12 lg:overflow-visible">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={SECTION_TITLE_CLASS}
        >
          Cấu trúc xe điện thông minh
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[min(100%,1600px)]"
        >
          <p className={SPEC_SECTION_HEADING_CLASS}>Thông số cơ bản VinFast Limo Green</p>
          <motion.div
            className={`flex flex-col items-stretch gap-3 md:gap-4 lg:flex-row lg:items-stretch lg:justify-center ${SIDE_GAP_CLASS}`}
            variants={specGridContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.12 }}
          >
            <div className="order-2 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 lg:order-1 lg:flex lg:max-w-[min(100%,280px)] lg:flex-col lg:justify-center hidden ">
              {SPEC_LEFT.map((box, i) => (
                <SpecCard key={box.title} box={box} index={i} reduceMotion={reduceMotion} />
              ))}
            </div>
            <div className={`${VIDEO_SIZE_CLASS} pointer-events-none invisible shrink-0`} aria-hidden />
            <div className="order-3 flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 lg:flex lg:max-w-[min(100%,280px)] lg:flex-col lg:justify-center hidden">
              {SPEC_RIGHT.map((box, i) => (
                <SpecCard key={box.title} box={box} index={SPEC_SPLIT + i} reduceMotion={reduceMotion} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
