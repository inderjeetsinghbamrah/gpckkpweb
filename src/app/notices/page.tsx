'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Bell, Calendar, Newspaper, Search, X } from 'lucide-react';
import { SEED_NEWS, SEED_NOTICES } from '@/lib/data/seed';
import type { NewsItem, NoticeItem } from '@/types/database';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';

function NoticesContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'press' ? 'press' : 'notices';

  const [tab, setTab] = useState<'notices' | 'press'>(initialTab);
  const [notices, setNotices] = useState<NoticeItem[]>(SEED_NOTICES);
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS);
  const [query, setQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then((data: { notices?: NoticeItem[]; news?: NewsItem[] }) => {
        if (!active) return;
        if (data.notices?.length) setNotices(data.notices);
        if (data.news?.length) setNews(data.news);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filteredNotices = notices.filter(
    (n) =>
      n.new.toLowerCase().includes(query.toLowerCase()) ||
      n.date.toLowerCase().includes(query.toLowerCase())
  );

  const filteredNews = news.filter(
    (item) =>
      (item.title ?? '').toLowerCase().includes(query.toLowerCase()) ||
      (item.category ?? '').toLowerCase().includes(query.toLowerCase()) ||
      item.filename.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
            Circulars &amp; Media Archive
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Notices &amp; Press Clippings
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Official announcements from the <code className="font-mono text-xs text-[#135d76]">new</code>{' '}
            table and newspaper press archive from the{' '}
            <code className="font-mono text-xs text-[#135d76]">news</code> table.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices or press..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-800 outline-none focus:border-[#135d76] focus:ring-2 focus:ring-[#135d76]/15"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={() => setTab('notices')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
            tab === 'notices'
              ? 'bg-[#135d76] text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Bell className="h-4 w-4" />
          <span>Official Notices ({filteredNotices.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('press')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
            tab === 'press'
              ? 'bg-[#135d76] text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Newspaper className="h-4 w-4" />
          <span>Press Clippings ({filteredNews.length})</span>
        </button>
      </div>

      {/* Notices List */}
      {tab === 'notices' ? (
        <div className="mt-8 space-y-4">
          {filteredNotices.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
              No notices matched your search.
            </div>
          ) : (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
              >
                <div className="flex shrink-0 items-center gap-2 rounded-xl border border-[#d99b06]/30 bg-[#fef8e7] px-3.5 py-2">
                  <Calendar className="h-4 w-4 text-[#d99b06]" />
                  <span className="font-mono text-xs font-bold text-slate-800">
                    {notice.date}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm leading-relaxed font-medium text-slate-800 sm:text-base">
                    {notice.new}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  #{notice.id}
                </span>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredNews.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedNews(item)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:shadow-md"
            >
              <MediaPlaceholder
                variant="news"
                filename={item.filename}
                title={item.title}
                category={item.category}
                className="h-48 transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="border-t border-slate-100 p-3.5">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {item.title ?? item.filename}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Click to inspect clipping
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <span className="text-xs font-semibold text-[#135d76] uppercase">
                  {selectedNews.category ?? 'Press Clipping'}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedNews.title ?? selectedNews.filename}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <MediaPlaceholder
              variant="news"
              filename={selectedNews.filename}
              title={selectedNews.title}
              category={selectedNews.category}
              className="h-72"
            />
            <div className="bg-slate-50 px-6 py-4 text-xs text-slate-600">
              Ready for Supabase Storage bucket <code className="font-mono">news/{selectedNews.filename}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NoticesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading notices...</div>}>
      <NoticesContent />
    </Suspense>
  );
}
