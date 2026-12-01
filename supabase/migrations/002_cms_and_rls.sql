-- Migration 002: Website CMS tables (`site_settings`, `departments`),
-- extra metadata columns on `news` & `gallery`, and Row Level Security (RLS).

-- 15. Site Settings (editable values displayed across the public website)
CREATE TABLE IF NOT EXISTS site_settings (
  key VARCHAR(100) PRIMARY KEY,
  value TEXT NOT NULL,
  label VARCHAR(150) NOT NULL,
  section VARCHAR(60) NOT NULL DEFAULT 'general',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Departments (editable CSE & ECE department cards)
CREATE TABLE IF NOT EXISTS departments (
  code department_class PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  tagline TEXT NOT NULL,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  subjects TEXT[] NOT NULL DEFAULT '{}',
  semesters_count INT NOT NULL DEFAULT 6,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Extend `news` and `gallery` with optional display metadata
ALTER TABLE news ADD COLUMN IF NOT EXISTS title VARCHAR(200);
ALTER TABLE news ADD COLUMN IF NOT EXISTS category VARCHAR(80);

ALTER TABLE gallery ADD COLUMN IF NOT EXISTS caption VARCHAR(200);
ALTER TABLE gallery ADD COLUMN IF NOT EXISTS category VARCHAR(80);

-- Enable Row Level Security (RLS) on every table in `public`
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE superadmin ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE new ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

-- Public read-only policies for public website content
-- (All writes and sensitive portal tables are accessed exclusively via server-side API routes using SUPABASE_SECRET_KEY)
DROP POLICY IF EXISTS "Public read notices" ON new;
CREATE POLICY "Public read notices" ON new FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read news" ON news;
CREATE POLICY "Public read news" ON news FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read gallery" ON gallery;
CREATE POLICY "Public read gallery" ON gallery FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read site_settings" ON site_settings;
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read departments" ON departments;
CREATE POLICY "Public read departments" ON departments FOR SELECT TO anon, authenticated USING (true);

-- Seed default site_settings
INSERT INTO site_settings (key, value, label, section) VALUES
  ('hero_motto', 'Enter · Learn · Earn', 'Hero Motto Badge', 'hero'),
  ('hero_title', 'Government Polytechnic College,', 'Hero Title Prefix', 'hero'),
  ('hero_city', 'Kotkapura', 'Hero Highlighted City', 'hero'),
  ('hero_subtitle', 'A premier technical institution fostering hands-on engineering excellence in Computer Science & Engineering and Electronics & Communication Engineering—powered by a unified digital campus and learning portal.', 'Hero Description', 'hero'),
  ('session_banner_title', 'Session 2026–27 Active', 'Session Banner Title', 'hero'),
  ('session_banner_subtitle', 'Common Login for Students, Faculty & Principal Administration', 'Session Banner Subtitle', 'hero'),
  ('stat_1_value', 'CSE & ECE', 'Stat 1 Value', 'stats'),
  ('stat_1_label', 'Diploma Wings', 'Stat 1 Label', 'stats'),
  ('stat_2_value', '6 Semesters', 'Stat 2 Value', 'stats'),
  ('stat_2_label', 'Structured Curriculum', 'Stat 2 Label', 'stats'),
  ('stat_3_value', 'Live LMS', 'Stat 3 Value', 'stats'),
  ('stat_3_label', 'Quizzes & Worksheets', 'Stat 3 Label', 'stats'),
  ('stat_4_value', '500+', 'Stat 4 Value', 'stats'),
  ('stat_4_label', 'Gallery & Press Items', 'Stat 4 Label', 'stats'),
  ('contact_address', 'Kotkapura, District Faridkot, Punjab - 151204', 'College Address', 'contact'),
  ('contact_phone', '+91 (01635) 220-XXX', 'Contact Phone', 'contact'),
  ('contact_email', 'principal@gpckotkapura.ac.in', 'Official Email', 'contact')
ON CONFLICT (key) DO NOTHING;

-- Seed default departments
INSERT INTO departments (code, name, tagline, highlights, subjects, semesters_count) VALUES
  (
    'CSE',
    'Computer Science & Engineering',
    'Software Engineering, Web Technologies, Operating Systems & Modern Computing',
    ARRAY[
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Hands-on IWT, PHP, Operating Systems & Database Labs',
      'Digital Assignments & Online Timed MCQ Assessments'
    ],
    ARRAY['IWT', 'Operating System', 'PHP', 'DBMS', 'Computer Networks', 'Software Engineering'],
    6
  ),
  (
    'ECE',
    'Electronics & Communication Engineering',
    'Embedded Systems, Digital Electronics, Signal Processing & Telecom',
    ARRAY[
      '3-Year AICTE Approved Diploma (1st–6th Semester)',
      'Modern Microprocessor, VLSI & Communication Labs',
      'Industry-aligned Technical Training & Project Work'
    ],
    ARRAY['Digital Electronics', 'Microprocessors', 'Communication Systems', 'Embedded Systems', 'VLSI', 'Control Systems'],
    6
  )
ON CONFLICT (code) DO NOTHING;
