create table musicians (id uuid primary key references auth.users on delete cascade);
create table requests (
  id bigint generated always as identity primary key,
  table_no text not null check (length(table_no) <= 10),
  title text not null check (length(title) between 1 and 100),
  artist text check (length(artist) <= 80),
  name text check (length(name) <= 40),
  note text check (length(note) <= 200),
  status text not null default 'waiting' check (status in ('waiting','playing','done','skipped')),
  created_at timestamptz not null default now()
);
create table songs (title text primary key, sheet text not null);
alter table musicians enable row level security;
alter table requests enable row level security;
alter table songs enable row level security;
create policy self on musicians for select to authenticated using (id = auth.uid());
create policy read_all on requests for select using (true);
create policy add_waiting on requests for insert with check (status = 'waiting');
create policy staff_update on requests for update to authenticated
  using (exists (select 1 from musicians where id = auth.uid()));
create policy staff_songs on songs for all to authenticated
  using (exists (select 1 from musicians where id = auth.uid()))
  with check (exists (select 1 from musicians where id = auth.uid()));
create function limit_requests() returns trigger language plpgsql as $$
begin
  new.created_at := now();
  if (select count(*) from requests where table_no = new.table_no and status = 'waiting'
      and created_at > now() - interval '12 hours') >= 3 then
    raise exception 'โต๊ะนี้มีเพลงรอคิวครบ 3 เพลงแล้ว';
  end if;
  return new;
end $$;
create trigger limit_requests before insert on requests for each row execute function limit_requests();
