'use client';

import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileUp,
  PlayCircle,
  Timer,
} from 'lucide-react';
import type { AppDatabaseState } from '@/lib/data/repository';
import {
  appendActivity,
  saveDbState,
  submitQuizAttempt,
} from '@/lib/data/repository';
import type {
  AuthSession,
  QuestionOption,
  Quiz,
} from '@/types/database';

interface StudentDashboardProps {
  session: AuthSession;
  db: AppDatabaseState;
  onUpdateDb: (next: AppDatabaseState) => void;
}

export function StudentDashboard({
  session,
  db,
  onUpdateDb,
}: StudentDashboardProps) {
  const [tab, setTab] = useState<'assignments' | 'quizzes'>('assignments');
  const [uploadNameByAssignment, setUploadNameByAssignment] = useState<
    Record<number, string>
  >({});

  // Active quiz state
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, QuestionOption>
  >({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  const myAssignments = db.assignments.filter(
    (a) =>
      a.status !== 'draft' &&
      a.class_name === session.class_name &&
      a.semester === session.semester
  );

  const myQuizzes = db.quizzes.filter(
    (q) =>
      q.status !== 'draft' &&
      q.class_name === session.class_name &&
      q.semester === session.semester
  );

  const mySubmissions = db.assignment_submissions.filter(
    (s) => s.student_id === session.id
  );

  const myAttempts = db.attempts.filter((a) => a.student_id === session.id);

  // Countdown timer for active quiz
  useEffect(() => {
    if (!activeQuiz) return;
    if (secondsLeft <= 0) {
      handleFinishQuiz(true);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuiz, secondsLeft]);

  function handleSubmitAssignment(assignmentId: number, title: string) {
    const fileName =
      uploadNameByAssignment[assignmentId]?.trim() ||
      `${title.replace(/\s+/g, '_')}_${session.roll_no ?? session.id}.pdf`;

    const nextId =
      db.assignment_submissions.reduce((m, s) => Math.max(m, s.id), 0) + 1;

    const newSubmission = {
      id: nextId,
      assignment_id: assignmentId,
      student_id: session.id,
      file_path: `uploads/submissions/${fileName}`,
      file_original_name: fileName,
      submitted_at: new Date().toISOString(),
      marks_obtained: null,
      feedback: null,
      evaluated_at: null,
      evaluated_by: null,
      status: 'submitted' as const,
    };

    let nextState: AppDatabaseState = {
      ...db,
      assignment_submissions: [...db.assignment_submissions, newSubmission],
    };
    nextState = appendActivity(nextState, {
      user_type: 'student',
      user_id: session.id,
      action: 'submitted',
      entity_type: 'assignment',
      entity_id: assignmentId,
      description: `Submitted assignment '${title}' (${fileName})`,
    });
    saveDbState(nextState);
    onUpdateDb(nextState);
  }

  function startQuiz(quiz: Quiz) {
    setActiveQuiz(quiz);
    setSelectedAnswers({});
    setSecondsLeft(quiz.duration_minutes * 60);
  }

  function handleFinishQuiz(autoSubmitted = false) {
    if (!activeQuiz) return;
    const { nextState } = submitQuizAttempt(db, {
      quizId: activeQuiz.id,
      studentId: session.id,
      selectedAnswers,
      autoSubmitted,
    });
    onUpdateDb(nextState);
    setActiveQuiz(null);
    setSelectedAnswers({});
  }

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Interactive Quiz Runner View
  if (activeQuiz) {
    const questions = db.questions.filter((q) => q.quiz_id === activeQuiz.id);
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <span className="text-xs font-bold text-[#135d76] uppercase">
              {activeQuiz.class_name} · {activeQuiz.semester} · {activeQuiz.subject}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {activeQuiz.title}
            </h2>
            {activeQuiz.instructions && (
              <p className="mt-1 text-sm text-slate-600">
                {activeQuiz.instructions}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-[#d99b06]/40 bg-[#fef8e7] px-4 py-2.5 font-mono text-base font-bold text-slate-900">
            <Timer className="h-5 w-5 text-[#d99b06]" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-[#f8fafb] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-semibold text-slate-900 sm:text-base">
                  Q{idx + 1}. {q.question_text}
                </p>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#135d76]">
                  {q.marks} Mark{q.marks > 1 ? 's' : ''}
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {(['A', 'B', 'C', 'D'] as QuestionOption[]).map((opt) => {
                  const text =
                    opt === 'A'
                      ? q.option_a
                      : opt === 'B'
                      ? q.option_b
                      : opt === 'C'
                      ? q.option_c
                      : q.option_d;
                  const checked = selectedAnswers[q.id] === opt;
                  return (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition-all ${
                        checked
                          ? 'border-[#135d76] bg-[#eaf4f7] font-medium text-[#135d76]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        checked={checked}
                        onChange={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt,
                          }))
                        }
                        className="accent-[#135d76]"
                      />
                      <span className="font-mono text-xs font-bold">{opt}.</span>
                      <span>{text}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => setActiveQuiz(null)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => handleFinishQuiz(false)}
            className="rounded-xl bg-[#135d76] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457]"
          >
            Submit Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Enrolled Class
          </p>
          <p className="mt-1 text-xl font-bold text-[#135d76]">
            {session.class_name} · {session.semester}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-500">
            Roll No: {session.roll_no}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Assignments
          </p>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {mySubmissions.length} / {myAssignments.length} Submitted
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Evaluated: {mySubmissions.filter((s) => s.status === 'evaluated').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Quizzes Completed
          </p>
          <p className="mt-1 text-xl font-bold text-slate-900">
            {myAttempts.length} / {myQuizzes.length} Attempted
          </p>
          <p className="mt-1 text-xs text-[#d99b06] font-semibold">
            {myAttempts.length > 0
              ? `Latest Score: ${myAttempts[myAttempts.length - 1].score}/${
                  myAttempts[myAttempts.length - 1].total_marks
                }`
              : 'Ready to attempt'}
          </p>
        </div>
      </div>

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
          <span>My Assignments ({myAssignments.length})</span>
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
          <span>Online Quizzes ({myQuizzes.length})</span>
        </button>
      </div>

      {/* Assignments View */}
      {tab === 'assignments' ? (
        <div className="space-y-4">
          {myAssignments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No assignments published yet for {session.class_name}{' '}
              {session.semester}.
            </div>
          ) : (
            myAssignments.map((assignment) => {
              const sub = mySubmissions.find(
                (s) => s.assignment_id === assignment.id
              );
              const teacher = db.teachers.find(
                (t) => t.id === assignment.teacher_id
              );

              return (
                <div
                  key={assignment.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-[#eaf4f7] px-2.5 py-1 text-xs font-bold text-[#135d76]">
                          {assignment.subject}
                        </span>
                        <span className="text-xs text-slate-500">
                          By {teacher?.name ?? 'Faculty'}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-slate-900">
                        {assignment.title}
                      </h3>
                      {assignment.description && (
                        <p className="mt-1 text-sm text-slate-600">
                          {assignment.description}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        <Clock className="h-3.5 w-3.5 text-[#d99b06]" />
                        Due: {assignment.due_date.slice(0, 10)}
                      </span>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        Max Marks: {assignment.max_marks}
                      </p>
                    </div>
                  </div>

                  {/* Submission Status / Action */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    {sub ? (
                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#f8fafb] p-4">
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              Submitted: {sub.file_original_name}
                            </p>
                            <p className="text-xs text-slate-500">
                              Status:{' '}
                              <span className="font-semibold uppercase text-[#135d76]">
                                {sub.status}
                              </span>
                            </p>
                          </div>
                        </div>

                        {sub.status === 'evaluated' && (
                          <div className="rounded-xl border border-[#d99b06]/30 bg-[#fef8e7] px-4 py-2 text-right">
                            <p className="text-sm font-bold text-slate-900">
                              Score: {sub.marks_obtained} / {assignment.max_marks}
                            </p>
                            {sub.feedback && (
                              <p className="text-xs text-slate-700">
                                Feedback: &ldquo;{sub.feedback}&rdquo;
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <input
                          type="text"
                          value={uploadNameByAssignment[assignment.id] ?? ''}
                          onChange={(e) =>
                            setUploadNameByAssignment((prev) => ({
                              ...prev,
                              [assignment.id]: e.target.value,
                            }))
                          }
                          placeholder="Enter PDF filename (e.g. Worksheet1_Solution.pdf)"
                          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#135d76]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleSubmitAssignment(
                              assignment.id,
                              assignment.title
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#135d76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0d4457]"
                        >
                          <FileUp className="h-4 w-4" />
                          <span>Submit Worksheet</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Quizzes View */
        <div className="grid gap-4 md:grid-cols-2">
          {myQuizzes.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No quizzes published yet for {session.class_name}{' '}
              {session.semester}.
            </div>
          ) : (
            myQuizzes.map((quiz) => {
              const attempt = myAttempts.find((a) => a.quiz_id === quiz.id);
              const qCount = db.questions.filter(
                (q) => q.quiz_id === quiz.id
              ).length;

              return (
                <div
                  key={quiz.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-[#eaf4f7] px-2.5 py-1 text-xs font-bold text-[#135d76]">
                        {quiz.subject}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {quiz.duration_minutes} mins · {qCount} Questions
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      {quiz.title}
                    </h3>
                    {quiz.instructions && (
                      <p className="mt-1 text-sm text-slate-600">
                        {quiz.instructions}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    {attempt ? (
                      <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-emerald-900">
                        <span className="text-sm font-semibold">
                          Completed ({attempt.status})
                        </span>
                        <span className="font-mono text-sm font-bold">
                          Score: {attempt.score} / {attempt.total_marks}
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startQuiz(quiz)}
                        disabled={quiz.status === 'closed' || qCount === 0}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457] disabled:opacity-50"
                      >
                        <PlayCircle className="h-4 w-4 text-[#f0b418]" />
                        <span>
                          {quiz.status === 'closed'
                            ? 'Quiz Closed'
                            : 'Start Timed Quiz'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
