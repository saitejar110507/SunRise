create table if not exists notices (
  title text primary key, notified date not null, exam_date date, closes date not null, doc_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  first_seen timestamptz not null default now(), last_seen timestamptz not null default now()
);
alter table notices enable row level security;
