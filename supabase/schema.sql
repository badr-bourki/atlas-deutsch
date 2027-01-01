-- Atlas Deutsch — مخطط قاعدة البيانات للنسخة السحابية
-- الصق هاد الملف كامل في Supabase → SQL Editor → Run. آمن تعاود تشغيله.
-- كل طالب كيشوف وكيكتب غير بياناته هو (RLS: auth.uid() = user_id).

create extension if not exists pgcrypto;

-- ملف الطالب
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  target_level text not null default 'B1' check (target_level in ('B1', 'B2')),
  daily_minutes int not null default 30 check (daily_minutes between 5 and 600),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- تحديث آمن إلا كان الجدول موجودًا من نسخة سابقة
alter table public.profiles add column if not exists target_level text not null default 'B1';
alter table public.profiles add column if not exists daily_minutes int not null default 30;
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

-- كل نتيجة تمرين أو محاكاة
create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('B1', 'B2')),
  section text not null,
  exercise_id text not null,
  exercise_title text not null,
  mode text not null check (mode in ('practice', 'mock')),
  correct int not null default 0,
  total int not null default 1,
  points numeric not null default 0,
  max_points numeric not null default 1,
  created_at timestamptz not null default now()
);
create index if not exists attempts_user_idx on public.attempts (user_id, id desc);

-- ملخص تقدم سريع لكل قسم
create table if not exists public.progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('B1', 'B2')),
  section text not null,
  last_points numeric not null default 0,
  last_max_points numeric not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, level, section)
);

-- دفتر الأخطاء
create table if not exists public.mistakes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('B1', 'B2')),
  section text not null,
  exercise_title text not null,
  question text not null,
  your_answer text not null default '',
  correct_answer text not null,
  explain_ar text not null default '',
  mastered boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists mistakes_user_idx on public.mistakes (user_id, id desc);

-- إيميلات Schreiben المصحّحة
create table if not exists public.writings (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null check (level in ('B1', 'B2')),
  task_id text not null,
  task_title text not null,
  text text not null,
  word_count int not null default 0,
  score numeric not null default 0,
  feedback jsonb,
  created_at timestamptz not null default now()
);

-- مراجعة متباعدة لحزم الحفظ
create table if not exists public.review_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  status text not null check (status in ('known', 'again')),
  interval_days int not null default 1,
  due_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

-- مكتبة PDF الخاصة بكل طالب (الملفات نفسها في Storage bucket باسم pdfs)
create table if not exists public.pdf_files (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  level text not null check (level in ('B1', 'B2', 'عام')),
  section text not null,
  storage_path text not null,
  size_bytes bigint not null default 0,
  created_at timestamptz not null default now()
);

-- تفعيل RLS وسياسات صارمة: كل طالب وبياناته فقط
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.progress enable row level security;
alter table public.mistakes enable row level security;
alter table public.writings enable row level security;
alter table public.review_items enable row level security;
alter table public.pdf_files enable row level security;

