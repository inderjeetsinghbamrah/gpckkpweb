'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FlaskConical,
  Globe,
  GraduationCap,
  Images,
  Laptop,
  Library,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Quote,
  Send,
  Users,
  Wrench,
} from 'lucide-react';
import { HeroSlider } from '@/components/HeroSlider';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_FACULTY,
  DEFAULT_OFFICE_STAFF,
  DEFAULT_SITE_SETTINGS,
  settingsArrayToMap,
} from '@/lib/data/defaults';
import { SEMESTERS } from '@/lib/data/repository';
import { SEED_GALLERY, SEED_NEWS, SEED_NOTICES } from '@/lib/data/seed';
import type {
  DepartmentInfo,
  FacultyMember,
  GalleryItem,
  NewsItem,
  NoticeItem,
  OfficeStaffMember,
  SiteSetting,
} from '@/types/database';

interface PublicSiteDataResponse {
  connected: boolean;
  settings: SiteSetting[];
  departments: DepartmentInfo[];
  notices: NoticeItem[];
  news: NewsItem[];
  gallery: GalleryItem[];
  faculty?: FacultyMember[];
  staff?: OfficeStaffMember[];
}

const EXTERNAL_LINKS = [
  { label: 'Government of Punjab', href: 'http://punjab.gov.in' },
  { label: 'PSBTE & IT, Chandigarh', href: 'http://www.punjabteched.com' },
  { label: 'DTE Punjab', href: 'http://www.dtepunjab.gov.in' },
  { label: 'AICTE, New Delhi', href: 'https://www.aicte-india.org/' },
  { label: 'National Digital Library', href: 'https://ndl.iitkgp.ac.in/' },
  { label: 'DigiLocker', href: 'https://www.digilocker.gov.in/' },
  { label: 'NPTEL Online Courses', href: 'https://nptel.ac.in/' },
];

const CAMPUS_LABS = [
  {
    name: 'College Campus',
    desc: '8.75-acre lush green campus near Fun Plaza on Moga Bypass',
    icon: Building2,
  },
  {
    name: 'Central Library',
    desc: 'Rich collection of engineering textbooks, journals & reading room',
    icon: Library,
  },
  {
    name: 'CPS / AI Lab',
    desc: 'Modern computing & AI-ready lab infrastructure for practicals',
    icon: Cpu,
  },
  {
    name: 'Computer Labs',
    desc: 'Dedicated programming, IWT, PHP, DBMS & networking workstations',
    icon: Laptop,
  },
  {
    name: 'ECE Lab',
    desc: 'Digital electronics, microprocessor & communication test benches',
    icon: Cpu,
  },
  {
    name: 'EE Lab',
    desc: 'Basic electrical engineering machines, circuits & instrumentation',
    icon: Wrench,
  },
  {
    name: 'Physics Lab',
    desc: 'Optics, mechanics & applied physics experimental apparatus',
    icon: FlaskConical,
  },
  {
    name: 'Chemistry Lab',
    desc: 'Applied chemistry & material testing laboratory facilities',
    icon: FlaskConical,
  },
];

