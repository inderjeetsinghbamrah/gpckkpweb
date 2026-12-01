import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';

const EOA_YEARS = [
  '2025–26',
  '2024–25',
  '2023–24',
  '2022–23',
  '2021–22',
  '2020–21',
  '2019–20',
  '2018–19',
  '2017–18',
  '2016–17',
  '2015–16',
  '2014–15',
  '2013–14',
  '2012–13',
];

const COMMITTEES = [
  {
    name: 'Internal Complaint Committee (ICC)',
    purpose: 'Gender sensitization and redressal of workplace/campus complaints.',
  },
  {
    name: 'Admission Committee',
    purpose: 'Transparent merit counseling, document verification & student onboarding.',
  },
  {
    name: 'Anti-Ragging Committee & Squad',
    purpose: 'Zero-tolerance campus monitoring and student welfare.',
  },
  {
    name: 'Grievance Redressal Cell',
    purpose: 'Timely resolution of academic, examination & campus grievances.',
  },
];

export default function AictePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>Statutory Compliance &amp; Governance</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            AICTE Approvals, Committees &amp; Mandatory Disclosure
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Affiliations, Extension of Approval (EOA) archive, statutory
            committees, RTI services, and Citizen Charter for Government
            Polytechnic College, Kotkapura.
          </p>
        </div>

        <a
          href="https://www.aicte-india.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#135d76] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0d4457]"
        >
          <span>AICTE Official Portal</span>
          <ExternalLink className="h-4 w-4 text-[#f0b418]" />
        </a>
      </div>

      {/* Affiliations & Mandatory Disclosure */}
      <div id="affiliations" className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Award className="h-5 w-5 text-[#135d76]" />
            <h2>Affiliations &amp; Recognition</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
              <span>
                <strong>AICTE, New Delhi:</strong> Approved 3-Year Diploma
                Engineering courses (CSE &amp; ECE) since 2012–13.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
              <span>
                <strong>PSBTE &amp; IT, Chandigarh:</strong> Affiliated for
                curriculum, examinations, and diploma certification.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#135d76]" />
              <span>
                <strong>Department of Technical Education, Punjab:</strong>{' '}
                Government of Punjab technical institution.
              </span>
            </li>
          </ul>
        </div>

        <div id="disclosure" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <FileCheck className="h-5 w-5 text-[#d99b06]" />
            <h2>Mandatory Disclosure &amp; EOA Archive</h2>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Extension of Approval (EOA) granted continuously from 2012–13 to
            2025–26:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {EOA_YEARS.map((yr) => (
              <span
                key={yr}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-[#135d76]"
              >
                EOA {yr}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Committees */}
      <div id="committees" className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Users className="h-5 w-5 text-[#135d76]" />
          <span>Institutional Committees</span>
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {COMMITTEES.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="text-sm font-bold text-slate-900">{c.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {c.purpose}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RTI & Citizen Charter */}
      <div id="governance" className="mt-10 rounded-2xl border border-[#135d76]/20 bg-[#eaf4f7]/50 p-6">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Scale className="h-5 w-5 text-[#135d76]" />
          <h2>RTI Services &amp; Citizen Charter</h2>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Public information, RTI disclosures, and citizen grievance redressal
          portals under the Government of Punjab.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="http://www.punjabteched.net/rti_main.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0d4457]"
          >
            <span>RTI Services Portal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://connect.punjab.gov.in/service/grievance/gr1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>Citizen Charter &amp; Grievance Redressal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/anti-ragging"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#135d76] hover:bg-slate-50"
          >
            <span>Anti-Ragging Committee &amp; Helpline</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
