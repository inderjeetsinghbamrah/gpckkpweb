import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_SITE_SETTINGS,
} from '@/lib/data/defaults';
import {
  SEED_ADMINS,
  SEED_ASSIGNMENTS,
  SEED_GALLERY,
  SEED_NEWS,
  SEED_NOTICES,
  SEED_QUESTIONS,
  SEED_QUIZZES,
  SEED_STUDENTS,
  SEED_SUPERADMIN,
  SEED_TEACHERS,
} from '@/lib/data/seed';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function POST() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const supabase = getSupabaseAdmin();

    // Upsert core tables
    const ops = [
      supabase.from('admins').upsert(SEED_ADMINS, { onConflict: 'id' }),
      supabase.from('superadmin').upsert(SEED_SUPERADMIN, { onConflict: 'id' }),
      supabase.from('teachers').upsert(SEED_TEACHERS, { onConflict: 'id' }),
      supabase.from('students').upsert(SEED_STUDENTS, { onConflict: 'id' }),
      supabase.from('new').upsert(SEED_NOTICES, { onConflict: 'id' }),
      supabase.from('news').upsert(SEED_NEWS, { onConflict: 'id' }),
      supabase.from('gallery').upsert(SEED_GALLERY, { onConflict: 'id' }),
      supabase
        .from('site_settings')
        .upsert(DEFAULT_SITE_SETTINGS, { onConflict: 'key' }),
      supabase
        .from('departments')
        .upsert(DEFAULT_DEPARTMENTS, { onConflict: 'code' }),
      supabase.from('assignments').upsert(SEED_ASSIGNMENTS, { onConflict: 'id' }),
      supabase.from('quizzes').upsert(SEED_QUIZZES, { onConflict: 'id' }),
      supabase.from('questions').upsert(SEED_QUESTIONS, { onConflict: 'id' }),
    ];

    const results = await Promise.all(ops);
    const failed = results.find((r) => r.error);
    if (failed?.error) {
      throw failed.error;
    }

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'seeded',
      entity_type: 'database',
      entity_id: null,
      description: 'Seeded initial GPC Kotkapura dataset into Supabase',
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Seeding failed. Ensure supabase/apply_all.sql has been executed.',
      },
      { status: 500 }
    );
  }
}
