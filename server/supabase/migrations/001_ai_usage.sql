-- عدّاد الاستخدام: حد لكل جهاز وحد إجمالي في اليوم عشان الحصة المجانية ما تخلصش
create table if not exists public.ai_usage (device text, day date default current_date, n int not null default 0, primary key (device, day));
alter table public.ai_usage enable row level security;  -- مفيش سياسات: السيرفر بس اللي يوصل

create or replace function public.ai_hit(p_device text, p_limit int, p_total int)
returns boolean language plpgsql security definer set search_path = public as $$
declare mine int; allday int;
begin
  perform pg_advisory_xact_lock(hashtext('ai_hit'));
  select coalesce(sum(n),0) into allday from ai_usage where day = current_date;
  select coalesce(max(n),0) into mine from ai_usage where day = current_date and device = p_device;
  if mine >= p_limit or allday >= p_total then return false; end if;
  insert into ai_usage(device, n) values (p_device, 1)
    on conflict (device, day) do update set n = ai_usage.n + 1;
  return true;
end $$;
revoke all on function public.ai_hit(text,int,int) from public, anon, authenticated;
grant execute on function public.ai_hit(text,int,int) to service_role;
