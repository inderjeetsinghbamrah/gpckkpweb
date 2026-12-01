'use client';

import { useEffect, useState } from 'react';
import {
  Building2,
  GraduationCap,
  Mail,
  Phone,
  Users,
} from 'lucide-react';
import { DEFAULT_FACULTY, DEFAULT_OFFICE_STAFF } from '@/lib/data/defaults';
import type { FacultyMember, OfficeStaffMember } from '@/types/database';

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>(DEFAULT_FACULTY);
  const [staff, setStaff] = useState<OfficeStaffMember[]>(DEFAULT_OFFICE_STAFF);
  const [deptFilter, setDeptFilter] = useState('All');
  const [officeFilter, setOfficeFilter] = useState('All');

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then((data: { faculty?: FacultyMember[]; staff?: OfficeStaffMember[] }) => {
        if (!active) return;
        if (data.faculty?.length) setFaculty(data.faculty);
        if (data.staff?.length) setStaff(data.staff);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const deptTabs = [
    'All',
    ...Array.from(new Set(faculty.map((f) => f.department))),
  ];
  const officeTabs = [
    'All',
    ...Array.from(new Set(staff.map((s) => s.office_section))),
  ];

  const filteredFaculty = faculty.filter(
    (f) => deptFilter === 'All' || f.department === deptFilter
  );
  const filteredStaff = staff.filter(
    (s) => officeFilter === 'All' || s.office_section === officeFilter
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
          <Users className="h-3.5 w-3.5 text-[#d99b06]" />
          <span>Academic &amp; Administrative Directory</span>
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Department Faculty &amp; Office Staff
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Qualified teaching faculty across CSE, ECE, Applied Sciences, and
          Workshop, along with the administrative office staff supporting
          students at Government Polytechnic College, Kotkapura.
        </p>
      </div>

      {/* Section 1: Department Faculty */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#135d76]" />
            <h2 className="text-xl font-bold text-slate-900">
              Department Faculty
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {deptTabs.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDeptFilter(dept)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  deptFilter === dept
                    ? 'bg-[#135d76] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFaculty.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-lg bg-[#eaf4f7] px-2.5 py-1 text-xs font-bold text-[#135d76]">
                  {member.department}
                </span>
                {member.experience && (
                  <span className="rounded-full bg-[#fef8e7] px-2.5 py-0.5 text-[11px] font-semibold text-[#b37d04]">
                    {member.experience}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[#135d76]">
                {member.designation}
              </p>

              {member.qualification && (
                <p className="mt-3 text-xs text-slate-600">
                  <strong>Qualification:</strong> {member.qualification}
                </p>
              )}

              <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                {member.email && (
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-[#135d76]" />
                    <span className="truncate">{member.email}</span>
                  </p>
                )}
                {member.phone && (
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#135d76]" />
                    <span>{member.phone}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Office & Administrative Staff */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#135d76]" />
            <h2 className="text-xl font-bold text-slate-900">
              Office &amp; Administrative Staff
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {officeTabs.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setOfficeFilter(sec)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  officeFilter === sec
                    ? 'bg-[#135d76] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Designation</th>
                  <th className="px-5 py-3.5">Office Department / Section</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStaff.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {s.name}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {s.designation}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-md bg-[#eaf4f7] px-2.5 py-0.5 text-xs font-semibold text-[#135d76]">
                        {s.office_section}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {s.email ?? '—'}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                      {s.phone ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
