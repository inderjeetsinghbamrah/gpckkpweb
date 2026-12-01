'use client';

import { useState } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Images,
  Phone,
  TrendingUp,
} from 'lucide-react';
import { MediaPlaceholder } from '@/components/MediaPlaceholder';

const RECRUITING_COMPANIES = [
  { name: 'Infosys (BPM / IT Support)', sector: 'IT & Software', location: 'Chandigarh / Mohali' },
  { name: 'Tech Mahindra', sector: 'IT Services & Telecom', location: 'Chandigarh' },
  { name: 'HCL Technologies', sector: 'Software & Infrastructure', location: 'Noida / Chandigarh' },
  { name: 'Vardhman Textiles Ltd.', sector: 'Automation & Maintenance', location: 'Ludhiana / Baddi' },
  { name: 'Swaraj Engines / Mahindra', sector: 'Electronics & Controls', location: 'Mohali' },
  { name: 'CS Soft Solutions', sector: 'Web & PHP Development', location: 'Mohali' },
];

const PLACEMENT_RECORDS = [
  { id: 1, student: 'Arshdeep Singh', roll: '231549506104', branch: 'CSE', company: 'CS Soft Solutions', role: 'Junior Web Developer', year: '2025', pkg: '2.4 LPA' },
  { id: 2, student: 'Simranjeet Kaur', roll: '231549506118', branch: 'CSE', company: 'Infosys (IT Support)', role: 'Operations Executive', year: '2025', pkg: '2.6 LPA' },
  { id: 3, student: 'Harpreet Singh', roll: '231549507012', branch: 'ECE', company: 'Tech Mahindra', role: 'Network Technician', year: '2025', pkg: '2.5 LPA' },
  { id: 4, student: 'Manpreet Kaur', roll: '231549507029', branch: 'ECE', company: 'Vardhman Textiles Ltd.', role: 'Diploma Engineer Trainee', year: '2025', pkg: '2.4 LPA' },
  { id: 5, student: 'Gurpreet Singh', roll: '221549506041', branch: 'CSE', company: 'HCL Technologies', role: 'IT Support Associate', year: '2024', pkg: '2.4 LPA' },
  { id: 6, student: 'Navjot Kaur', roll: '221549507015', branch: 'ECE', company: 'Swaraj Engines Ltd.', role: 'DET (Electronics)', year: '2024', pkg: '2.7 LPA' },
];

const PLACEMENT_PICS = [
  { id: 1, filename: 'placement-drive-2025.jpg', title: 'Campus Placement Drive 2025', category: 'Placements' },
  { id: 2, filename: 'tpo-workshop-cse.jpg', title: 'Technical Interview & Resume Workshop', category: 'TPO Cell' },
  { id: 3, filename: 'ece-campus-selection.jpg', title: 'ECE Diploma Trainee Selection', category: 'Recruiters' },
  { id: 4, filename: 'industry-visit-mohali.jpg', title: 'Industrial Training & Orientation', category: 'Industry' },
];

export default function PlacementsPage() {
  const [branchFilter, setBranchFilter] = useState<'ALL' | 'CSE' | 'ECE'>('ALL');

  const filteredRecords = PLACEMENT_RECORDS.filter(
    (r) => branchFilter === 'ALL' || r.branch === branchFilter
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
            <Briefcase className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>Training &amp; Placement Cell</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Campus Placements &amp; Recruiters
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Dedicated Training &amp; Placement Office (TPO) guiding CSE &amp; ECE
            diploma students toward industrial training, campus drives, and
            entrepreneurship.
          </p>
        </div>
        <div className="rounded-2xl border border-[#135d76]/20 bg-[#eaf4f7]/60 px-4 py-3 text-xs">
          <p className="font-bold text-[#135d76] uppercase">T.P.O. Contact</p>
          <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-bold text-slate-900">
            <Phone className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>+91 94632-66303</span>
          </p>
        </div>
      </div>

      {/* Placement Highlights / Pics */}
      <div className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Images className="h-5 w-5 text-[#135d76]" />
          <span>Placement Drives &amp; Campus Highlights</span>
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACEMENT_PICS.map((pic) => (
            <div
              key={pic.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <MediaPlaceholder
                variant="gallery"
                filename={pic.filename}
                title={pic.title}
                category={pic.category}
                className="h-44"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Recruiting Companies */}
      <div className="mt-12">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Building2 className="h-5 w-5 text-[#135d76]" />
          <span>Recruiting Companies &amp; Industry Partners</span>
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RECRUITING_COMPANIES.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#fef8e7] px-2.5 py-1 text-[11px] font-semibold text-[#b37d04]">
                  {c.sector}
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#135d76]" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">{c.name}</h3>
              <p className="mt-1 text-xs text-slate-500">Location: {c.location}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabular Placement Record */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <TrendingUp className="h-5 w-5 text-[#135d76]" />
            <span>Student Placement Record</span>
          </h2>
          <div className="flex gap-1.5">
            {(['ALL', 'CSE', 'ECE'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranchFilter(b)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  branchFilter === b
                    ? 'bg-[#135d76] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Roll No</th>
                <th className="px-4 py-3">Branch</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Session</th>
                <th className="px-4 py-3">Package</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    {rec.student}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">
                    {rec.roll}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-[#eaf4f7] px-2 py-0.5 text-xs font-bold text-[#135d76]">
                      {rec.branch}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-800">{rec.company}</td>
                  <td className="px-4 py-3 text-slate-600">{rec.role}</td>
                  <td className="px-4 py-3 text-slate-600">{rec.year}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">
                    {rec.pkg}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
