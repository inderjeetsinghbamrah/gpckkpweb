'use client';

import type {
  ActivityLog,
  ActivityUserType,
  Admin,
  Answer,
  Assignment,
  AssignmentSubmission,
  Attempt,
  AuthSession,
  DepartmentClass,
  GalleryItem,
  NewsItem,
  NoticeItem,
  Question,
  QuestionOption,
  Quiz,
  Semester,
  Student,
  Teacher,
  UserRole,
} from '@/types/database';
import {
  SEED_ACTIVITY_LOG,
  SEED_ADMINS,
  SEED_ANSWERS,
  SEED_ASSIGNMENTS,
  SEED_ATTEMPTS,
  SEED_GALLERY,
  SEED_NEWS,
  SEED_NOTICES,
  SEED_QUESTIONS,
  SEED_QUIZZES,
  SEED_STUDENTS,
  SEED_SUBMISSIONS,
  SEED_SUPERADMIN,
  SEED_TEACHERS,
} from './seed';

/**
 * Unified Data Store (gpckot2026.sql mirror).
 * Currently persists in localStorage for instant interactive prototyping.
 * Next step: Swap each method body with `@supabase/supabase-js` queries against
 * the tables created by `supabase/migrations/001_initial_schema.sql`.
 */

const STORAGE_KEY = 'gpckot2026_store_v1';
const SESSION_KEY = 'gpckot2026_session_v1';

export interface AppDatabaseState {
  admins: Admin[];
  teachers: Teacher[];
  students: Student[];
  assignments: Assignment[];
  assignment_submissions: AssignmentSubmission[];
  quizzes: Quiz[];
  questions: Question[];
  attempts: Attempt[];
  answers: Answer[];
  notices: NoticeItem[];
  news: NewsItem[];
  gallery: GalleryItem[];
  activity_log: ActivityLog[];
}

function getInitialState(): AppDatabaseState {
  return {
    admins: [...SEED_ADMINS],
    teachers: [...SEED_TEACHERS],
    students: [...SEED_STUDENTS],
    assignments: [...SEED_ASSIGNMENTS],
    assignment_submissions: [...SEED_SUBMISSIONS],
    quizzes: [...SEED_QUIZZES],
    questions: [...SEED_QUESTIONS],
    attempts: [...SEED_ATTEMPTS],
    answers: [...SEED_ANSWERS],
    notices: [...SEED_NOTICES],
    news: [...SEED_NEWS],
    gallery: [...SEED_GALLERY],
    activity_log: [...SEED_ACTIVITY_LOG],
  };
}

export function loadDbState(): AppDatabaseState {
  if (typeof window === 'undefined') return getInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getInitialState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as AppDatabaseState;
  } catch {
    return getInitialState();
  }
}

