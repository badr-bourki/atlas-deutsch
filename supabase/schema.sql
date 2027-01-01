-- Atlas Deutsch — مخطط قاعدة البيانات للنسخة السحابية (محصّن أمنيًا)
-- =====================================================================
-- تعليمات اللصق (بدر):
--   1. Supabase → SQL Editor → الصق هاد الملف كاملًا → Run.
--      آمن تعاود تشغيله (idempotent): ما كيحذفش بيانات الطلاب.
--   2. بعد نجاحه، حصة الذكاء الدائمة (ai_usage) كتتفعّل تلقائيًا في
--      الخادم؛ قبل اللصق الخادم كيستعمل حدًا محليًا مؤقتًا بلا كسر.
--   3. تفعيل قناة Sprechen الخاصة — بالترتيب بالضبط:
--      أ) الصق هاد الملف أولًا (فيه سياسات realtime.messages).
--      ب) في Vercel زيد VITE_SPACE_PRIVATE_CHANNEL=true وعاود النشر.
--      ج) جرّب مساحة بين حسابين وتأكد أنها خدامة.
--      د) عاد طفي «Allow public access» في Supabase → Realtime → Settings.
--      إلا طفيتي public access قبل (ب) غادي تنكسر المساحة الحالية، وإلا
--      فعّلتي المتغير قبل (أ) غادي يُرفض اشتراك القناة.
--   4. إعدادات يدوية أخرى في لوحة Supabase (ما كيديرهاش SQL):
--      Authentication → Providers → Email: فعّل Confirm email، وطفي
--      Anonymous sign-ins إلا ما كنتيش محتاجها. وفعّل CAPTCHA
--      (Authentication → Bot and Abuse Protection) ضد إنشاء حسابات آلية.
-- تحذير: هاد الملف كيحذف ويعاود ينشئ غير السياسات المسماة فيه بالضبط.
-- إلا زدتي بنفسك سياسات admin بأسماء أخرى، غادي تبقى كما هي — راجعها
-- بنفسك قبل أي حذف، وما تحذفش سياسات ما عارفش علاش تزادت.
-- =====================================================================
-- كل طالب كيشوف وكيكتب غير بياناته هو (RLS)، السياسات للمسجلين
-- المؤكدين فقط (to authenticated + رفض anonymous)، وgrants أقل قدر.

create extension if not exists pgcrypto;

-- مساعد: هل الطلب من مستخدم مسجل غير مجهول؟
create or replace function public.is_registered_user()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select auth.uid() is not null
     and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false;
$$;
revoke all on function public.is_registered_user() from public, anon;
grant execute on function public.is_registered_user() to authenticated;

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

-- «مساحة» Sprechen: جداول تدقيق اختيارية (الميزة خدامة بـ Realtime فقط)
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

-- حصة الذكاء الدائمة: عدّاد لكل مستخدم/نوع/ساعة، يُكتب عبر RPC ذري فقط
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in
    ('correctWriting', 'evaluateSpeaking', 'askAtlas', 'partnerTurn', 'evaluateConversation')),
  window_start timestamptz not null,
  count int not null default 0 check (count >= 0),
  primary key (user_id, kind, window_start)
);

-- قيود حدود CHECK (تُضاف إن لم توجد؛ حدود سخية حتى لا ترفض بيانات شرعية)
do $$
declare
  c record;
begin
  for c in
    select * from (values
      ('profiles',     'profiles_email_len',      'email is null or char_length(email) <= 320'),
      ('profiles',     'profiles_name_len',       'display_name is null or char_length(display_name) <= 80'),
      ('attempts',     'attempts_section_len',    'char_length(section) between 1 and 40'),
      ('attempts',     'attempts_exercise_len',   'char_length(exercise_id) between 1 and 120 and char_length(exercise_title) <= 300'),
      ('attempts',     'attempts_counts',         'correct between 0 and 1000 and total between 0 and 1000 and correct <= greatest(total, 0)'),
      ('attempts',     'attempts_points',         'points between -1000 and 10000 and max_points between 0 and 10000'),
      ('progress',     'progress_section_len',    'char_length(section) between 1 and 40'),
      ('progress',     'progress_points',         'last_points between -1000 and 10000 and last_max_points between 0 and 10000'),
      ('mistakes',     'mistakes_lens',           'char_length(section) <= 40 and char_length(exercise_title) <= 300 and char_length(question) <= 4000 and char_length(your_answer) <= 4000 and char_length(correct_answer) <= 4000 and char_length(explain_ar) <= 4000'),
      ('writings',     'writings_lens',           'char_length(task_id) <= 120 and char_length(task_title) <= 300 and char_length(text) <= 20000'),
      ('writings',     'writings_numbers',        'word_count between 0 and 10000 and score between 0 and 100'),
      ('review_items', 'review_item_len',         'char_length(item_id) between 1 and 160 and interval_days between 0 and 3650'),
      ('pdf_files',    'pdf_files_lens',          'char_length(title) between 1 and 300 and char_length(section) <= 40 and char_length(storage_path) <= 400'),
      ('pdf_files',    'pdf_files_size',          'size_bytes between 0 and 20971520'),
      ('space_rooms',  'space_rooms_hash_fmt',    'code_hash ~ ''^[0-9a-f]{32,128}$'''),
      ('space_reports','space_reports_lens',      'char_length(reason) <= 200 and char_length(details) <= 2000')
    ) as v(tbl, con, expr)
  loop
    if not exists (
      select 1 from pg_constraint
      where conname = c.con and conrelid = ('public.' || c.tbl)::regclass
    ) then
      execute format('alter table public.%I add constraint %I check (%s)', c.tbl, c.con, c.expr);
    end if;
  end loop;
