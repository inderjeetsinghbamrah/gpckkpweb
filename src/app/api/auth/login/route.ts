import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
} from '@/lib/auth/session';
import {
  SEED_ADMINS,
  SEED_STUDENTS,
  SEED_SUPERADMIN,
  SEED_TEACHERS,
} from '@/lib/data/seed';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import type { AuthSession, UserRole } from '@/types/database';

function md5(value: string): string {
  return crypto.createHash('md5').update(value).digest('hex');
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      role?: UserRole;
      username?: string;
      password?: string;
    };

    const role = body.role;
    const username = (body.username ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!role || !username || !password) {
      return NextResponse.json(
        { error: 'Role, username, and password are required.' },
        { status: 400 }
      );
    }

    let session: AuthSession | null = null;
    let source: 'supabase' | 'seed' = 'supabase';

    try {
      const supabase = getSupabaseAdmin();

      if (role === 'admin') {
        const { data, error } = await supabase
          .from('admins')
          .select('id, name, username, password')
          .eq('username', username)
          .maybeSingle();

        if (error) throw error;
        if (data && data.password === password) {
          session = {
            role: 'admin',
            id: data.id,
            name: data.name,
            username: data.username,
          };
        }
      } else if (role === 'superadmin') {
        const { data, error } = await supabase
          .from('superadmin')
          .select('id, uname, hpassword')
          .eq('uname', username)
          .maybeSingle();

        if (error) throw error;
        if (
          data &&
          (data.hpassword === md5(password) || data.hpassword === password)
        ) {
          session = {
            role: 'superadmin',
            id: data.id,
            name: 'Superadmin (GPC Kotkapura)',
            username: data.uname,
          };
        }
      } else if (role === 'teacher') {
        const { data, error } = await supabase
          .from('teachers')
          .select('id, name, username, password')
          .ilike('username', username)
          .maybeSingle();

        if (error) throw error;
        if (data && data.password === password) {
          session = {
            role: 'teacher',
            id: data.id,
            name: data.name,
            username: data.username,
          };
        }
      } else if (role === 'student') {
        const { data, error } = await supabase
          .from('students')
          .select('id, name, username, password, class_name, semester, roll_no')
          .or(`username.eq.${username},roll_no.eq.${username}`)
          .maybeSingle();

        if (error) throw error;
        if (data && data.password === password) {
          session = {
            role: 'student',
            id: data.id,
            name: data.name,
            username: data.username,
            class_name: data.class_name,
            semester: data.semester,
            roll_no: data.roll_no,
          };
        }
      }
    } catch {
      // Fallback to seed data if Supabase tables are not yet created
      source = 'seed';
      if (role === 'admin') {
        const found = SEED_ADMINS.find(
          (a) => a.username === username && a.password === password
        );
        if (found) {
          session = {
            role: 'admin',
            id: found.id,
            name: found.name,
            username: found.username,
          };
        }
      } else if (role === 'superadmin') {
        const found = SEED_SUPERADMIN.find((s) => s.uname === username);
        if (found && password.length >= 4) {
          session = {
            role: 'superadmin',
            id: found.id,
            name: 'Superadmin (GPC Kotkapura)',
            username: found.uname,
          };
        }
      } else if (role === 'teacher') {
        const found = SEED_TEACHERS.find(
          (t) =>
            t.username.toLowerCase() === username.toLowerCase() &&
            t.password === password
        );
        if (found) {
          session = {
            role: 'teacher',
            id: found.id,
            name: found.name,
            username: found.username,
          };
        }
      } else if (role === 'student') {
        const found = SEED_STUDENTS.find(
          (s) =>
            (s.username === username || s.roll_no === username) &&
            s.password === password
        );
        if (found) {
          session = {
            role: 'student',
            id: found.id,
            name: found.name,
            username: found.username,
            class_name: found.class_name,
            semester: found.semester,
            roll_no: found.roll_no,
          };
        }
      }
    }

    if (!session) {
      return NextResponse.json(
        { error: `Invalid ${role} credentials.` },
        { status: 401 }
      );
    }

    const token = createSessionToken(session);
    const response = NextResponse.json({ session, source });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Login failed.' },
      { status: 500 }
    );
  }
}
