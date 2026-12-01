import type {
  DepartmentInfo,
  FacultyMember,
  OfficeStaffMember,
  SiteSetting,
} from '@/types/database';

export const DEFAULT_SITE_SETTINGS: SiteSetting[] = [
  {
    key: 'affiliation_text',
    value:
      'Approved by AICTE, New Delhi · Affiliated to PSBTE & IT, Chandigarh · Govt. of Punjab',
    label: 'Affiliation & Approval Bar',
    section: 'header',
  },
  {
    key: 'hero_motto',
    value: 'Enter · Learn · Earn',
    label: 'College Motto',
    section: 'hero',
  },
  {
    key: 'hero_title',
    value: 'Government Polytechnic College,',
    label: 'College Name Prefix',
    section: 'hero',
  },
  {
    key: 'hero_city',
    value: 'Kotkapura',
    label: 'College City',
    section: 'hero',
  },
  {
    key: 'hero_subtitle',
    value:
      'Established in 2012 by the Government of Punjab, Government Polytechnic College, Kotkapura is the only government technical institute in District Faridkot—spanning 8.75 acres near Fun Plaza on Moga Bypass.',
    label: 'Hero Introduction',
    section: 'hero',
  },
  {
    key: 'about_text',
    value:
      'Established in 2012 by the Government of Punjab, Government Polytechnic College, Kotkapura is the only government technical institute in District Faridkot. Located near Fun Plaza on Moga Bypass, just 500 meters from the highway, the college campus spans 8.75 acres of lush greenery with state-of-the-art infrastructure, well-equipped labs, airy classrooms, and a rich library.',
    label: 'About the College',
    section: 'about',
  },
  {
    key: 'principal_name',
    value: 'Principal, GPC Kotkapura',
    label: 'Principal Title / Name',
    section: 'about',
  },
  {
    key: 'principal_message',
    value:
      'It is a pride for us that Govt. Polytechnic College, Kotkapura (Faridkot) has performed fairly well in various fields of academics, extra-curricular activities and sports. Our mission is to provide quality technical education to students and emphasize on their holistic development with the services of well qualified, experienced and dedicated faculty and staff.',
    label: "Principal's Message",
    section: 'about',
  },
  {
    key: 'stat_1_value',
    value: '3 Years',
    label: 'Stat 1 Value',
    section: 'stats',
  },
  {
    key: 'stat_1_label',
    value: 'AICTE Diploma',
    label: 'Stat 1 Label',
    section: 'stats',
  },
  {
    key: 'stat_2_value',
    value: 'CSE & ECE',
    label: 'Stat 2 Value',
    section: 'stats',
  },
  {
    key: 'stat_2_label',
    value: 'Core Branches',
    label: 'Stat 2 Label',
    section: 'stats',
  },
  {
    key: 'stat_3_value',
    value: '6 Semesters',
    label: 'Stat 3 Value',
    section: 'stats',
  },
  {
    key: 'stat_3_label',
    value: 'PSBTE & IT Pattern',
    label: 'Stat 3 Label',
    section: 'stats',
  },
  {
    key: 'stat_4_value',
    value: '100%',
    label: 'Stat 4 Value',
    section: 'stats',
  },
  {
    key: 'stat_4_label',
    value: 'Practical Lab Focus',
    label: 'Stat 4 Label',
    section: 'stats',
  },
  {
    key: 'contact_address',
    value:
      'Government Polytechnic College, Near Fun Plaza Multiplex, Devi Wala Road, Kotkapura, District Faridkot, Punjab - 151204',
    label: 'College Address',
    section: 'contact',
  },
  {
    key: 'contact_phone',
    value: '+91 95011-00063 · 01635-510074',
    label: 'Contact Phone',
    section: 'contact',
  },
  {
    key: 'contact_email',
    value: 'gpckotkapura@punjab.gov.in · principalkot@gmail.com',
    label: 'Official Email',
    section: 'contact',
  },
];

export const DEFAULT_DEPARTMENTS: DepartmentInfo[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engineering',
    tagline:
      '3-Year Diploma focusing on Programming, Web Technologies, Operating Systems & Database Management',
    highlights: [
      'Approved by AICTE & affiliated to PSBTE & IT (1st–6th Semester)',
      'Dedicated Software, Networking, IWT & PHP Laboratories',
      'Industrial Training, Minor & Major Project Guidance',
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
      '3-Year Diploma focusing on Digital Electronics, Microprocessors, Embedded Systems & Telecom',
    highlights: [
      'Approved by AICTE & affiliated to PSBTE & IT (1st–6th Semester)',
      'Well-equipped Analog, Digital, Microprocessor & Communication Labs',
      'Hands-on Hardware Troubleshooting & Industrial Exposure',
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

export const DEFAULT_FACULTY: FacultyMember[] = [
  { id: 1, name: 'Er. Puneet', designation: 'Lecturer (CSE)', department: 'CSE', qualification: 'M.Tech (Computer Science)', experience: '10+ Years', email: 'cse.gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 1 },
  { id: 2, name: 'Er. H. Kaur', designation: 'Lecturer (CSE)', department: 'CSE', qualification: 'M.Tech (CSE)', experience: '8+ Years', email: 'cse.gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 2 },
  { id: 3, name: 'Er. S. Kaur', designation: 'Lecturer (ECE)', department: 'ECE', qualification: 'M.Tech (Electronics & Comm.)', experience: '9+ Years', email: 'ece.gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 3 },
  { id: 4, name: 'Er. S. Singh', designation: 'Lecturer (ECE)', department: 'ECE', qualification: 'B.Tech / M.Tech (ECE)', experience: '8+ Years', email: 'ece.gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 4 },
  { id: 5, name: 'Dr. R. Sharma', designation: 'Lecturer (Applied Sciences)', department: 'Applied Sciences', qualification: 'Ph.D. / M.Sc. Physics', experience: '12+ Years', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 5 },
  { id: 6, name: 'Sh. G. Singh', designation: 'Workshop Superintendent', department: 'Workshop', qualification: 'B.Tech (Mechanical Engg.)', experience: '11+ Years', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 6 },
];

export const DEFAULT_OFFICE_STAFF: OfficeStaffMember[] = [
  { id: 1, name: 'Sh. R. Kumar', designation: 'Office Superintendent', office_section: 'Principal Office', email: 'gpckotkapura@punjab.gov.in', phone: '+91 95011-00063', display_order: 1 },
  { id: 2, name: 'Smt. K. Kaur', designation: 'Senior Assistant', office_section: 'Accounts & Establishment', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 2 },
  { id: 3, name: 'Sh. M. Singh', designation: 'Junior Assistant / Clerk', office_section: 'Academic & Examination', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 3 },
  { id: 4, name: 'Smt. P. Rani', designation: 'Librarian', office_section: 'Library', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 4 },
  { id: 5, name: 'Sh. J. Singh', designation: 'Workshop Instructor / Lab Tech.', office_section: 'Workshop & Labs', email: 'gpckotkapura@punjab.gov.in', phone: '01635-510074', display_order: 5 },
];
