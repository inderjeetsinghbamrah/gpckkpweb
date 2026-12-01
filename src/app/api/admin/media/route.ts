import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/session';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      type?: 'news' | 'gallery';
      filename?: string;
      title?: string;
      category?: string;
    };

    const type = body.type;
    const filename = (body.filename ?? '').trim();
    const title = (body.title ?? '').trim() || null;
    const category = (body.category ?? '').trim() || null;

    if (!type || !filename) {
      return NextResponse.json(
        { error: 'Media type and filename are required.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { data, error } =
      type === 'news'
        ? await supabase
            .from('news')
            .insert({ filename, title, category })
            .select('*')
            .single()
        : await supabase
            .from('gallery')
            .insert({ filename, caption: title, category })
            .select('*')
            .single();

    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'added',
      entity_type: type,
      entity_id: data.id,
      description: `Added ${type} item "${filename}"`,
    });

    return NextResponse.json({ item: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to add media item.' },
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
    const type = searchParams.get('type');
    const id = Number(searchParams.get('id'));

    if ((type !== 'news' && type !== 'gallery') || !id) {
      return NextResponse.json(
        { error: 'Valid type and id are required.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from(type).delete().eq('id', id);
    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'deleted',
      entity_type: type,
      entity_id: id,
      description: `Removed ${type} item #${id}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to remove media item.' },
      { status: 500 }
    );
  }
}
