import type {
  ActivityLog,
  Admin,
  Answer,
  Assignment,
  AssignmentSubmission,
  Attempt,
  GalleryItem,
  NewsItem,
  NoticeItem,
  Question,
  Quiz,
  Student,
  Superadmin,
  Teacher,
} from '@/types/database';

export const SEED_ADMINS: Admin[] = [
  {
    id: 1,
    name: 'Principal GPC Kotkapura',
    username: 'admin',
    password: 'admin123',
    created_at: '2026-08-19T07:14:47Z',
  },
];

export const SEED_SUPERADMIN: Superadmin[] = [
  {
    id: 1,
    uname: 'gpckkp',
    hpassword: 'c99fdada88438218c4c01f8781706cf4',
  },
];

export const SEED_TEACHERS: Teacher[] = [
  {
    id: 1,
    name: 'Puneet Mittal',
    username: 'Puneet',
    password: 'Puneet123',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 2,
    name: 'Harjit Kaur',
    username: 'Hkaur',
    password: 'Hkaur123',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 3,
    name: 'Sukhbir Kaur',
    username: 'Skaur',
    password: 'Skaur123',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 4,
    name: 'Satnam Singh',
    username: 'Ssingh',
    password: 'Ssingh123',
    created_at: '2026-08-19T07:14:47Z',
  },
];

export const SEED_STUDENTS: Student[] = [
  {
    id: 1,
    name: 'AMARDEEP SINGH',
    roll_no: '251549506733',
    class_name: 'CSE',
    semester: '3rd Sem',
    username: '251549506733',
    password: '251549506733',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 2,
    name: 'BHARAT KUMAR',
    roll_no: '251549506735',
    class_name: 'CSE',
    semester: '3rd Sem',
    username: '251549506735',
    password: '251549506735',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 3,
    name: 'TANU RANI',
    roll_no: '241549507391',
    class_name: 'CSE',
    semester: '5th Sem',
    username: '241549507391',
    password: '241549507391',
    created_at: '2026-08-19T07:14:47Z',
  },
  {
    id: 4,
    name: 'NISHA RANI',
    roll_no: '241549507372',
    class_name: 'CSE',
    semester: '5th Sem',
    username: '241549507372',
    password: '241549507372',
    created_at: '2026-08-19T07:14:47Z',
  },
];

export const SEED_ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    title: 'Worksheet1',
    description: 'Complete this assignment',
    class_name: 'CSE',
    semester: '3rd Sem',
    subject: 'IWT',
    max_marks: 10,
    due_date: '2026-08-26T12:57:00',
    file_path: 'uploads/assignments/c42000a362c9a759998ef75b.pdf',
    file_original_name: 'Worksheet1_IWT.pdf',
    teacher_id: 2,
    status: 'published',
    created_at: '2026-08-19T07:40:00Z',
  },
];

export const SEED_SUBMISSIONS: AssignmentSubmission[] = [
  {
    id: 1,
    assignment_id: 1,
    student_id: 1,
    file_path: 'uploads/submissions/5fb8c490b1c3964746cd286d.pdf',
    file_original_name: 'Worksheet1_IWT.pdf',
    submitted_at: '2026-08-19T13:11:44',
    marks_obtained: 5.0,
    feedback: 'Work Hard',
    evaluated_at: '2026-08-19T13:12:32',
    evaluated_by: 2,
    status: 'evaluated',
  },
];

export const SEED_QUIZZES: Quiz[] = [
  {
    id: 1,
    title: 'Quiz1',
    class_name: 'CSE',
    semester: '3rd Sem',
    subject: 'Operating System',
    instructions: 'Attempt all questions within the stipulated time.',
    duration_minutes: 2,
    total_marks: 2,
    teacher_id: 2,
    status: 'published',
    created_at: '2026-08-19T07:54:26Z',
  },
  {
    id: 2,
    title: 'Quiz1',
    class_name: 'CSE',
    semester: '5th Sem',
    subject: 'PHP',
    instructions: 'Attempt the quiz',
    duration_minutes: 2,
    total_marks: 2,
    teacher_id: 2,
    status: 'published',
    created_at: '2026-08-19T08:14:55Z',
  },
];

export const SEED_QUESTIONS: Question[] = [
  {
    id: 1,
    quiz_id: 1,
    question_text: 'MS office is a _________ type of software',
    option_a: 'Application Software',
    option_b: 'Utility Software',
    option_c: 'System Software',
    option_d: 'None of these',
    correct_option: 'A',
    marks: 1,
  },
  {
    id: 2,
    quiz_id: 1,
    question_text: 'Which of these is not an Operating System',
    option_a: 'Windows',
    option_b: 'Android',
    option_c: 'Ubuntu',
    option_d: 'PHP',
    correct_option: 'D',
    marks: 1,
  },
  {
    id: 3,
    quiz_id: 2,
    question_text: 'PHP stands for:-',
    option_a: 'Hyper Text Pre Processor',
    option_b: 'Pre Hypertext Processor',
    option_c: 'Hyper Pre Processor',
    option_d: 'None of these',
    correct_option: 'A',
    marks: 1,
  },
  {
    id: 4,
    quiz_id: 2,
    question_text: 'Php is a _________ language.',
    option_a: 'Scripting Language',
    option_b: 'High Level Programming Language',
    option_c: 'Serverside Scripting Language',
    option_d: 'All of these',
    correct_option: 'D',
    marks: 1,
  },
];

