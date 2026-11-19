-- Exemplos inteiramente fictícios; dependem do catálogo e das lojas das migrações 0016–0020.
-- O Tênis Estrela preto e seus preços já foram cadastrados em 0020 e permanecem inalterados.
begin;
insert into public.catalog_types(id,category_id,name) values
 ('moda-camisetas-demo','moda','Camisetas');
insert into public.catalog_products(id,name,category_id,type_id,is_demo,published) values
 ('camiseta-areia-demo','Camiseta Areia','moda','moda-camisetas-demo',true,true);
insert into public.catalog_variants(id,product_id,label,attributes) values
 ('camiseta-areia-padrao-demo','camiseta-areia-demo','Areia','{"cor":"areia"}');
insert into public.catalog_synonyms(id,term,product_id,category_id) values
 ('camiseta-areia-roupa-demo','roupa','camiseta-areia-demo',null);
insert into public.catalog_offers(id,variant_id,store_id,price_cents,previous_price_cents,availability,published,is_demo,updated_at) values
 ('camiseta-areia-moda-leve-demo','camiseta-areia-padrao-demo','moda-leve',5990,7990,'available',true,true,now());
commit;
