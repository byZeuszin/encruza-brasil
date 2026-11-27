create table public.catalog_products (
  id integer primary key,
  name text not null,
  type text not null check (type in ('Camisetas', 'Calças')),
  image text not null,
  description text not null,
  price integer not null check (price > 0),
  original_price integer check (original_price > price),
  active boolean not null default true
);
alter table public.catalog_products enable row level security;
revoke all on public.catalog_products from anon, authenticated;
grant select on public.catalog_products to anon, authenticated;
create policy "Read active catalog products" on public.catalog_products
  for select to anon, authenticated using (active);
insert into public.catalog_products (id, name, type, image, description, price, original_price) values
  (1, 'Calça Marinheiro Branco', 'Calças', 'Encruza - Calca Marinheiro Branco - Feed.png', 'Calça branca com faixas laterais em azul e dourado. Ondas, cordas e âncoras estampam as duas pernas.', 15191, 15990),
  (2, 'Pombagira Cacurucaia Roxa', 'Camisetas', 'Encruza - Cacurucaia Roxa - Feed.png', 'Camiseta com gola roxa, mangas florais e uma cena sob a lua cheia na estampa frontal.', 10441, 10990),
  (3, 'Pombagira Cigana', 'Camisetas', 'Encruza - Pombagira Cigana - Feed.png', 'Camiseta com rosas nas mangas e estampa nas costas em tons de vinho, preto e dourado.', 10441, 10990),
  (4, 'Marinheiro Branco', 'Camisetas', 'Encruza - Marinheiro Branco - Campanha v2.png', 'Camiseta com gola azul e estampa frontal de marinheiro, ondas e farol.', 10990, null),
  (5, 'Oxalá', 'Camisetas', 'Encruza - Oxala - Estudio - Campanha v2.png', 'Camiseta de base branca com traços dourados e uma pomba na estampa frontal.', 10990, null),
  (6, 'Zé Pilintra', 'Camisetas', 'Encruza - Ze Pilintra - Costas - Campanha v2.png', 'Camiseta preta com detalhes vermelhos e estampa nas costas.', 10990, null);
