'use client';

import {
  AlertTriangle,
  Download,
  FileCheck2,
  PhoneCall,
  ShieldAlert,
  Users,
} from 'lucide-react';

const COMMITTEE_MEMBERS = [
  {
    sr: 1,
    role: 'Chairperson (Head of Institution)',
    designation: 'Principal, GPC Kotkapura',
    dept: 'Administration',
    contact: '+91 95011-00063',
  },
  {
    sr: 2,
    role: 'Convener / Nodal Officer',
    designation: 'Senior Lecturer (CSE)',
    dept: 'Computer Science & Engg.',
    contact: '01635-510074',
  },
  {
    sr: 3,
    role: 'Faculty Member (Squad Incharge)',
    designation: 'Lecturer (ECE)',
    dept: 'Electronics & Comm. Engg.',
    contact: '01635-510074',
  },
  {
    sr: 4,
    role: 'Faculty Member (1st Year Coordinator)',
    designation: 'Lecturer (Applied Sciences)',
    dept: 'Applied Sciences',
    contact: '01635-510074',
  },
  {
    sr: 5,
    role: 'Civil & Police Administration Rep.',
    designation: 'SHO / Representative, Kotkapura',
    dept: 'Local Administration',
    contact: '112 / 1100',
  },
  {
    sr: 6,
    role: 'Student & Parent Representatives',
    designation: 'Senior & Fresher Representatives',
    dept: 'Student Welfare',
    contact: 'gpckotkapura@punjab.gov.in',
  },
];

const DOCUMENTS = [
  {
    title: 'AICTE Anti-Ragging Policy & Regulations',
    desc: 'Zero-tolerance statutory policy prohibiting ragging on campus and hostels.',
    tag: 'Policy',
  },
  {
    title: 'Anti-Ragging Committee Notification',
    desc: 'Official constitution of the Internal Anti-Ragging Committee.',
    tag: 'Committee',
  },
  {
    title: 'Anti-Ragging Squad Duty Roster',
    desc: 'Campus & workshop monitoring squad details for surprise inspections.',
    tag: 'Squad',
  },
  {
    title: 'Student & Parent Anti-Ragging Affidavit',
    desc: 'Mandatory undertaking format to be submitted at the time of admission.',
    tag: 'Affidavit',
  },
];

export default function AntiRaggingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold tracking-wider text-rose-700 uppercase">
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>Zero Tolerance Campus</span>
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Anti-Ragging Policy, Committee &amp; Helpline
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Government Polytechnic College, Kotkapura strictly enforces AICTE and
          PSBTE &amp; IT anti-ragging regulations. Ragging in any form within or
          outside the campus is a punishable offence.
        </p>
      </div>

      {/* Helpline Banner */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 uppercase">
            <PhoneCall className="h-4 w-4" />
            <span>National Anti-Ragging Helpline</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">1800-180-5522</p>
          <p className="mt-1 text-xs text-slate-600">
            24×7 Toll-Free · helpline@antiragging.in
          </p>
        </div>

        <div className="rounded-2xl border border-[#135d76]/20 bg-[#eaf4f7]/70 p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#135d76] uppercase">
            <AlertTriangle className="h-4 w-4 text-[#d99b06]" />
            <span>College Control Room</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">+91 95011-00063</p>
          <p className="mt-1 text-xs text-slate-600">
            01635-510074 · gpckotkapura@punjab.gov.in
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase">
            <PhoneCall className="h-4 w-4" />
            <span>Punjab Unified Helpline</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">1100</p>
          <p className="mt-1 text-xs text-slate-600">
            connect.punjab.gov.in · Grievance Redressal
          </p>
        </div>
      </div>

      {/* Internal Committee Table */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
          <Users className="h-5 w-5 text-[#135d76]" />
          <h2 className="text-lg font-bold text-slate-900">
            Internal Anti-Ragging Committee &amp; Squad
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                <th className="px-4 py-3">Sr.</th>
                <th className="px-4 py-3">Committee Role</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Department / Wing</th>
                <th className="px-4 py-3">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMMITTEE_MEMBERS.map((m) => (
                <tr key={m.sr} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">
                    {m.sr}
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {m.role}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{m.designation}</td>
                  <td className="px-4 py-3 text-slate-600">{m.dept}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[#135d76]">
                    {m.contact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Policy & Affidavit Downloads */}
      <div className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <FileCheck2 className="h-5 w-5 text-[#135d76]" />
          <span>Policy Documents &amp; Student Affidavit</span>
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {DOCUMENTS.map((doc) => (
            <div
              key={doc.title}
              className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <span className="rounded-full bg-[#eaf4f7] px-2.5 py-0.5 text-[11px] font-semibold text-[#135d76]">
                  {doc.tag}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {doc.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600">{doc.desc}</p>
              </div>
              <a
                href="https://www.antiragging.in/affidavit_registration_disclaimer.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#135d76] hover:bg-[#eaf4f7]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Open</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
