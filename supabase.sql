-- Aprovadex: estrutura da comunidade no Supabase.
-- Cole tudo no SQL Editor do Supabase e clique em Run (uma vez só).

create table if not exists public.perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text not null check (char_length(nome) between 2 and 60),
  criado timestamptz not null default now()
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users on delete cascade
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  autor uuid not null default auth.uid() references auth.users on delete cascade,
  texto text not null default '' check (char_length(texto) <= 2000),
  tipo text not null default 'geral' check (tipo in ('duvida','conquista','resumo','geral')),
  materia text not null default '',
  arquivo jsonb,
  criado bigint not null
);

create table if not exists public.respostas (
  id uuid primary key default gen_random_uuid(),
  post uuid not null references public.posts on delete cascade,
  autor uuid not null default auth.uid() references auth.users on delete cascade,
  texto text not null check (char_length(texto) between 1 and 1500),
  criado bigint not null
);

create table if not exists public.reacoes (
  id uuid primary key default gen_random_uuid(),
  post uuid not null references public.posts on delete cascade,
  autor uuid not null default auth.uid() references auth.users on delete cascade,
  criado bigint,
  unique (post, autor)
);

create table if not exists public.denuncias (
  id uuid primary key default gen_random_uuid(),
  post uuid not null references public.posts on delete cascade,
  autor uuid not null default auth.uid() references auth.users on delete cascade,
  motivo text check (char_length(motivo) <= 300),
  criado bigint
);

create table if not exists public.progresso (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  dados jsonb not null default '{}'
);

create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

alter table public.perfis enable row level security;
alter table public.admins enable row level security;
alter table public.posts enable row level security;
alter table public.respostas enable row level security;
alter table public.reacoes enable row level security;
alter table public.denuncias enable row level security;
alter table public.progresso enable row level security;

create policy perfis_ler on public.perfis for select using (true);
create policy perfis_criar on public.perfis for insert to authenticated with check (id = auth.uid());
create policy perfis_editar on public.perfis for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy admins_ler on public.admins for select to authenticated using (user_id = auth.uid());

create policy posts_ler on public.posts for select using (true);
create policy posts_criar on public.posts for insert to authenticated with check (autor = auth.uid());
create policy posts_apagar on public.posts for delete to authenticated using (autor = auth.uid() or public.eh_admin());

create policy respostas_ler on public.respostas for select using (true);
create policy respostas_criar on public.respostas for insert to authenticated with check (autor = auth.uid());
create policy respostas_apagar on public.respostas for delete to authenticated using (autor = auth.uid() or public.eh_admin());

create policy reacoes_ler on public.reacoes for select using (true);
create policy reacoes_criar on public.reacoes for insert to authenticated with check (autor = auth.uid());
create policy reacoes_apagar on public.reacoes for delete to authenticated using (autor = auth.uid() or public.eh_admin());

create policy denuncias_criar on public.denuncias for insert to authenticated with check (autor = auth.uid());
create policy denuncias_ler on public.denuncias for select to authenticated using (public.eh_admin());
create policy denuncias_apagar on public.denuncias for delete to authenticated using (public.eh_admin());

create policy progresso_dono on public.progresso for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select on public.perfis, public.posts, public.respostas, public.reacoes to anon, authenticated;
grant insert, update on public.perfis to authenticated;
grant insert, delete on public.posts, public.respostas, public.reacoes to authenticated;
grant select on public.admins to authenticated;
grant select, insert, delete on public.denuncias to authenticated;
grant select, insert, update on public.progresso to authenticated;

-- Arquivos: PDF e imagens, até 10 MB, leitura pública.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('arquivos', 'arquivos', true, 10485760, array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy arquivos_envio on storage.objects for insert to authenticated
  with check (bucket_id = 'arquivos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy arquivos_apagar on storage.objects for delete to authenticated
  using (bucket_id = 'arquivos' and ((storage.foldername(name))[1] = auth.uid()::text or public.eh_admin()));
create policy arquivos_ler on storage.objects for select using (bucket_id = 'arquivos');

-- Comentários nas questões (cada questão é identificada por "id-do-tópico.número").
create table if not exists public.comentarios (
  id uuid primary key default gen_random_uuid(),
  questao text not null check (char_length(questao) between 3 and 120),
  autor uuid not null default auth.uid() references auth.users on delete cascade,
  texto text not null check (char_length(texto) between 1 and 1500),
  criado bigint not null
);
create index if not exists comentarios_questao on public.comentarios (questao, criado);
alter table public.comentarios enable row level security;
create policy comentarios_ler on public.comentarios for select to authenticated using (true);
create policy comentarios_criar on public.comentarios for insert to authenticated with check (autor = auth.uid());
create policy comentarios_apagar on public.comentarios for delete to authenticated using (autor = auth.uid() or public.eh_admin());
grant select, insert, delete on public.comentarios to authenticated;
