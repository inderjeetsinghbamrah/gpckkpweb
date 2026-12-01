'use client';

import { useEffect, useState } from 'react';
import { Images, Search, X } from 'lucide-react';
import { SEED_GALLERY } from '@/lib/data/seed';
import type { GalleryItem } from '@/types/database';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(SEED_GALLERY);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then((data: { gallery?: GalleryItem[] }) => {
        if (active && data.gallery?.length) {
          setItems(data.gallery);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(items.map((i) => i.category ?? 'Campus Life'))),
  ];

  const filtered = items.filter((item) => {
    const matchesCat =
      category === 'All' || (item.category ?? 'Campus Life') === category;
    const matchesQuery =
      (item.caption ?? '').toLowerCase().includes(query.toLowerCase()) ||
      item.filename.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
            Campus Life &amp; Infrastructure
          </span>
          <h1 className="mt-2 flex items-center gap-2.5 text-3xl font-bold tracking-tight text-slate-900">
            <Images className="h-7 w-7 text-[#135d76]" />
            <span>Campus Photo Gallery</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Moments from labs, seminars, admissions, and campus events mapped to the{' '}
            <code className="font-mono text-xs text-[#135d76]">gallery</code> table.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter photos..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-800 outline-none focus:border-[#135d76] focus:ring-2 focus:ring-[#135d76]/15"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-[#135d76] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:shadow-md"
          >
            <MediaPlaceholder
              variant="gallery"
              filename={item.filename}
              title={item.caption}
              category={item.category}
              className="h-52 transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
              <p className="truncate text-sm font-semibold text-slate-800">
                {item.caption ?? item.filename}
              </p>
              <span className="ml-2 shrink-0 font-mono text-xs text-slate-400">
                #{item.id}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <span className="text-xs font-semibold text-[#135d76] uppercase">
                  {selected.category ?? 'Campus Photo'}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {selected.caption ?? selected.filename}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <MediaPlaceholder
              variant="gallery"
              filename={selected.filename}
              title={selected.caption}
              category={selected.category}
              className="h-80"
            />
            <div className="bg-slate-50 px-6 py-4 text-xs text-slate-600">
              Ready for Supabase Storage bucket <code className="font-mono">gallery/{selected.filename}</code>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
