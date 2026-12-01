import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { date?: string; text?: string };
    const text = (body.text ?? '').trim();
    const date = (body.date ?? '').trim();

    if (!text || !date) {
      return NextResponse.json(
        { error: 'Notice date and text are required.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('new')
      .insert({ date, new: text })
      .select('*')
      .single();

    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'published',
      entity_type: 'notice',
      entity_id: data.id,
      description: `Published notice #${data.id}`,
    });

    return NextResponse.json({ notice: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to publish notice.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get('id'));
    if (!id) {
      return NextResponse.json({ error: 'Valid notice id is required.' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('new').delete().eq('id', id);
    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'deleted',
      entity_type: 'notice',
      entity_id: id,
      description: `Deleted notice #${id}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete notice.' },
      { status: 500 }
    );
  }
}