export default function HomePage() {
  const [settingsMap, setSettingsMap] = useState<Record<string, string>>(() =>
    settingsArrayToMap(DEFAULT_SITE_SETTINGS)
  );
  const [departments, setDepartments] =
    useState<DepartmentInfo[]>(DEFAULT_DEPARTMENTS);
  const [notices, setNotices] = useState<NoticeItem[]>(SEED_NOTICES);
  const [news, setNews] = useState<NewsItem[]>(SEED_NEWS.slice(0, 4));
  const [gallery, setGallery] = useState<GalleryItem[]>(SEED_GALLERY.slice(0, 4));
  const [faculty, setFaculty] = useState<FacultyMember[]>(DEFAULT_FACULTY);
  const [staff, setStaff] = useState<OfficeStaffMember[]>(DEFAULT_OFFICE_STAFF);
  const [enquirySent, setEnquirySent] = useState(false);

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
        if (data.faculty?.length) {
          setFaculty(data.faculty);
        }
        if (data.staff?.length) {
          setStaff(data.staff);
        }
      })
      .catch(() => {
        // Keep default fallback values if offline
      });
    return () => {
      active = false;
    };
  }, []);

  function handleEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setEnquirySent(true);
  }

  return (
    <div className="flex flex-col">
      {/* 1. Hero Image Slider + Glassmorphism Institute Summary & Notice/News */}
      <HeroSlider settingsMap={settingsMap} notices={notices} news={news} />

      {/* 2. Welcome to GPC Kotkapura + External Links */}
      <section id="about" className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-6 sm:p-8 lg:col-span-8">
            <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
              About Us
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome to Government Polytechnic College, Kotkapura
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {settingsMap.about_text}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              With state-of-the-art infrastructure, well-equipped labs, airy
              classrooms, and a rich library, the college offers Diploma programs
              in Computer Science &amp; Engineering and Electronics &amp;
              Communication Engineering—contributing to the vision of Digital India.
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                The College Aims At
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {[
                  '100% placement in reputed organizations',
                  'Encouraging self-employment & entrepreneurship',
                  'Personality development via events & competitions',
                ].map((aim) => (
                  <li
                    key={aim}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                    <span>{aim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* External Links Sidebar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Globe className="h-5 w-5 text-[#135d76]" />
              <h3 className="text-base font-bold text-slate-900">
                External &amp; Official Links
              </h3>
            </div>
            <ul className="mt-4 divide-y divide-slate-100">
              {EXTERNAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-[#135d76]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Academic Departments */}
      <section id="departments" className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
              Academic Wings
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Departments &amp; Diploma Courses
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Three-year AICTE approved diploma engineering programs along with
              Applied Sciences and Central Workshop instruction.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {departments.map((dept) => (
              <div
                key={dept.code}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-[#eaf4f7] px-3 py-1.5 text-xs font-bold text-[#135d76]">
                      {dept.code === 'CSE' ? (
                        <Laptop className="h-4 w-4" />
                      ) : (
                        <Cpu className="h-4 w-4" />
                      )}
                      {dept.code} Department
                    </span>
                    <span className="rounded-full bg-[#fef8e7] px-3 py-1 text-xs font-semibold text-[#b37d04]">
                      {dept.semesters_count} Semesters (3 Years)
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {dept.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{dept.tagline}</p>

                  <ul className="mt-4 space-y-2">
                    {dept.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                      Curriculum &amp; Core Subjects
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {SEMESTERS.map((sem) => (
                        <span
                          key={sem}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {sem}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {dept.subjects.map((subj) => (
                        <span
                          key={subj}
                          className="rounded-md bg-[#eaf4f7]/70 px-2 py-0.5 text-xs font-medium text-[#135d76]"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href="/portal"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#135d76] hover:underline"
                  >
                    <span>Open {dept.code} Student &amp; Faculty Resources</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f7] text-[#135d76]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Department of Applied Sciences
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Foundational courses in Applied Physics, Applied Chemistry,
                  Applied Mathematics, and Communication Skills for 1st-year
                  diploma students.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fef8e7] text-[#b37d04]">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Central Workshop &amp; Practical Training
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Hands-on technical skill development across carpentry, fitting,
                  welding, smithy, and basic electrical &amp; electronics shop
                  practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Campus Infrastructure & Laboratories */}
      <section id="labs" className="border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
                Campus Infrastructure
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Laboratories &amp; Student Facilities
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#135d76] hover:underline"
            >
              <span>View Campus Photos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_LABS.map((lab) => {
              const Icon = lab.icon;
              return (
                <div
                  key={lab.name}
                  className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-5 transition-colors hover:border-[#135d76]/40 hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf4f7] text-[#135d76]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-slate-900">
                    {lab.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {lab.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4b. Department Faculty & Office Staff Preview */}
      <section id="faculty" className="border-b border-slate-200 bg-[#f8fafb] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
                Our Team
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Department Faculty &amp; Office Staff
              </h2>
            </div>
            <Link
              href="/faculty"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#135d76] hover:underline"
            >
              <span>View Full Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Department Faculty */}
            <div className="lg:col-span-7">
              <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-700 uppercase">
                <GraduationCap className="h-4 w-4 text-[#135d76]" />
                <span>Department Faculty</span>
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {faculty.slice(0, 6).map((f) => (
                  <div
                    key={f.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#eaf4f7] px-2 py-0.5 text-[11px] font-bold text-[#135d76]">
                        {f.department}
                      </span>
                      {f.experience && (
                        <span className="text-[11px] font-medium text-slate-500">
                          {f.experience}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-sm font-bold text-slate-900">
                      {f.name}
                    </p>
                    <p className="text-xs font-medium text-[#135d76]">
                      {f.designation}
                    </p>
                    {f.qualification && (
                      <p className="mt-1 text-[11px] text-slate-500">
                        {f.qualification}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Office Staff */}
            <div className="lg:col-span-5">
              <h3 className="flex items-center gap-2 text-sm font-bold tracking-wider text-slate-700 uppercase">
                <Users className="h-4 w-4 text-[#d99b06]" />
                <span>Office &amp; Administrative Staff</span>
              </h3>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="divide-y divide-slate-100">
                  {staff.slice(0, 5).map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-3 p-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {s.name}
                        </p>
                        <p className="text-xs text-slate-600">{s.designation}</p>
                      </div>
                      <span className="rounded-md bg-[#fef8e7] px-2.5 py-1 text-[11px] font-semibold text-[#b37d04]">
                        {s.office_section}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Principal's Message & Important Student Info */}
      <section id="principal" className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-2xl border border-[#135d76]/20 bg-[#eaf4f7]/45 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#135d76] uppercase">
              <Quote className="h-4 w-4 text-[#d99b06]" />
              <span>Principal&apos;s Message</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 italic sm:text-base">
              &ldquo;{settingsMap.principal_message}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-[#135d76]/15 pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#135d76] text-white">
                <GraduationCap className="h-5 w-5 text-[#f0b418]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {settingsMap.principal_name}
                </p>
                <p className="text-xs text-slate-600">
                  Government Polytechnic College, Kotkapura
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#b37d04] uppercase">
              <Award className="h-4 w-4" />
              <span>Scholarships &amp; Student Support</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900">
              Quick Student Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li>
                <a
                  href="http://punjabscholarships.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 hover:border-[#135d76]/30 hover:text-[#135d76]"
                >
                  <span>SC / ST / OBC Scholarships (Punjab)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 hover:border-[#135d76]/30 hover:text-[#135d76]"
                >
                  <span>National Scholarship Portal (Minorities)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://connect.punjab.gov.in/service/grievance/gr1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 hover:border-[#135d76]/30 hover:text-[#135d76]"
                >
                  <span>Grievance Redressal · Helpline 1100</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://telemanas.mohfw.gov.in/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 hover:border-[#135d76]/30 hover:text-[#135d76]"
                >
                  <span>Tele-MANAS Helpline (1800-891-4416)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Press & Gallery Preview */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5 text-[#135d76]" />
                  <h2 className="text-xl font-bold text-slate-900">
                    College in the News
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
              <div className="mt-4 grid grid-cols-2 gap-4">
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
                      className="h-36 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Images className="h-5 w-5 text-[#135d76]" />
                  <h2 className="text-xl font-bold text-slate-900">
                    Campus Photo Gallery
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
              <div className="mt-4 grid grid-cols-2 gap-4">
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
                      className="h-36 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact Us, Map & Quick Enquiry */}
      <section
        id="contact"
        className="border-t border-slate-200 bg-[#eaf4f7]/45 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
              Contact Us
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How to Reach the College
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Map + Directions */}
            <div className="space-y-4 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <iframe
                  title="Government Polytechnic College Kotkapura Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48487.81813726003!2d74.83597659205964!3d30.59125096053903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391751775acf467f%3A0x145b63a6fa3c6729!2sGovernment+Polytechnic+College!5e0!3m2!1sen!2sin!4v1491297611944"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed font-medium text-amber-950">
                <strong>Directions:</strong> Situated on Kotkapura–Moga Highway,
                Near Fun Plaza Multiplex, Devi Wala Road, Kotkapura. The college
                is 5 km from Kotkapura Railway Station and 4.5 km from Kotkapura
                Bus Terminal.
              </div>
            </div>

            {/* Quick Enquiry + Direct Contacts */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="text-base font-bold text-slate-900">
                  Quick Enquiry / Feedback
                </h3>
                <form onSubmit={handleEnquiry} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Contact No"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    required
                    placeholder="Message or admission query..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                  />
                  {enquirySent && (
                    <p className="text-xs font-semibold text-emerald-700">
                      Thank you! Your enquiry has been noted. You can also reach
                      us directly at the numbers below.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600 shadow-xs space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                  <span>{settingsMap.contact_address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                  <span>
                    {settingsMap.contact_phone} · 94632-66303 (T.P.O) ·
                    95016-77880 (Admission Cell)
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                  <span>{settingsMap.contact_email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