end $$;

-- تفعيل RLS على كل الجداول (ai_usage بلا سياسات: لا وصول مباشر إطلاقًا)
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.progress enable row level security;
alter table public.mistakes enable row level security;
alter table public.writings enable row level security;
alter table public.review_items enable row level security;
alter table public.pdf_files enable row level security;
alter table public.space_rooms enable row level security;
alter table public.space_reports enable row level security;
alter table public.ai_usage enable row level security;

-- سياسات: مسجلون غير مجهولين فقط، وكل طالب وبياناته فقط
do $$
declare t text;
begin
  foreach t in array array['attempts','progress','mistakes','writings','review_items','pdf_files']
  loop
    execute format('drop policy if exists %I on public.%I', t || '_own_select', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_insert', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_update', t);
    execute format('drop policy if exists %I on public.%I', t || '_own_delete', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.is_registered_user() and auth.uid() = user_id)', t || '_own_select', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.is_registered_user() and auth.uid() = user_id)', t || '_own_insert', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.is_registered_user() and auth.uid() = user_id) with check (public.is_registered_user() and auth.uid() = user_id)', t || '_own_update', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.is_registered_user() and auth.uid() = user_id)', t || '_own_delete', t);
  end loop;
end $$;

drop policy if exists profiles_own_select on public.profiles;
drop policy if exists profiles_own_insert on public.profiles;
drop policy if exists profiles_own_update on public.profiles;
create policy profiles_own_select on public.profiles for select to authenticated
  using (public.is_registered_user() and auth.uid() = id);
create policy profiles_own_insert on public.profiles for insert to authenticated
  with check (public.is_registered_user() and auth.uid() = id);
create policy profiles_own_update on public.profiles for update to authenticated
  using (public.is_registered_user() and auth.uid() = id)
  with check (public.is_registered_user() and auth.uid() = id);

drop policy if exists space_rooms_own_select on public.space_rooms;
drop policy if exists space_rooms_own_insert on public.space_rooms;
drop policy if exists space_rooms_own_update on public.space_rooms;
drop policy if exists space_rooms_own_delete on public.space_rooms;
create policy space_rooms_own_select on public.space_rooms for select to authenticated
  using (public.is_registered_user() and auth.uid() = host_id);
create policy space_rooms_own_insert on public.space_rooms for insert to authenticated
  with check (public.is_registered_user() and auth.uid() = host_id);
create policy space_rooms_own_update on public.space_rooms for update to authenticated
  using (public.is_registered_user() and auth.uid() = host_id)
  with check (public.is_registered_user() and auth.uid() = host_id);
create policy space_rooms_own_delete on public.space_rooms for delete to authenticated
  using (public.is_registered_user() and auth.uid() = host_id);

-- الطالب يُبلغ باسمه ويرى إبلاغاته فقط؛ مراجعة الإدارة عبر service role.
-- لا سياسات update/delete للطالب حتى لا يعبث بالإبلاغ بعد إرساله.
drop policy if exists space_reports_own_select on public.space_reports;
drop policy if exists space_reports_own_insert on public.space_reports;
create policy space_reports_own_select on public.space_reports for select to authenticated
  using (public.is_registered_user() and auth.uid() = reporter_id);
create policy space_reports_own_insert on public.space_reports for insert to authenticated
  with check (public.is_registered_user() and auth.uid() = reporter_id);

-- grants أقل قدر: نسحب كل شيء من anon/public، ونعطي authenticated فقط
-- العمليات التي يستعملها التطبيق فعلًا (RLS يبقى فوقها دائمًا)
revoke all on public.profiles, public.attempts, public.progress, public.mistakes,
  public.writings, public.review_items, public.pdf_files,
  public.space_rooms, public.space_reports, public.ai_usage
  from public, anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert on public.attempts to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select, insert, update, delete on public.mistakes to authenticated;
grant select, insert on public.writings to authenticated;
grant select, insert, update on public.review_items to authenticated;
grant select, insert, delete on public.pdf_files to authenticated;
grant select, insert, update, delete on public.space_rooms to authenticated;
grant select, insert on public.space_reports to authenticated;
-- ai_usage: لا grants لأي دور عميل؛ الكتابة عبر consume_ai_quota فقط

