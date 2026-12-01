import { NextResponse } from 'next/server';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_SITE_SETTINGS,
} from '@/lib/data/defaults';
import { SEED_GALLERY, SEED_NEWS, SEED_NOTICES } from '@/lib/data/seed';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();

    const [settingsRes, deptRes, noticesRes, newsRes, galleryRes] =
      await Promise.all([
        supabase.from('site_settings').select('*').order('key'),
        supabase.from('departments').select('*').order('code'),
        supabase
          .from('new')
          .select('*')
          .order('id', { ascending: false }),
        supabase
          .from('news')
          .select('*')
          .order('id', { ascending: false }),
        supabase
          .from('gallery')
          .select('*')
          .order('id', { ascending: false }),
      ]);

    const hasSchemaError =
      settingsRes.error ||
      deptRes.error ||
      noticesRes.error ||
      newsRes.error ||
      galleryRes.error;

    if (hasSchemaError) {
      return NextResponse.json({
        connected: false,
        settings: DEFAULT_SITE_SETTINGS,
        departments: DEFAULT_DEPARTMENTS,
        notices: SEED_NOTICES,
        news: SEED_NEWS,
        gallery: SEED_GALLERY,
      });
    }

    return NextResponse.json({
      connected: true,
      settings:
        settingsRes.data && settingsRes.data.length > 0
          ? settingsRes.data
          : DEFAULT_SITE_SETTINGS,
      departments:
        deptRes.data && deptRes.data.length > 0
          ? deptRes.data
          : DEFAULT_DEPARTMENTS,
      notices:
        noticesRes.data && noticesRes.data.length > 0
          ? noticesRes.data
          : SEED_NOTICES,
      news:
        newsRes.data && newsRes.data.length > 0 ? newsRes.data : SEED_NEWS,
      gallery:
        galleryRes.data && galleryRes.data.length > 0
          ? galleryRes.data
          : SEED_GALLERY,
    });
  } catch {
    return NextResponse.json({
      connected: false,
      settings: DEFAULT_SITE_SETTINGS,
      departments: DEFAULT_DEPARTMENTS,
      notices: SEED_NOTICES,
      news: SEED_NEWS,
      gallery: SEED_GALLERY,
    });
  }
}
