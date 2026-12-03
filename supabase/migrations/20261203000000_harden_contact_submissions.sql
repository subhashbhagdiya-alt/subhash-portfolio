-- Harden public contact submissions at the database boundary.
-- The public role can submit only; it cannot read, update or delete messages.

alter table public.contact_messages
  add constraint contact_messages_email_format_check
  check (email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$');

create index if not exists contact_messages_email_created_at_idx
  on public.contact_messages (lower(email), created_at desc);

-- Keep the trigger function outside Supabase's exposed API schemas.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.enforce_contact_message_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_email text := pg_catalog.lower(pg_catalog.btrim(new.email));
  recent_count integer;
begin
  -- Serialize submissions for the same email to avoid concurrent bypasses.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(normalized_email, 0)
  );

  select pg_catalog.count(*)::integer
    into recent_count
    from public.contact_messages
   where pg_catalog.lower(email) = normalized_email
     and created_at > pg_catalog.now() - interval '1 hour';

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
execute function private.enforce_contact_message_rate_limit();

revoke all on function private.enforce_contact_message_rate_limit() from public, anon, authenticated;
