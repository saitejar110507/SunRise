create table if not exists jobs (
  slug text primary key, title text not null, org text not null, category text not null,
  level text not null check (level in ('Central','State')), state text not null, qualification text not null,
  type text not null, vacancies int not null check (vacancies > 0),
  opens date not null, closes date not null check (closes >= opens), updated date not null default current_date,
  url text not null, apply_url text not null, age text not null, fee text not null, pay text not null,
  selection text not null, exam text not null, syllabus text not null, sample boolean not null default false
);
alter table jobs enable row level security;
