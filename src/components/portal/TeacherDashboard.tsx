'use client';

import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle,
  PlusCircle,
} from 'lucide-react';
import type { AppDatabaseState } from '@/lib/data/repository';
import {
  SEMESTERS,
  appendActivity,
  saveDbState,
} from '@/lib/data/repository';
import type {
  AuthSession,
  DepartmentClass,
  QuestionOption,
  Semester,
} from '@/types/database';

interface TeacherDashboardProps {
  session: AuthSession;
  db: AppDatabaseState;
  onUpdateDb: (next: AppDatabaseState) => void;
}

export function TeacherDashboard({
  session,
  db,
  onUpdateDb,
}: TeacherDashboardProps) {
  const [tab, setTab] = useState<'assignments' | 'quizzes'>('assignments');

  // New assignment form state
  const [aTitle, setATitle] = useState('');
  const [aDesc, setADesc] = useState('');
  const [aClass, setAClass] = useState<DepartmentClass>('CSE');
  const [aSem, setASem] = useState<Semester>('3rd Sem');
  const [aSubject, setASubject] = useState('');
  const [aMaxMarks, setAMaxMarks] = useState(10);
  const [aDueDate, setADueDate] = useState('2026-09-15');

  // Grading state per submission
  const [gradeMarks, setGradeMarks] = useState<Record<number, string>>({});
  const [gradeFeedback, setGradeFeedback] = useState<Record<number, string>>({});

  // New quiz form state
  const [qTitle, setQTitle] = useState('');
  const [qClass, setQClass] = useState<DepartmentClass>('CSE');
  const [qSem, setQSem] = useState<Semester>('3rd Sem');
  const [qSubject, setQSubject] = useState('');
  const [qDuration, setQDuration] = useState(10);
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctOpt, setCorrectOpt] = useState<QuestionOption>('A');

  function handleCreateAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!aTitle.trim() || !aSubject.trim()) return;

    const nextId = db.assignments.reduce((m, a) => Math.max(m, a.id), 0) + 1;
    const newAssignment = {
      id: nextId,
      title: aTitle.trim(),
      description: aDesc.trim() || null,
      class_name: aClass,
      semester: aSem,
      subject: aSubject.trim(),
      max_marks: aMaxMarks,
      due_date: `${aDueDate}T17:00:00`,
      file_path: null,
      file_original_name: `${aTitle.trim().replace(/\s+/g, '_')}.pdf`,
      teacher_id: session.id,
      status: 'published' as const,
      created_at: new Date().toISOString(),
    };

    let nextState: AppDatabaseState = {
      ...db,
      assignments: [newAssignment, ...db.assignments],
    };
    nextState = appendActivity(nextState, {
      user_type: 'teacher',
      user_id: session.id,
      action: 'created',
      entity_type: 'assignment',
      entity_id: nextId,
      description: `Created assignment '${newAssignment.title}' for ${aClass} ${aSem}`,
    });
    saveDbState(nextState);
    onUpdateDb(nextState);
    setATitle('');
    setADesc('');
    setASubject('');
  }

  function handleEvaluate(submissionId: number, assignmentTitle: string, maxMarks: number) {
    const marks = Number(gradeMarks[submissionId] ?? 0);
    const feedback = gradeFeedback[submissionId]?.trim() || 'Checked';

    let nextState: AppDatabaseState = {
      ...db,
      assignment_submissions: db.assignment_submissions.map((sub) =>
        sub.id === submissionId
          ? {
              ...sub,
              marks_obtained: marks,
              feedback,
              evaluated_at: new Date().toISOString(),
              evaluated_by: session.id,
              status: 'evaluated',
            }
          : sub
      ),
    };
    nextState = appendActivity(nextState, {
      user_type: 'teacher',
      user_id: session.id,
      action: 'evaluated',
      entity_type: 'assignment_submission',
      entity_id: submissionId,
      description: `Evaluated '${assignmentTitle}' submission: ${marks}/${maxMarks}`,
    });
    saveDbState(nextState);
    onUpdateDb(nextState);
  }

  function handleCreateQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (!qTitle.trim() || !qSubject.trim() || !qText.trim()) return;

    const nextQuizId = db.quizzes.reduce((m, q) => Math.max(m, q.id), 0) + 1;
    const nextQuestionId = db.questions.reduce((m, q) => Math.max(m, q.id), 0) + 1;

    const newQuiz = {
      id: nextQuizId,
      title: qTitle.trim(),
      class_name: qClass,
      semester: qSem,
      subject: qSubject.trim(),
      instructions: 'Attempt all questions within the stipulated time.',
      duration_minutes: qDuration,
      total_marks: 1,
      teacher_id: session.id,
      status: 'published' as const,
      created_at: new Date().toISOString(),
    };

    const newQuestion = {
      id: nextQuestionId,
      quiz_id: nextQuizId,
      question_text: qText.trim(),
      option_a: optA.trim() || 'Option A',
      option_b: optB.trim() || 'Option B',
      option_c: optC.trim() || 'Option C',
      option_d: optD.trim() || 'Option D',
      correct_option: correctOpt,
      marks: 1,
    };

    let nextState: AppDatabaseState = {
      ...db,
      quizzes: [newQuiz, ...db.quizzes],
      questions: [...db.questions, newQuestion],
    };
    nextState = appendActivity(nextState, {
      user_type: 'teacher',
      user_id: session.id,
      action: 'created',
      entity_type: 'quiz',
      entity_id: nextQuizId,
      description: `Created quiz '${newQuiz.title}' for ${qClass} ${qSem}`,
    });
    saveDbState(nextState);
    onUpdateDb(nextState);
    setQTitle('');
    setQSubject('');
    setQText('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('assignments')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
            tab === 'assignments'
              ? 'bg-[#135d76] text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Assignments &amp; Evaluation</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('quizzes')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
            tab === 'quizzes'
              ? 'bg-[#135d76] text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Award className="h-4 w-4" />
          <span>Quizzes &amp; Attempts</span>
        </button>
      </div>

      {tab === 'assignments' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Create Assignment Form */}
          <form
            onSubmit={handleCreateAssignment}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <PlusCircle className="h-4 w-4 text-[#135d76]" />
              <span>Publish New Assignment</span>
            </h3>
            <input
              type="text"
              required
              value={aTitle}
              onChange={(e) => setATitle(e.target.value)}
              placeholder="Assignment Title (e.g. Worksheet 2)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={aClass}
                onChange={(e) => setAClass(e.target.value as DepartmentClass)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#135d76]"
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
              </select>
              <select
                value={aSem}
                onChange={(e) => setASem(e.target.value as Semester)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#135d76]"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={aSubject}
                onChange={(e) => setASubject(e.target.value)}
                placeholder="Subject (e.g. IWT)"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
              />
              <input
                type="number"
                min={1}
                value={aMaxMarks}
                onChange={(e) => setAMaxMarks(Number(e.target.value))}
                placeholder="Max Marks"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
              />
            </div>
            <input
              type="date"
              value={aDueDate}
              onChange={(e) => setADueDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <textarea
              rows={2}
              value={aDesc}
              onChange={(e) => setADesc(e.target.value)}
              placeholder="Instructions..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#135d76] py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457]"
            >
              Publish Assignment
            </button>
          </form>

          {/* Submissions & Grading */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">
              Student Submissions ({db.assignment_submissions.length})
            </h3>
            {db.assignment_submissions.map((sub) => {
              const assignment = db.assignments.find(
                (a) => a.id === sub.assignment_id
              );
              const student = db.students.find((s) => s.id === sub.student_id);

              return (
                <div
                  key={sub.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {student?.name ?? `Student #${sub.student_id}`} (
                        {student?.roll_no})
                      </p>
                      <p className="text-xs text-slate-500">
                        {assignment?.title} · {assignment?.subject} · File:{' '}
                        <span className="font-mono">{sub.file_original_name}</span>
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                        sub.status === 'evaluated'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#fef8e7] text-[#b37d04]'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>

                  {sub.status === 'evaluated' ? (
                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-slate-700">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>
                        Marks: <strong>{sub.marks_obtained}</strong> /{' '}
                        {assignment?.max_marks ?? 10} · Feedback:{' '}
                        <em>&ldquo;{sub.feedback}&rdquo;</em>
                      </span>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <input
                        type="number"
                        placeholder={`Marks / ${assignment?.max_marks ?? 10}`}
                        value={gradeMarks[sub.id] ?? ''}
                        onChange={(e) =>
                          setGradeMarks((p) => ({ ...p, [sub.id]: e.target.value }))
                        }
                        className="w-28 rounded-xl border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#135d76]"
                      />
                      <input
                        type="text"
                        placeholder="Feedback (e.g. Good work)"
                        value={gradeFeedback[sub.id] ?? ''}
                        onChange={(e) =>
                          setGradeFeedback((p) => ({
                            ...p,
                            [sub.id]: e.target.value,
                          }))
                        }
                        className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-[#135d76]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleEvaluate(
                            sub.id,
                            assignment?.title ?? 'Assignment',
                            assignment?.max_marks ?? 10
                          )
                        }
                        className="rounded-xl bg-[#135d76] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0d4457]"
                      >
                        Save Grade
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Create Quiz Form */}
          <form
            onSubmit={handleCreateQuiz}
            className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <PlusCircle className="h-4 w-4 text-[#135d76]" />
              <span>Create Quick MCQ Quiz</span>
            </h3>
            <input
              type="text"
              required
              value={qTitle}
              onChange={(e) => setQTitle(e.target.value)}
              placeholder="Quiz Title (e.g. Quiz 2)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={qClass}
                onChange={(e) => setQClass(e.target.value as DepartmentClass)}
                className="rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
              >
                <option value="CSE">CSE</option>
                <option value="ECE">ECE</option>
              </select>
              <select
                value={qSem}
                onChange={(e) => setQSem(e.target.value as Semester)}
                className="rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={qDuration}
                onChange={(e) => setQDuration(Number(e.target.value))}
                placeholder="Mins"
                className="rounded-xl border border-slate-200 px-2.5 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              required
              value={qSubject}
              onChange={(e) => setQSubject(e.target.value)}
              placeholder="Subject (e.g. Operating System)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <input
              type="text"
              required
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Question 1 Text..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                placeholder="Option A"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
              />
              <input
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                placeholder="Option B"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
              />
              <input
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                placeholder="Option C"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
              />
              <input
                type="text"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                placeholder="Option D"
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>Correct Option:</span>
              <select
                value={correctOpt}
                onChange={(e) => setCorrectOpt(e.target.value as QuestionOption)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold"
              >
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#135d76] py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457]"
            >
              Publish Quiz
            </button>
          </form>

          {/* Quiz Attempts */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">
              Published Quizzes &amp; Student Attempts
            </h3>
            {db.quizzes.map((quiz) => {
              const attempts = db.attempts.filter((a) => a.quiz_id === quiz.id);
              return (
                <div
                  key={quiz.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="rounded-lg bg-[#eaf4f7] px-2.5 py-0.5 text-xs font-bold text-[#135d76]">
                        {quiz.class_name} · {quiz.semester} · {quiz.subject}
                      </span>
                      <h4 className="mt-1.5 text-base font-bold text-slate-900">
                        {quiz.title}
                      </h4>
                    </div>
                    <span className="text-xs text-slate-500">
                      {attempts.length} Attempt(s)
                    </span>
                  </div>
                  {attempts.length > 0 && (
                    <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                      {attempts.map((att) => {
                        const st = db.students.find((s) => s.id === att.student_id);
                        return (
                          <div
                            key={att.id}
                            className="flex items-center justify-between text-xs text-slate-700"
                          >
                            <span>
                              {st?.name ?? `Student #${att.student_id}`} ({st?.roll_no})
                            </span>
                            <span className="font-mono font-bold text-[#135d76]">
                              {att.score} / {att.total_marks}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
