import type { DepartmentInfo, SiteSetting } from '@/types/database';

export const DEFAULT_SITE_SETTINGS: SiteSetting[] = [
  {
    key: 'hero_motto',
    value: 'Enter · Learn · Earn',
    label: 'Hero Motto Badge',
    section: 'hero',
  },
  {
    key: 'hero_title',
    value: 'Government Polytechnic College,',
    label: 'Hero Title Prefix',
    section: 'hero',
  },
  {
    key: 'hero_city',
    value: 'Kotkapura',
    label: 'Hero Highlighted City',
    section: 'hero',
  },
  {
    key: 'hero_subtitle',
    value:
      'A premier technical institution fostering hands-on engineering excellence in Computer Science & Engineering and Electronics & Communication Engineering—powered by a unified digital campus and learning portal.',
    label: 'Hero Description',
    section: 'hero',
  },
  {
    key: 'session_banner_title',
    value: 'Session 2026–27 Active',
    label: 'Session Banner Title',
    section: 'hero',
  },
  {
    key: 'session_banner_subtitle',
    value: 'Common Login for Students, Faculty & Principal Administration',
    label: 'Session Banner Subtitle',
    section: 'hero',
  },
  {
    key: 'stat_1_value',
    value: 'CSE & ECE',
    label: 'Stat 1 Value',
    section: 'stats',
  },
  {
    key: 'stat_1_label',
    value: 'Diploma Wings',
    label: 'Stat 1 Label',
    section: 'stats',
  },
  {
    key: 'stat_2_value',
    value: '6 Semesters',
    label: 'Stat 2 Value',
    section: 'stats',
  },
  {
    key: 'stat_2_label',
    value: 'Structured Curriculum',
    section: 'stats',
    label: 'Stat 2 Label',
  },
  {
    key: 'stat_3_value',
    value: 'Live LMS',
    label: 'Stat 3 Value',
    section: 'stats',
  },
  {
    key: 'stat_3_label',
    value: 'Quizzes & Worksheets',
    label: 'Stat 3 Label',
    section: 'stats',
  },
  {
    key: 'stat_4_value',
    value: '500+',
    label: 'Stat 4 Value',
    section: 'stats',
  },
  {
    key: 'stat_4_label',
    value: 'Gallery & Press Items',
    label: 'Stat 4 Label',
    section: 'stats',
  },
  {
    key: 'contact_address',
    value: 'Kotkapura, District Faridkot, Punjab - 151204',
    label: 'College Address',
    section: 'contact',
  },
  {
    key: 'contact_phone',
    value: '+91 (01635) 220-XXX',
    label: 'Contact Phone',
    section: 'contact',
  },
  {
    key: 'contact_email',
    value: 'principal@gpckotkapura.ac.in',
    label: 'Official Email',
    section: 'contact',
  },
];

export const DEFAULT_DEPARTMENTS: DepartmentInfo[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engineering',
    tagline:
      'Software Engineering, Web Technologies, Operating Systems & Modern Computing',
    highlights: [
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Hands-on IWT, PHP, Operating Systems & Database Labs',
      'Digital Assignments & Online Timed MCQ Assessments',
    ],
    subjects: [
      'IWT',
      'Operating System',
      'PHP',
      'DBMS',
      'Computer Networks',
      'Software Engineering',
    ],
    semesters_count: 6,
  },
  {
    code: 'ECE',
    name: 'Electronics & Communication Engineering',
    tagline:
      'Embedded Systems, Digital Electronics, Signal Processing & Telecom',
    highlights: [
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Modern Microprocessor, VLSI & Communication Labs',
      'Industry-aligned Technical Training & Project Work',
    ],
    subjects: [
      'Digital Electronics',
      'Microprocessors',
      'Communication Systems',
      'Embedded Systems',
      'VLSI',
      'Control Systems',
    ],
    semesters_count: 6,
  },
];

export function settingsArrayToMap(
  items: SiteSetting[]
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const item of items) {
    map[item.key] = item.value;
  }
  return map;
}
