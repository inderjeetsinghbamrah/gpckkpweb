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
      type?: 'faculty' | 'staff';
      name?: string;
      designation?: string;
      department?: string;
      office_section?: string;
      qualification?: string;
      experience?: string;
      email?: string;
      phone?: string;
    };

    const type = body.type;
    const name = (body.name ?? '').trim();
    const designation = (body.designation ?? '').trim();

    if (!type || !name || !designation) {
      return NextResponse.json(
        { error: 'Type, name, and designation are required.' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    if (type === 'faculty') {
      const department = (body.department ?? 'CSE').trim();
      const { data, error } = await supabase
        .from('faculty_members')
        .insert({
          name,
          designation,
          department,
          qualification: body.qualification?.trim() || null,
          experience: body.experience?.trim() || null,
          email: body.email?.trim() || null,
          phone: body.phone?.trim() || null,
        })
        .select('*')
        .single();
      if (error) throw error;

      await supabase.from('activity_log').insert({
        user_type: 'admin',
        user_id: session.id,
        action: 'added',
        entity_type: 'faculty_members',
        entity_id: data.id,
        description: `Added faculty member ${name} (${department})`,
      });
      return NextResponse.json({ item: data });
    }

    const office_section = (body.office_section ?? 'Principal Office').trim();
    const { data, error } = await supabase
      .from('office_staff')
      .insert({
        name,
        designation,
        office_section,
        email: body.email?.trim() || null,
        phone: body.phone?.trim() || null,
      })
      .select('*')
      .single();
    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'added',
      entity_type: 'office_staff',
      entity_id: data.id,
      description: `Added office staff member ${name} (${office_section})`,
    });
    return NextResponse.json({ item: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save member.' },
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

    if ((type !== 'faculty' && type !== 'staff') || !id) {
      return NextResponse.json(
        { error: 'Valid type and id are required.' },
        { status: 400 }
      );
    }

    const table = type === 'faculty' ? 'faculty_members' : 'office_staff';
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) throw error;

    await supabase.from('activity_log').insert({
      user_type: 'admin',
      user_id: session.id,
      action: 'deleted',
      entity_type: table,
      entity_id: id,
      description: `Removed ${type} member #${id}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to remove member.' },
      { status: 500 }
    );
  }
}
