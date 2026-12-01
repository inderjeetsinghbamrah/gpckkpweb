'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileText,
  GraduationCap,
  Images,
  Laptop,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_SITE_SETTINGS,
  settingsArrayToMap,
} from '@/lib/data/defaults';
import { SEMESTERS } from '@/lib/data/repository';
import { SEED_GALLERY, SEED_NEWS, SEED_NOTICES } from '@/lib/data/seed';
import type {
  DepartmentInfo,
  GalleryItem,
  NewsItem,
  NoticeItem,
  SiteSetting,
} from '@/types/database';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';

interface PublicSiteDataResponse {
  connected: boolean;
  settings: SiteSetting[];
  departments: DepartmentInfo[];
  notices: NoticeItem[];
  news: NewsItem[];
  gallery: GalleryItem[];
}

export default function HomePage() {
  const [settingsMap, setSettingsMap] = useState<Record<string, string>>(() =>
    settingsArrayToMap(DEFAULT_SITE_SETTINGS)
  );
  const [departments, setDepartments] =
    useState<DepartmentInfo[]>(DEFAULT_DEPARTMENTS);
  const [notices, setNotices] = useState<NoticeItem[]>(SEED_NOTICES);
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS.slice(0, 4));
  const [gallery, setGallery] = useState<GalleryItem[]>(SEED_GALLERY.slice(0, 4));

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then((data: PublicSiteDataResponse) => {
        if (!active) return;
        if (data.settings?.length) {
          setSettingsMap(settingsArrayToMap(data.settings));
        }
        if (data.departments?.length) {
          setDepartments(data.departments);
        }
        if (data.notices?.length) {
          setNotices(data.notices);
        }
        if (data.news?.length) {
          setNews(data.news.slice(0, 4));
        }
        if (data.gallery?.length) {
          setGallery(data.gallery.slice(0, 4));
        }
      })
      .catch(() => {
        // Keep default fallback values if offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-grid-subtle">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#135d76]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#d99b06]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-22">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#135d76]/20 bg-[#eaf4f7] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#135d76] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#d99b06]" />
              <span>{settingsMap.hero_motto}</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
              {settingsMap.hero_title}{' '}
              <span className="text-[#135d76]">{settingsMap.hero_city}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {settingsMap.hero_subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/portal"
                className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0d4457] hover:shadow-md"
              >
                <GraduationCap className="h-4 w-4 text-[#f0b418]" />
                <span>Open Academic Portal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/notices"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-[#135d76]/40 hover:bg-[#eaf4f7]/50 hover:text-[#135d76]"
              >
                <Bell className="h-4 w-4 text-[#d99b06]" />
                <span>Latest Notices &amp; News</span>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-100 pt-8 sm:grid-cols-4">
              <div>
                <p className="text-2xl font-bold text-[#135d76]">
                  {settingsMap.stat_1_value}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {settingsMap.stat_1_label}
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {settingsMap.stat_2_value}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {settingsMap.stat_2_label}
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {settingsMap.stat_3_value}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {settingsMap.stat_3_label}
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#d99b06]">
                  {settingsMap.stat_4_value}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {settingsMap.stat_4_label}
                </p>
              </div>
            </div>
          </div>

          {/* Right Crest Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xl shadow-[#135d76]/5">
              <div className="flex flex-col items-center text-center">
                <div className="relative h-52 w-52 overflow-hidden rounded-2xl bg-white p-2">
                  <Image
                    src="/images/logo.jpg"
                    alt="Government Polytechnic College Kotkapura Official Crest"
                    fill
                    className="object-contain"
                    sizes="208px"
                    priority
                  />
                </div>
                <div className="mt-4 w-full rounded-2xl border border-[#135d76]/15 bg-[#eaf4f7]/60 p-4">
                  <p className="text-xs font-semibold tracking-wider text-[#135d76] uppercase">
                    {settingsMap.session_banner_title}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {settingsMap.session_banner_subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Announcements (`new` table) */}
      <section className="border-b border-slate-200 bg-[#eaf4f7]/45">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#135d76] text-white">
                <Bell className="h-4 w-4 text-[#f0b418]" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Official Notice Board
                </h2>
                <p className="text-xs text-slate-500">
                  Admissions, session updates &amp; campus circulars
                </p>
              </div>
            </div>
            <Link
              href="/notices"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#135d76] hover:underline"
            >
              <span>View all notices &amp; press clippings</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {notices.slice(0, 4).map((notice) => (
              <div
                key={notice.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex shrink-0 flex-col items-center rounded-xl border border-[#d99b06]/30 bg-[#fef8e7] px-3 py-2 text-center">
                  <Calendar className="mb-1 h-4 w-4 text-[#d99b06]" />
                  <span className="font-mono text-xs font-bold text-slate-800">
                    {notice.date}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  {notice.new}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Departments (`CSE` & `ECE`) */}
      <section id="departments" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
              Academic Programs
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Engineering Departments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Three-year diploma programs structured across six semesters, supported by
              digital assignments, timed online quizzes, and dedicated faculty mentorship.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {departments.map((dept) => (
              <div
                key={dept.code}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:border-[#135d76]/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-xl bg-[#eaf4f7] px-3.5 py-1.5 text-xs font-bold text-[#135d76]">
                      {dept.code === 'CSE' ? (
                        <Laptop className="h-4 w-4" />
                      ) : (
                        <Cpu className="h-4 w-4" />
                      )}
                      {dept.code} Department
                    </span>
                    <span className="rounded-full bg-[#fef8e7] px-3 py-1 text-xs font-semibold text-[#b37d04]">
                      {dept.semesters_count} Semesters
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{dept.tagline}</p>

                  <ul className="mt-5 space-y-2.5">
                    {dept.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Semesters &amp; Key Subjects
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {SEMESTERS.map((sem) => (
                        <span
                          key={sem}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {sem}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {dept.subjects.map((subj) => (
                        <span
                          key={subj}
                          className="rounded-lg bg-[#eaf4f7]/70 px-2.5 py-1 text-xs font-medium text-[#135d76]"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <Link
                    href="/portal"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#135d76] hover:text-[#0d4457]"
                  >
                    <span>Access {dept.code} Assignments &amp; Quizzes</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Digital Portal Ecosystem */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
                Integrated LMS &amp; Campus ERP
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                One Unified Academic Portal
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Built around every role in the college database—supporting digital
                worksheets, timed MCQ assessments, and transparent evaluation.
              </p>
            </div>
            <Link
              href="/portal"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#135d76] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0d4457]"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#135d76] text-white">
                <BookOpen className="h-5 w-5 text-[#f0b418]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Student Workspace
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                View semester-specific assignments, upload worksheet submissions,
                attempt timed MCQ quizzes, and track evaluated marks &amp; faculty feedback.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#135d76] text-white">
                <ClipboardCheck className="h-5 w-5 text-[#f0b418]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Faculty Console
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Publish CSE &amp; ECE assignments with due dates, author multi-question
                online quizzes, and grade student submissions with personalized feedback.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#135d76] text-white">
                <ShieldCheck className="h-5 w-5 text-[#f0b418]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Principal &amp; Admin Control
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Manage official notices, press clippings, campus gallery, website
                content, and monitor real-time academic activity logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Press & Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Press Clippings */}
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Newspaper className="h-5 w-5 text-[#135d76]" />
                  <h2 className="text-xl font-bold text-slate-900">
                    In the News
                  </h2>
                </div>
                <Link
                  href="/notices?tab=press"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#135d76] hover:underline"
                >
                  <span>All Press</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {news.map((item) => (
                  <Link
                    key={item.id}
                    href="/notices?tab=press"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:shadow-md"
                  >
                    <MediaPlaceholder
                      variant="news"
                      filename={item.filename}
                      title={item.title}
                      category={item.category}
                      className="h-40 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Campus Gallery */}
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Images className="h-5 w-5 text-[#135d76]" />
                  <h2 className="text-xl font-bold text-slate-900">
                    Campus Gallery
                  </h2>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#135d76] hover:underline"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {gallery.map((item) => (
                  <Link
                    key={item.id}
                    href="/gallery"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:shadow-md"
                  >
                    <MediaPlaceholder
                      variant="gallery"
                      filename={item.filename}
                      title={item.caption}
                      category={item.category}
                      className="h-40 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Faculty Quick Strip */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fef8e7] text-[#b37d04]">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Dedicated Faculty &amp; Mentors
                  </h3>
                  <p className="text-xs text-slate-500">
                    Guided by experienced CSE &amp; ECE lecturers across all 6 semesters
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Puneet', 'Hkaur', 'Skaur', 'Ssingh'].map((faculty) => (
                  <span
                    key={faculty}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#135d76]" />
                    {faculty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
