'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Newspaper,
} from 'lucide-react';
import type { NewsItem, NoticeItem } from '@/types/database';

interface HeroSliderProps {
  settingsMap: Record<string, string>;
  notices: NoticeItem[];
  news: NewsItem[];
}

const SLIDES = [
  {
    id: 1,
    src: '/images/slide-campus.jpg',
    alt: 'Government Polytechnic College Kotkapura Campus',
    fallbackGradient: 'from-[#0b3847] via-[#135d76] to-[#1a7593]',
  },
  {
    id: 2,
    src: '/images/slide-cse-lab.jpg',
    alt: 'Computer Science and Engineering Laboratory',
    fallbackGradient: 'from-[#0f2942] via-[#135d76] to-[#0e4558]',
  },
  {
    id: 3,
    src: '/images/slide-ece-lab.jpg',
    alt: 'Electronics and Communication Engineering Laboratory',
    fallbackGradient: 'from-[#123c4a] via-[#174f63] to-[#264653]',
  },
];

export function HeroSlider({ settingsMap, notices, news }: HeroSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [panelTab, setPanelTab] = useState<'notices' | 'news'>('notices');

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#0b3847]">
      {/* Background Image Slider */}
      <div className="relative min-h-[520px] w-full lg:min-h-[560px]">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-gradient-to-br ${slide.fallbackGradient} transition-opacity duration-1000 ${
              activeSlide === idx ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Dark readability scrim over sliding images */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#072631]/85 via-[#0b3847]/70 to-[#072631]/80" />

        {/* Foreground Content Grid */}
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          {/* LEFT: Title, Static Glassmorphism About Box & Buttons */}
          <div className="text-white lg:col-span-7 lg:pr-4">
            <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {settingsMap.hero_title}{' '}
              <span className="text-[#f0b418]">{settingsMap.hero_city}</span>
            </h1>

            {/* Static Glassmorphism Institute Summary */}
            <div className="mt-6 rounded-2xl border border-white/25 bg-white/15 p-5 shadow-xl backdrop-blur-xl">
              <p className="text-sm leading-relaxed text-white/95 sm:text-base">
                {settingsMap.hero_subtitle}
              </p>
            </div>

            {/* CTAs + Image Slider Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#departments"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#f0b418] px-5 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:bg-[#d99b06]"
                >
                  <span>Explore Departments</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portal"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  <span>Student &amp; Faculty Portal</span>
                </Link>
              </div>

              {/* Prev / Dots / Next */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5 px-1">
                  {SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        activeSlide === idx
                          ? 'w-6 bg-[#f0b418]'
                          : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Glassmorphism Notice & News Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/25 bg-white/15 p-5 text-white shadow-2xl backdrop-blur-xl">
              {/* Header + Tabs */}
              <div className="flex items-center justify-between gap-2 border-b border-white/20 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f0b418] text-slate-900">
                    {panelTab === 'notices' ? (
                      <Bell className="h-4 w-4" />
                    ) : (
                      <Newspaper className="h-4 w-4" />
                    )}
                  </span>
                  <h2 className="text-sm font-bold tracking-wide uppercase">
                    Notice &amp; News
                  </h2>
                </div>

                <div className="flex rounded-xl border border-white/20 bg-black/25 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setPanelTab('notices')}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      panelTab === 'notices'
                        ? 'bg-white text-[#0e4558]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Notices
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelTab('news')}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      panelTab === 'news'
                        ? 'bg-white text-[#0e4558]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    News
                  </button>
                </div>
              </div>

              {/* Scrollable List */}
              <div className="mt-3.5 max-h-[290px] space-y-2.5 overflow-y-auto pr-1">
                {panelTab === 'notices' ? (
                  notices.slice(0, 6).map((notice) => (
                    <div
                      key={notice.id}
                      className="rounded-2xl border border-white/15 bg-black/25 p-3.5 transition-colors hover:bg-black/35"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f0b418]">
                        <Calendar className="h-3 w-3" />
                        <span>{notice.date}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-white/95 sm:text-sm">
                        {notice.new}
                      </p>
                    </div>
                  ))
                ) : (
                  news.slice(0, 6).map((item) => (
                    <Link
                      key={item.id}
                      href="/notices?tab=press"
                      className="block rounded-2xl border border-white/15 bg-black/25 p-3.5 transition-colors hover:bg-black/35"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#f0b418]">
                        <span>{item.category ?? 'Press Clipping'}</span>
                        <span className="font-mono text-white/60">
                          #{item.id}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                        {item.title ?? item.filename}
                      </p>
                    </Link>
                  ))
                )}
              </div>

              {/* Footer link */}
              <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-xs">
                <span className="text-white/75">
                  {panelTab === 'notices'
                    ? `${notices.length} official circulars`
                    : `${news.length} press clippings`}
                </span>
                <Link
                  href={panelTab === 'notices' ? '/notices' : '/notices?tab=press'}
                  className="inline-flex items-center gap-1 font-semibold text-[#f0b418] hover:underline"
                >
                  <span>View All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
