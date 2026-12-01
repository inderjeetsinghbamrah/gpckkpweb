'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, GraduationCap } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS, settingsArrayToMap } from '@/lib/data/defaults';
import type { SiteSetting } from '@/types/database';

export function Footer() {
  const [contact, setContact] = useState<Record<string, string>>(() =>
    settingsArrayToMap(DEFAULT_SITE_SETTINGS)
  );

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then((data: { settings?: SiteSetting[] }) => {
        if (active && data.settings?.length) {
          setContact(settingsArrayToMap(data.settings));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-slate-200 bg-white p-0.5">
                <Image
                  src="/images/logo.jpg"
                  alt="GPC Kotkapura Logo"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Government Polytechnic College, Kotkapura
                </h3>
                <p className="text-xs font-semibold tracking-wider text-[#135d76] uppercase">
                  Enter · Learn · Earn
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              Empowering technical education in Punjab through industry-aligned diploma
              programs in Computer Science &amp; Engineering (CSE) and Electronics &amp;
              Communication Engineering (ECE).
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#135d76]/20 bg-[#eaf4f7] px-3 py-1 text-xs font-medium text-[#135d76]">
              <GraduationCap className="h-3.5 w-3.5 text-[#d99b06]" />
              <span>Dept. of Technical Education &amp; Industrial Training, Punjab</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navigation
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-[#135d76]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#departments" className="hover:text-[#135d76]">
                  Departments (CSE &amp; ECE)
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-[#135d76]">
                  Notices &amp; Press Clippings
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#135d76]">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-[#135d76]">
                  Student / Teacher / Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Campus Contact
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
                <span>{contact.contact_address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#135d76]" />
                <span>{contact.contact_phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#135d76]" />
                <span>{contact.contact_email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Government Polytechnic College, Kotkapura. All rights reserved.</p>
          <p>Affiliated to PSBTE &amp; IT, Chandigarh · Approved by AICTE, New Delhi</p>
        </div>
      </div>
    </footer>
  );
}
