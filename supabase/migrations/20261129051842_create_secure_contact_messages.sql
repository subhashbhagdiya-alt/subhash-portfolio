create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 2 and 80),
  email text not null check (char_length(btrim(email)) between 5 and 254),
  message text not null check (char_length(btrim(message)) between 10 and 3000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon;

drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages"
on public.contact_messages
for insert
to anon
with check (
  char_length(btrim(name)) between 2 and 80
  and char_length(btrim(email)) between 5 and 254
  and position('@' in email) > 1
  and char_length(btrim(message)) between 10 and 3000
);

revoke all on sequence public.contact_messages_id_seq from anon, authenticated;
grant usage on sequence public.contact_messages_id_seq to anon;
