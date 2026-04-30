'use client';

import { useMemo, useState } from 'react';
import React, { JSX } from 'react';

export interface CarouselItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg?: string;
  softBg?: string;
  bubble?: string;
}

export interface CarouselProps {
  items?: CarouselItem[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  round?: boolean;
}

const DEFAULT_ITEMS: CarouselItem[] = [
  {
    id: 1,
    title: 'Text Animations',
    description: 'Cool text animations for your projects.',
    icon: '\u{1F4A0}',
    iconBg: 'from-[#d7c0ff] to-[#b79ef6]',
    softBg: 'bg-[#b793e6]',
    bubble: 'bg-[#efe5ff]',
  },
  {
    id: 2,
    title: 'Animations',
    description: 'Smooth animations for your projects.',
    icon: '\u2728',
    iconBg: 'from-[#c9b5ff] to-[#9f8df3]',
    softBg: 'bg-[#faf7ff]',
    bubble: 'bg-[#f2eaff]',
  },
  {
    id: 3,
    title: 'Components',
    description: 'Reusable components for your projects.',
    icon: '\u{1F9F1}',
    iconBg: 'from-[#f6c59f] to-[#eeb1c7]',
    softBg: 'bg-[#fff7f1]',
    bubble: 'bg-[#fff1e6]',
  },
  {
    id: 4,
    title: 'Backgrounds',
    description: 'Beautiful backgrounds and patterns for your projects.',
    icon: '\u{1F30C}',
    iconBg: 'from-[#cebaff] to-[#b79ef6]',
    softBg: 'bg-[#faf7ff]',
    bubble: 'bg-[#f1ebff]',
  },
];

const GAP = 16;

function StaticCarouselItem({
  item,
  itemWidth,
  round,
}: {
  item: CarouselItem;
  itemWidth: number;
  round: boolean;
}) {
  return (
    <div
      className={`relative shrink-0 flex flex-col overflow-hidden ${
        round ? 'items-center justify-center text-center bg-[#060010] border-0' : 'items-stretch'
      }`}
      style={{
        width: itemWidth,
        height: '100%',
      }}
    >
      <div
        className={`relative overflow-hidden rounded-[28px] border border-white/60 ${item.softBg ?? 'bg-white'} shadow-[0_18px_45px_rgba(131,110,181,0.12)] backdrop-blur-[10px]`}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-white/15 via-white/0 to-white/15" />
          <div className="absolute right-0 top-2 h-20 w-20 rounded-full bg-white/30 blur-2xl" />
          <div className="absolute left-4 top-10 h-10 w-24 rounded-full bg-[#f0e4ff]/50 blur-xl" />
          <div
            className={`absolute -right-8 -bottom-8 h-28 w-28 rounded-full ${item.bubble ?? 'bg-[#efe5ff]'} blur-2xl`}
          />
        </div>

        <div
          className={`relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${item.iconBg ?? 'from-[#d7c0ff] to-[#b79ef6]'} text-4xl shadow-md m-6`}
        >
          <span>{item.icon}</span>
        </div>

        <div className="p-6 pt-0">
          <h3 className="text-2xl font-semibold text-[#4d2d7b]">{item.title}</h3>
          <p className="mt-4 text-[15px] leading-7 text-[#7f6b9f]">{item.description}</p>
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#8d76b7] opacity-80">
            <span>Decouvrir</span>
            <span>{'->'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Carousel({
  items = DEFAULT_ITEMS,
  baseWidth = 300,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
  round = false,
}: CarouselProps): JSX.Element {
  const itemWidth = baseWidth;
  const [position, setPosition] = useState<number>(0);
  const safeItems = useMemo(() => (items.length > 0 ? items : DEFAULT_ITEMS), [items]);
  const maxIndex = Math.max(0, safeItems.length - 1);
  const currentIndex = Math.max(0, Math.min(position, maxIndex));

  // Keep backward-compatible props while forcing static behavior.
  void autoplay;
  void autoplayDelay;
  void pauseOnHover;
  void loop;

  return (
    <div
      className={`relative overflow-hidden ${round ? 'rounded-full border border-white' : 'rounded-[32px] border border-white/20'} p-4 bg-gradient-to-br from-[#f9f5ff] via-[#faf4ff] to-[#f4efff] shadow-[0_30px_80px_rgba(102,82,180,0.12)]`}
      style={{ width: `${baseWidth + 22}px` }}
    >
      <div
        className="flex items-stretch"
        style={{
          gap: `${GAP}px`,
          transform: `translateX(-${currentIndex * (itemWidth + GAP)}px)`,
        }}
      >
        {safeItems.map((item) => (
          <StaticCarouselItem key={item.id} item={item} itemWidth={itemWidth} round={round} />
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-3">
        {safeItems.map((_, index) => (
          <button
            type="button"
            key={index}
            className={`h-2 w-2 rounded-full ${currentIndex === index ? 'bg-[#4d2d7b]' : 'bg-[rgba(77,45,123,0.25)]'}`}
            onClick={() => setPosition(index)}
          />
        ))}
      </div>
    </div>
  );
}
