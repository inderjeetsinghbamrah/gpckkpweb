import { Image as ImageIcon, Newspaper } from 'lucide-react';

interface MediaPlaceholderProps {
  variant: 'gallery' | 'news';
  filename: string;
  title?: string;
  category?: string;
  className?: string;
}

const ACCENTS = [
  'from-[#135d76]/15 via-[#eaf4f7] to-[#fef8e7]',
  'from-[#0d4457]/15 via-slate-100 to-[#eaf4f7]',
  'from-[#d99b06]/15 via-[#fef8e7] to-slate-50',
  'from-[#1e7896]/15 via-[#eaf4f7] to-slate-100',
];

export function MediaPlaceholder({
  variant,
  filename,
  title,
  category,
  className = '',
}: MediaPlaceholderProps) {
  const hash = filename
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const gradient = ACCENTS[hash % ACCENTS.length];

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} p-5 text-center ${className}`}
    >
      <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/90 shadow-sm">
        {variant === 'news' ? (
          <Newspaper className="h-6 w-6 text-[#135d76]" />
        ) : (
          <ImageIcon className="h-6 w-6 text-[#135d76]" />
        )}
      </div>
      {category && (
        <span className="mb-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#135d76] uppercase">
          {category}
        </span>
      )}
      {title && (
        <p className="line-clamp-2 max-w-[220px] text-xs font-semibold text-slate-800">
          {title}
        </p>
      )}
      <span className="mt-1.5 font-mono text-[10px] text-slate-500">
        {filename}
      </span>
    </div>
  );
}
