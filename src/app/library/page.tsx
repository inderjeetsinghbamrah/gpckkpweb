import {
  BookOpen,
  Clock,
  ExternalLink,
  Laptop,
  Library,
  Newspaper,
  Users,
} from 'lucide-react';

const STATS = [
  { label: 'Engineering & Science Books', value: '8,500+', icon: BookOpen },
  { label: 'Technical Journals & Magazines', value: '25+', icon: Newspaper },
  { label: 'Reading Room Capacity', value: '80 Seats', icon: Users },
  { label: 'Digital Library Terminals', value: '20 Systems', icon: Laptop },
];

const E_RESOURCES = [
  {
    name: 'National Digital Library of India (NDLI)',
    desc: 'IIT Kharagpur digital repository of engineering textbooks, lecture notes & question papers.',
    href: 'https://ndl.iitkgp.ac.in/',
  },
  {
    name: 'NPTEL Video Courses',
    desc: 'Free IIT/IISc video lectures and certification courses for CSE & ECE students.',
    href: 'https://nptel.ac.in/',
  },
  {
    name: 'PSBTE & IT Curriculum & Syllabus',
    desc: 'Official semester-wise diploma syllabi prescribed by PSBTE & IT, Chandigarh.',
    href: 'http://www.punjabteched.net/curriculum/curriculla.htm',
  },
  {
    name: 'DigiLocker Academic Repository',
    desc: 'Access verified digital academic certificates, mark sheets & documents.',
    href: 'https://www.digilocker.gov.in/',
  },
];

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
            <Library className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>Central Learning Resource</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Central Library &amp; Digital Resources
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Supporting CSE, ECE, and Applied Sciences students with textbooks,
            reference handbooks, competitive exam guides, and digital learning
            terminals.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-xs">
          <p className="flex items-center gap-1.5 font-bold text-[#135d76] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>Library Hours</span>
          </p>
          <p className="mt-1 font-medium text-slate-700">
            Mon – Fri: 9:00 AM to 5:00 PM
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-[#135d76]" />
                <span className="h-2 w-2 rounded-full bg-[#d99b06]" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {s.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Rules + E-Resources */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">
            Library Rules &amp; Book Bank
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="rounded-xl bg-slate-50 p-3">
              <strong className="text-slate-900">Membership:</strong> All
              enrolled diploma students receive a valid Library Borrower Card
              upon admission.
            </li>
            <li className="rounded-xl bg-slate-50 p-3">
              <strong className="text-slate-900">Book Issue Limit:</strong>{' '}
              Students may borrow up to 3 textbooks for 14 days; renewal is
              subject to availability.
            </li>
            <li className="rounded-xl bg-slate-50 p-3">
              <strong className="text-slate-900">Book Bank Facility:</strong>{' '}
              Semester-long textbook sets provided to eligible SC/ST and
              meritorious students.
            </li>
            <li className="rounded-xl bg-slate-50 p-3">
              <strong className="text-slate-900">Reading Room:</strong> Strict
              silence and valid college ID card required inside the reading
              hall.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">
            Digital Library &amp; Open E-Resources
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {E_RESOURCES.map((res) => (
              <a
                key={res.name}
                href={res.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafb] p-5 transition-colors hover:border-[#135d76]/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#135d76]">
                      {res.name}
                    </h3>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {res.desc}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-[#135d76]">
                  Open Resource →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
