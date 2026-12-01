alter table public.todos
  add column priority text not null default 'Medium'
  check (priority in ('Low', 'Medium', 'High'));