do $$
declare t text;
begin
  foreach t in array array['attempts','progress','mistakes','writings','review_items','pdf_files']
  loop
    execute format('drop policy if exists %I on public.%I', t || '_own_select', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_insert', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_update', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_delete', t);
    execute format('create policy %I on public.%I for select using (auth.uid() = user_id)', t || '_own_select', t);
    execute format('create policy %I on public.%I for insert with check (auth.uid() = user_id)', t || '_own_insert', t);
    execute format('create policy %I on public.%I for update using (auth.uid() = user_id) with check (auth.uid() = user_id)', t || '_own_update', t);
    execute format('create policy %I on public.%I for delete using (auth.uid() = user_id)', t || '_own_delete', t);
  end loop;
end $$;

drop policy if exists profiles_own_select on public.profiles;
drop policy if exists profiles_own_insert on public.profiles;
drop policy if exists profiles_own_update on public.profiles;
create policy profiles_own_select on public.profiles for select using (auth.uid() = id);
create policy profiles_own_insert on public.profiles for insert with check (auth.uid() = id);
create policy profiles_own_update on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- إنشاء ملف تلقائيًا عند تسجيل طالب جديد
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- تخزين ملفات PDF: bucket خاص، كل طالب في مجلد باسمه (user_id/...)
insert into storage.buckets (id, name, public)
values ('pdfs', 'pdfs', false)
on conflict (id) do nothing;

drop policy if exists pdfs_own_select on storage.objects;
drop policy if exists pdfs_own_insert on storage.objects;
drop policy if exists pdfs_own_delete on storage.objects;
create policy pdfs_own_select on storage.objects for select
  using (bucket_id = 'pdfs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdfs_own_insert on storage.objects for insert
  with check (bucket_id = 'pdfs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdfs_own_delete on storage.objects for delete
  using (bucket_id = 'pdfs' and (storage.foldername(name))[1] = auth.uid()::text);

-- ============================================================
-- «مساحة» Sprechen — جداول اختيارية للتدقيق فقط (idempotent)
-- ============================================================
-- الميزة تعمل كاملة بـ Supabase Realtime فقط (broadcast + presence على قناة
-- مشتقة من رمز دعوة عشوائي من 80 بت) ولا تحتاج أي جدول: الإشارات والمزامنة
-- والمؤقّت والأدوار تمرّ عبر القناة، والصوت WebRTC مباشر بين الجهازين ولا
-- يُسجَّل. هذه الجداول اختيارية تمامًا:
--   * space_rooms: سجل تدقيق اختياري للمساحات المنشأة (التطبيق الحالي لا
--     يكتب فيه؛ إن فُعّل لاحقًا يُحفظ تجزئة الرمز فقط لا الرمز نفسه).
--   * space_reports: إبلاغات الطلاب عن شركائهم. التطبيق يحاول الكتابة هنا
--     best-effort؛ إن لم يوجد الجدول يبقى الإبلاغ محليًا على جهاز الطالب
--     ولا تنكسر الميزة.
-- ملاحظة أمان صادقة: قناة Realtime الحالية عامة (غير private) لأن تفعيل
-- القنوات الخاصة يتطلب سياسات على realtime.messages. الحماية العملية هي
-- سرّية الرمز الطويل + بوابة تسجيل الدخول في الواجهة؛ من يعرف الرمز يستطيع
-- نظريًا الاشتراك في القناة. لا تُحفظ أي بيانات مكالمة هنا.

create table if not exists public.space_rooms (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,
  host_id uuid not null references auth.users (id) on delete cascade,
  level text not null default 'B1' check (level in ('B1', 'B2')),
  teil int not null default 1 check (teil in (1, 2, 3)),
  created_at timestamptz not null default now(),
  expires_at timestamptz
);
create index if not exists space_rooms_host_idx on public.space_rooms (host_id, created_at desc);

create table if not exists public.space_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references auth.users (id) on delete cascade,
  reported_user_id uuid references auth.users (id) on delete set null,
  reason text not null default '',
  details text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists space_reports_reporter_idx on public.space_reports (reporter_id, id desc);
create index if not exists space_reports_reported_idx on public.space_reports (reported_user_id, id desc);

alter table public.space_rooms enable row level security;
alter table public.space_reports enable row level security;

-- المضيف يدير سجلات مساحاته فقط
drop policy if exists space_rooms_own_select on public.space_rooms;
drop policy if exists space_rooms_own_insert on public.space_rooms;
drop policy if exists space_rooms_own_update on public.space_rooms;
drop policy if exists space_rooms_own_delete on public.space_rooms;
create policy space_rooms_own_select on public.space_rooms for select using (auth.uid() = host_id);
create policy space_rooms_own_insert on public.space_rooms for insert with check (auth.uid() = host_id);
create policy space_rooms_own_update on public.space_rooms for update using (auth.uid() = host_id) with check (auth.uid() = host_id);
create policy space_rooms_own_delete on public.space_rooms for delete using (auth.uid() = host_id);

-- الطالب يُبلغ باسمه ويرى إبلاغاته فقط؛ مراجعة الإدارة عبر service role.
-- لا سياسات update/delete للطالب حتى لا يعبث بالإبلاغ بعد إرساله.
drop policy if exists space_reports_own_select on public.space_reports;
drop policy if exists space_reports_own_insert on public.space_reports;
create policy space_reports_own_select on public.space_reports for select using (auth.uid() = reporter_id);
create policy space_reports_own_insert on public.space_reports for insert with check (auth.uid() = reporter_id);
