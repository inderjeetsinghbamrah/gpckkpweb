// TypeScript interfaces mapped 1:1 to gpckot2026.sql (ready for Supabase Postgres)

export type DepartmentClass = 'CSE' | 'ECE';

export type Semester =
  | '1st Sem'
  | '2nd Sem'
  | '3rd Sem'
  | '4th Sem'
  | '5th Sem'
  | '6th Sem';

export type PublishStatus = 'draft' | 'published' | 'closed';
export type SubmissionStatus = 'submitted' | 'evaluated' | 'late';
export type AttemptStatus = 'in_progress' | 'submitted' | 'auto_submitted';
export type QuestionOption = 'A' | 'B' | 'C' | 'D';
export type UserRole = 'student' | 'teacher' | 'admin' | 'superadmin';
export type ActivityUserType = 'admin' | 'teacher' | 'student';

export interface ActivityLog {
  id: number;
  user_type: ActivityUserType;
  user_id: number | null;
  action: string;
  entity_type: string | null;
  entity_id: number | null;
  description: string;
  created_at: string;
}

export interface Admin {
  id: number;
  name: string;
  username: string;
  password?: string;
  created_at: string;
}

export interface Superadmin {
  id: number;
  uname: string;
  hpassword?: string;
}

export interface Teacher {
  id: number;
  name: string;
  username: string;
  password?: string;
  created_at: string;
}

export interface Student {
  id: number;
  name: string;
  roll_no: string;
  class_name: DepartmentClass;
  semester: Semester;
  username: string;
  password?: string;
  created_at: string;
}

export interface Assignment {
  id: number;
  title: string;
  description: string | null;
  class_name: DepartmentClass;
  semester: Semester;
  subject: string;
  max_marks: number;
  due_date: string;
  file_path: string | null;
  file_original_name: string | null;
  teacher_id: number;
  status: PublishStatus;
  created_at: string;
}

export interface AssignmentSubmission {
  id: number;
  assignment_id: number;
  student_id: number;
  file_path: string;
  file_original_name: string;
  submitted_at: string;
  marks_obtained: number | null;
  feedback: string | null;
  evaluated_at: string | null;
  evaluated_by: number | null;
  status: SubmissionStatus;
}

export interface Quiz {
  id: number;
  title: string;
  class_name: DepartmentClass;
  semester: Semester;
  subject: string;
  instructions: string | null;
  duration_minutes: number;
  total_marks: number;
  teacher_id: number;
  status: PublishStatus;
  created_at: string;
}

export interface Question {
  id: number;
  quiz_id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: QuestionOption;
  marks: number;
}

export interface Attempt {
  id: number;
  quiz_id: number;
  student_id: number;
  started_at: string;
  submitted_at: string | null;
  score: number;
  total_marks: number;
  status: AttemptStatus;
}

export interface Answer {
  id: number;
  attempt_id: number;
  question_id: number;
  selected_option: QuestionOption | null;
  is_correct: boolean;
  marks_obtained: number;
}

export interface NoticeItem {
  id: number;
  date: string;
  new: string;
}

export interface NewsItem {
  id: number;
  filename: string;
  title?: string;
  category?: string;
}

export interface GalleryItem {
  id: number;
  filename: string;
  caption?: string;
  category?: string;
}

export interface AuthSession {
  role: UserRole;
  id: number;
  name: string;
  username: string;
  class_name?: DepartmentClass;
  semester?: Semester;
  roll_no?: string;
}

export interface SiteSetting {
  key: string;
  value: string;
  label: string;
  section: string;
  updated_at?: string;
}

export interface DepartmentInfo {
  code: DepartmentClass;
  name: string;
  tagline: string;
  highlights: string[];
  subjects: string[];
  semesters_count: number;
  updated_at?: string;
}

export interface FacultyMember {
  id: number;
  name: string;
  designation: string;
  department: string;
  qualification: string | null;
  experience: string | null;
  email: string | null;
  phone: string | null;
  display_order: number;
}

export interface OfficeStaffMember {
  id: number;
  name: string;
  designation: string;
  office_section: string;
  email: string | null;
  phone: string | null;
  display_order: number;
}
