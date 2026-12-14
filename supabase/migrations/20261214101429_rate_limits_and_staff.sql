-- Rate limiting for the public forms, and the list of staff allowed into /admin.

-- ---------- Rate limits ----------
-- One row per visitor and action, counting requests in the current time window.
-- The key is a hash of the visitor's IP address, never the address itself.
create table public.rate_limits (
  key          text        not null,
  action       text        not null check (action in ('booking', 'chat', 'lead', 'login')),
  window_start timestamptz not null default now(),
  count        integer     not null default 1 check (count >= 0),
  primary key (key, action)
);

alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from anon, authenticated;

-- Counts one request and returns true while the visitor is under the limit.
-- Runs as one statement, so two requests at the same moment can't both slip through.
create or replace function public.check_rate_limit(
  p_key text, p_action text, p_max integer, p_window_seconds integer
) returns boolean
language plpgsql
set search_path = ''
as $$
declare
  v_count integer;
begin
  insert into public.rate_limits as r (key, action, window_start, count)
  values (p_key, p_action, now(), 1)
  on conflict (key, action) do update
    set window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds)
                            then now() else r.window_start end,
        count        = case when r.window_start < now() - make_interval(secs => p_window_seconds)
                            then 1 else r.count + 1 end
  returning count into v_count;

  -- Old rows are useless; clear them now and then so the table stays small.
  if random() < 0.01 then
    delete from public.rate_limits where window_start < now() - interval '1 day';
  end if;

  return v_count <= p_max;
end;
$$;

revoke execute on function public.check_rate_limit(text, text, integer, integer) from public, anon, authenticated;

-- ---------- Staff ----------
-- Only people listed here can use /admin, even if someone else creates a Supabase account.
create table public.staff (
  email      text primary key check (email = lower(email) and email like '%@%'),
  name       text check (char_length(name) <= 100),
  created_at timestamptz not null default now()
);

alter table public.staff enable row level security;
revoke all on table public.staff from anon, authenticated;

-- ---------- Server access ----------
grant select, insert, update, delete on table public.rate_limits, public.staff to service_role;
grant execute on function public.check_rate_limit(text, text, integer, integer) to service_role;
