-- Harden public contact submissions at the database boundary.
-- The public role can submit only; it cannot read, update or delete messages.

alter table public.contact_messages
  add constraint contact_messages_email_format_check
  check (email ~ '^[^[:space:]@]+@[^[:space:]@]+\\.[^[:space:]@]+$');

create index if not exists contact_messages_email_created_at_idx
  on public.contact_messages (lower(email), created_at desc);

create or replace function public.enforce_contact_message_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  normalized_email text := lower(btrim(new.email));
  recent_count integer;
begin
  -- Serialize submissions for the same email to avoid concurrent bypasses.
  perform pg_advisory_xact_lock(hashtextextended(normalized_email, 0));

  select count(*)::integer
    into recent_count
    from public.contact_messages
   where lower(email) = normalized_email
     and created_at > now() - interval '1 hour';

  if recent_count >= 3 then
    raise exception 'Contact submission rate limit exceeded'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists contact_messages_rate_limit
  on public.contact_messages;

create trigger contact_messages_rate_limit
before insert on public.contact_messages
for each row
execute function public.enforce_contact_message_rate_limit();

revoke all on function public.enforce_contact_message_rate_limit() from public, anon, authenticated;