export const SEED_ATTEMPTS: Attempt[] = [
  {
    id: 1,
    quiz_id: 1,
    student_id: 1,
    started_at: '2026-08-19T13:25:38',
    submitted_at: '2026-08-19T13:25:45',
    score: 2,
    total_marks: 2,
    status: 'submitted',
  },
];

export const SEED_ANSWERS: Answer[] = [
  {
    id: 1,
    attempt_id: 1,
    question_id: 1,
    selected_option: 'A',
    is_correct: true,
    marks_obtained: 1,
  },
  {
    id: 2,
    attempt_id: 1,
    question_id: 2,
    selected_option: 'D',
    is_correct: true,
    marks_obtained: 1,
  },
];

export const SEED_NOTICES: NoticeItem[] = [
  {
    id: 66,
    date: '27-07-2026',
    new: 'New Session has been started from today. Students are coming with zeal to start the session',
  },
  {
    id: 65,
    date: '20-07-2026',
    new: 'Around 25 students in Electronics and Communication Engineering and 15 students in Computer Science and Engineering have taken admission in Second Round of Admission Counselling',
  },
];

// Representative records from `news` table (150+ clippings in gpckot2026.sql)
export const SEED_NEWS: NewsItem[] = [
  { id: 164, filename: 'gpc_164.jpeg', title: 'Second Round Admission Counselling Report', category: 'Admissions' },
  { id: 163, filename: 'gpc_163.jpeg', title: 'New Academic Session 2026 Inauguration', category: 'Campus' },
  { id: 162, filename: 'gpc_162.jpeg', title: 'CSE & ECE Technical Workshop Highlights', category: 'Academics' },
  { id: 161, filename: 'gpc_161.jpeg', title: 'Campus Placement & Career Guidance Drive', category: 'Placements' },
  { id: 160, filename: 'gpc_160.jpeg', title: 'Annual Sports & Youth Festival Coverage', category: 'Events' },
  { id: 159, filename: 'gpc_159.jpeg', title: 'Industry-Academia Interaction Seminar', category: 'Academics' },
  { id: 27, filename: 'gpc_27.jpg', title: 'Polytechnic Merit Holders Felicitated', category: 'Achievements' },
  { id: 5, filename: 'gpc_5.jpg', title: 'GPC Kotkapura Foundation & Heritage Feature', category: 'Press Archive' },
];

// Representative records from `gallery` table (440+ photos in gpckot2026.sql)
export const SEED_GALLERY: GalleryItem[] = [
  { id: 557, filename: 'gpc_557.jpeg', caption: 'New Academic Session Orientation 2026', category: 'Campus Life' },
  { id: 556, filename: 'gpc_556.jpeg', caption: 'Computer Science & Engineering Lab Session', category: 'CSE Labs' },
  { id: 555, filename: 'gpc_555.jpeg', caption: 'Electronics & Communication Practical Bench', category: 'ECE Labs' },
  { id: 554, filename: 'gpc_554.jpeg', caption: 'Admission Counselling Helpdesk', category: 'Admissions' },
  { id: 553, filename: 'gpc_553.jpeg', caption: 'Faculty & Student Interaction Seminar', category: 'Events' },
  { id: 552, filename: 'gpc_552.jpeg', caption: 'Digital Library & Reading Hall', category: 'Campus Life' },
  { id: 551, filename: 'gpc_551.jpeg', caption: 'Project Exhibition & Technical Showcase', category: 'Projects' },
  { id: 550, filename: 'gpc_550.jpeg', caption: 'Campus Green Quadrangle & Main Block', category: 'Campus Life' },
  { id: 67, filename: 'gpc_67.jpeg', caption: 'Annual Convocation & Award Ceremony', category: 'Events' },
];

export const SEED_ACTIVITY_LOG: ActivityLog[] = [
  { id: 15, user_type: 'admin', user_id: 1, action: 'login', entity_type: 'admin', entity_id: 1, description: 'Administrator logged in from common login', created_at: '2026-08-19T09:22:08Z' },
  { id: 13, user_type: 'teacher', user_id: 2, action: 'created', entity_type: 'quiz', entity_id: 2, description: "Created quiz 'Quiz1' for CSE 5th Sem", created_at: '2026-08-19T08:14:55Z' },
  { id: 12, user_type: 'student', user_id: 1, action: 'submitted', entity_type: 'quiz_attempt', entity_id: 1, description: 'Submitted quiz attempt #1 with score 2', created_at: '2026-08-19T07:55:45Z' },
  { id: 10, user_type: 'teacher', user_id: 2, action: 'created', entity_type: 'quiz', entity_id: 1, description: "Created quiz 'Quiz1' for CSE 3rd Sem", created_at: '2026-08-19T07:54:26Z' },
  { id: 6, user_type: 'teacher', user_id: 2, action: 'evaluated', entity_type: 'assignment_submission', entity_id: 1, description: "Evaluated 'Worksheet1' submission: 5/10", created_at: '2026-08-19T07:42:32Z' },
  { id: 4, user_type: 'student', user_id: 1, action: 'submitted', entity_type: 'assignment', entity_id: 1, description: "Submitted assignment 'Worksheet1' (submitted)", created_at: '2026-08-19T07:41:44Z' },
  { id: 2, user_type: 'teacher', user_id: 2, action: 'created', entity_type: 'assignment', entity_id: 1, description: "Created assignment 'Worksheet1' for CSE 3rd Sem", created_at: '2026-08-19T07:40:00Z' },
];
