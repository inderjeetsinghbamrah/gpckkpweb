import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import type { DepartmentInfo, SiteSetting } from '@/types/database';

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      settings?: Pick<SiteSetting, 'key' | 'value' | 'label' | 'section'>[];
      department?: DepartmentInfo;
    };

    const supabase = getSupabaseAdmin();

    if (body.settings && body.settings.length > 0) {
      const now = new Date().toISOString();
      const rows = body.settings.map((s) => ({
        key: s.key,
        value: s.value,
        label: s.label,
        section: s.section,
        updated_at: now,
      }));

      const { error } = await supabase
        .from('site_settings')
        .upsert(rows, { onConflict: 'key' });
      if (error) throw error;

      await supabase.from('activity_log').insert({
        user_type: 'admin',
        user_id: session.id,
        action: 'updated',
        entity_type: 'site_settings',
        entity_id: null,
        description: `Updated ${rows.length} website setting(s)`,
      });
    }

    if (body.department) {
      const { code, name, tagline, highlights, subjects, semesters_count } =
        body.department;
      const { error } = await supabase.from('departments').upsert(
        {
          code,
          name,
          tagline,
          highlights,
          subjects,
          semesters_count,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'code' }
      );
      if (error) throw error;

      await supabase.from('activity_log').insert({
        user_type: 'admin',
        user_id: session.id,
        action: 'updated',
        entity_type: 'department',
        entity_id: null,
        description: `Updated ${code} department details`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update settings.' },
      { status: 500 }
    );
  }
}