export function saveDbState(state: AppDatabaseState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetDbState(): AppDatabaseState {
  const initial = getInitialState();
  saveDbState(initial);
  return initial;
}

export function loadSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession | null): void {
  if (typeof window === 'undefined') return;
  if (!session) {
    window.localStorage.removeItem(SESSION_KEY);
  } else {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export function appendActivity(
  state: AppDatabaseState,
  entry: {
    user_type: ActivityUserType;
    user_id: number | null;
    action: string;
    entity_type: string | null;
    entity_id: number | null;
    description: string;
  }
): AppDatabaseState {
  const nextId =
    state.activity_log.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const newLog: ActivityLog = {
    id: nextId,
    ...entry,
    created_at: new Date().toISOString(),
  };
  const updated = {
    ...state,
    activity_log: [newLog, ...state.activity_log],
  };
  saveDbState(updated);
  return updated;
}

export function authenticateUser(
  state: AppDatabaseState,
  role: UserRole,
  username: string,
  password: string
): { session: AuthSession | null; error?: string } {
  const cleanUser = username.trim();
  const cleanPass = password.trim();

  if (role === 'student') {
    const found = state.students.find(
      (s) =>
        (s.username === cleanUser || s.roll_no === cleanUser) &&
        s.password === cleanPass
    );
    if (!found) return { session: null, error: 'Invalid student roll number/username or password.' };
    return {
      session: {
        role: 'student',
        id: found.id,
        name: found.name,
        username: found.username,
        class_name: found.class_name,
        semester: found.semester,
        roll_no: found.roll_no,
      },
    };
  }

  if (role === 'teacher') {
    const found = state.teachers.find(
      (t) => t.username.toLowerCase() === cleanUser.toLowerCase() && t.password === cleanPass
    );
    if (!found) return { session: null, error: 'Invalid teacher username or password.' };
    return {
      session: {
        role: 'teacher',
        id: found.id,
        name: found.name,
        username: found.username,
      },
    };
  }

  if (role === 'admin') {
    const found = state.admins.find(
      (a) => a.username === cleanUser && a.password === cleanPass
    );
    if (!found) return { session: null, error: 'Invalid administrator credentials.' };
    return {
      session: {
        role: 'admin',
        id: found.id,
        name: found.name,
        username: found.username,
      },
    };
  }

  // Superadmin
  const foundSuper = SEED_SUPERADMIN.find((sa) => sa.uname === cleanUser);
  if (!foundSuper || cleanPass.length < 4) {
    return { session: null, error: 'Invalid superadmin credentials.' };
  }
  return {
    session: {
      role: 'superadmin',
      id: foundSuper.id,
      name: 'Superadmin (GPC Kotkapura)',
      username: foundSuper.uname,
    },
  };
}

export function submitQuizAttempt(
  state: AppDatabaseState,
  params: {
    quizId: number;
    studentId: number;
    selectedAnswers: Record<number, QuestionOption>;
    autoSubmitted?: boolean;
  }
): { nextState: AppDatabaseState; attempt: Attempt } {
  const quizQuestions = state.questions.filter((q) => q.quiz_id === params.quizId);
  const totalMarks = quizQuestions.reduce((acc, q) => acc + q.marks, 0);

  let score = 0;
  const nextAttemptId =
    state.attempts.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  let nextAnswerId =
    state.answers.reduce((max, a) => Math.max(max, a.id), 0) + 1;

  const newAnswers: Answer[] = quizQuestions.map((q) => {
    const selected = params.selectedAnswers[q.id] ?? null;
    const isCorrect = selected === q.correct_option;
    const marksObtained = isCorrect ? q.marks : 0;
    score += marksObtained;
    return {
      id: nextAnswerId++,
      attempt_id: nextAttemptId,
      question_id: q.id,
      selected_option: selected,
      is_correct: isCorrect,
      marks_obtained: marksObtained,
    };
  });

  const now = new Date().toISOString();
  const attempt: Attempt = {
    id: nextAttemptId,
    quiz_id: params.quizId,
    student_id: params.studentId,
    started_at: now,
    submitted_at: now,
    score,
    total_marks: totalMarks,
    status: params.autoSubmitted ? 'auto_submitted' : 'submitted',
  };

  let nextState: AppDatabaseState = {
    ...state,
    attempts: [...state.attempts, attempt],
    answers: [...state.answers, ...newAnswers],
  };

  nextState = appendActivity(nextState, {
    user_type: 'student',
    user_id: params.studentId,
    action: 'submitted',
    entity_type: 'quiz_attempt',
    entity_id: attempt.id,
    description: `Submitted quiz attempt #${attempt.id} with score ${score}/${totalMarks}`,
  });

  return { nextState, attempt };
}

export const SEMESTERS: Semester[] = [
  '1st Sem',
  '2nd Sem',
  '3rd Sem',
  '4th Sem',
  '5th Sem',
  '6th Sem',
];

export const DEPARTMENTS: {
  code: DepartmentClass;
  name: string;
  tagline: string;
  highlights: string[];
  subjects: string[];
}[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engineering',
    tagline: 'Software Engineering, Web Technologies, Operating Systems & Modern Computing',
    highlights: [
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Hands-on IWT, PHP, Operating Systems & Database Labs',
      'Digital Assignments & Online Timed MCQ Assessments',
    ],
    subjects: ['IWT', 'Operating System', 'PHP', 'DBMS', 'Computer Networks', 'Software Engineering'],
  },
  {
    code: 'ECE',
    name: 'Electronics & Communication Engineering',
    tagline: 'Embedded Systems, Digital Electronics, Signal Processing & Telecom',
    highlights: [
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Modern Microprocessor, VLSI & Communication Labs',
      'Industry-aligned Technical Training & Project Work',
    ],
    subjects: ['Digital Electronics', 'Microprocessors', 'Communication Systems', 'Embedded Systems', 'VLSI', 'Control Systems'],
  },
];