-- إنشاء ملف تلقائيًا عند تسجيل طالب جديد
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email,
          left(coalesce(new.raw_user_meta_data ->> 'full_name',
                        new.raw_user_meta_data ->> 'name'), 80))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RPC حصة الذكاء الذري: يزيد عدّاد الساعة الحالية إن لم يتجاوز الحد.
-- الخادم (api/ai.ts) يستدعيه بتوكن الطالب؛ الاستدعاء المباشر من العميل
-- لا يمنح أي وصول إضافي لأن العدّاد لا ينقص أبدًا والخادم هو البوابة.
create or replace function public.consume_ai_quota(p_kind text, p_limit int)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_count int;
begin
  if v_uid is null
     or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    return false;
  end if;
  if p_kind not in ('correctWriting', 'evaluateSpeaking', 'askAtlas',
                    'partnerTurn', 'evaluateConversation')
     or p_limit is null or p_limit < 1 or p_limit > 200 then
    return false;
  end if;
  delete from public.ai_usage
   where user_id = v_uid and window_start < now() - interval '2 days';
  insert into public.ai_usage (user_id, kind, window_start, count)
  values (v_uid, p_kind, date_trunc('hour', now()), 1)
  on conflict (user_id, kind, window_start)
  do update set count = public.ai_usage.count + 1
    where public.ai_usage.count < p_limit
  returning count into v_count;
  return v_count is not null;
end;
$$;
revoke all on function public.consume_ai_quota(text, int) from public, anon;
grant execute on function public.consume_ai_quota(text, int) to authenticated;

-- تخزين ملفات PDF: bucket خاص، 20MiB كحد أقصى، PDF فقط،
-- وكل طالب في مجلد باسمه (user_id/...)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pdfs', 'pdfs', false, 20971520, array['application/pdf'])
on conflict (id) do update
  set public = false,
      file_size_limit = 20971520,
      allowed_mime_types = array['application/pdf'];

drop policy if exists pdfs_own_select on storage.objects;
drop policy if exists pdfs_own_insert on storage.objects;
drop policy if exists pdfs_own_delete on storage.objects;
create policy pdfs_own_select on storage.objects for select to authenticated
  using (bucket_id = 'pdfs' and public.is_registered_user()
         and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdfs_own_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'pdfs' and public.is_registered_user()
              and (storage.foldername(name))[1] = auth.uid()::text);
create policy pdfs_own_delete on storage.objects for delete to authenticated
  using (bucket_id = 'pdfs' and public.is_registered_user()
         and (storage.foldername(name))[1] = auth.uid()::text);

-- قنوات Realtime الخاصة لمساحة Sprechen: مسجلون غير مجهولين فقط،
-- ومواضيع atlas-space:* فقط، broadcast + presence فقط.
-- (سرّية رمز الدعوة تبقى خط الدفاع الثاني: من يعرف الرمز يدخل.)
do $$
begin
  if to_regclass('realtime.messages') is not null then
    execute 'drop policy if exists atlas_space_realtime_select on realtime.messages';
    execute 'drop policy if exists atlas_space_realtime_insert on realtime.messages';
    execute $pol$
      create policy atlas_space_realtime_select on realtime.messages
      for select to authenticated
      using (public.is_registered_user()
             and realtime.topic() like 'atlas-space:%'
             and extension in ('broadcast', 'presence'))
    $pol$;
    execute $pol$
      create policy atlas_space_realtime_insert on realtime.messages
      for insert to authenticated
      with check (public.is_registered_user()
                  and realtime.topic() like 'atlas-space:%'
                  and extension in ('broadcast', 'presence'))
    $pol$;
  else
    raise notice 'realtime.messages غير موجود: تخطّينا سياسات القناة الخاصة';
  end if;
end $$;

-- إخراج جداولنا من publication الـ Realtime إن وُجدت فيه (لا نحتاج
-- postgres_changes؛ المساحة تستعمل broadcast/presence فقط)
do $$
declare t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['profiles','attempts','progress','mistakes','writings',
                             'review_items','pdf_files','space_rooms','space_reports','ai_usage']
    loop
      if exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
        execute format('alter publication supabase_realtime drop table public.%I', t);
      end if;
    end loop;
  end if;
end $$;

-- اقتراحات المستخدمين (تعديلات/تحسينات): إدخال فقط للزائر والمسجل،
-- لا قراءة عامة أبدًا (تُقرأ من لوحة Supabase فقط)، مع قيود طول ونوع.
create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('improvement', 'problem', 'content', 'other')),
  message text not null check (char_length(btrim(message)) between 3 and 1000),
  name text check (name is null or char_length(name) <= 60),
  user_id uuid references auth.users (id) on delete set null,
  lang text check (lang is null or lang in ('ar', 'de')),
  page text check (page is null or char_length(page) <= 200),
  created_at timestamptz not null default now()
);
alter table public.suggestions enable row level security;
revoke all on table public.suggestions from public, anon, authenticated;
grant insert on table public.suggestions to anon, authenticated;
drop policy if exists suggestions_insert on public.suggestions;
create policy suggestions_insert on public.suggestions
  for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
