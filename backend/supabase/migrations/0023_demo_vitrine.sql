-- Complemento fictício da vitrine: executar somente após as migrações 0019–0022.
begin;
alter table public.stores add column specialty text;
alter table public.stores add column demo_image_key text;
-- Setores adicionais organizam a vitrine sem aumentar a lista de interesses do cadastro.
alter table public.interest_categories add column include_in_preferences boolean not null default true;
insert into public.interest_categories(id,label,sort_order,active,include_in_preferences) values
 ('acessorios','Acessórios',10,true,false),('saude','Saúde e higiene',11,true,false),
 ('infantil','Brinquedos',12,true,false),('presentes','Presentes e festas',13,true,false),
 ('pets','Pet shop',14,true,false),('alimentacao','Alimentação',15,true,false),
 ('musica','Música',16,true,false);
-- Ofertas comuns não são promoções só por terem preço e disponibilidade.
alter table public.catalog_offers add column is_promotion boolean not null default false;
update public.catalog_offers set is_promotion=true
 where previous_price_cents is not null
    or id in (select id from public.published_promotional_offers);
create temporary table demo_vitrine_seed (
 store_id text primary key, store_name text not null, specialty text not null,
 category_id text not null, image_key text not null, product_name text not null, price_cents integer not null
) on commit drop;
-- Valores, itens e nomes são fictícios; imagens identificam grupos, não produtos exatos.
insert into demo_vitrine_seed values
 ('grao-fino','Grão Fino','Cafeteria','cafe-doces','cafe','Café coado',1200),
 ('moda-leve','Moda Leve','Roupas femininas','moda','moda','Vestido leve',11990),
 ('passo-firme','Passo Firme','Calçados femininos','tenis','calcados','Sandália casual',8990),
 ('casa-ninho','Casa Ninho','Casa e decoração','casa','casa','Vaso decorativo',4590),
 ('pagina-viva','Página Viva','Livraria','livros','livros','Livro de histórias',3990),
 ('doce-aurora','Doce Aurora','Doceria','cafe-doces','cafe','Fatia de bolo',1590),
 ('pixel-house','Pixel House','Eletrônicos','eletronicos','tecnologia','Fone de ouvido',12990),
 ('arena-games','Arena Games','Jogos e videogames','games','tecnologia','Controle de jogo',17990),
 ('brilho-beleza','Brilho Beleza','Cosméticos','beleza','beleza','Hidratante facial',4990),
 ('ponto-esporte','Ponto Esporte','Tênis e artigos esportivos','esporte','calcados','Bola esportiva',6990),
 ('vento-moda','Vento Moda','Roupas masculinas','moda','moda','Camisa casual',8990),
 ('corre-tenis','Corre Tênis','Calçados masculinos','tenis','calcados','Sapato casual',14990),
 ('lumen-tech','Lumen Tech','Informática','eletronicos','tecnologia','Teclado sem fio',14990),
 ('estante-azul','Estante Azul','Papelaria','livros','livros','Caderno de anotações',2990),
 ('lar-sereno','Lar Sereno','Utilidades domésticas','casa','casa','Conjunto de copos',5990),
 ('flor-de-pele','Flor de Pele','Perfumaria','beleza','beleza','Perfume demonstrativo',10990),
 ('trilha-esporte','Trilha Esporte','Moda esportiva','esporte','moda','Camiseta esportiva',6990),
 ('atelie-provisorio','Ateliê Provisório','Produtos personalizados','presentes','presentes','Caneca personalizada',3990),
 ('linha-urbana','Linha Urbana','Moda jovem','moda','moda','Calça casual',10990),
 ('aroma-doce','Aroma Doce','Chocolateria','cafe-doces','cafe','Caixa de chocolates',4590),
 ('conexao-digital','Conexão Digital','Eletrodomésticos','eletronicos','tecnologia','Cafeteira demonstrativa',19990),
 ('jogo-em-foco','Jogo em Foco','Brinquedos','infantil','livros','Brinquedo educativo',5990),
 ('letra-livre','Som e Acordes','Instrumentos musicais','musica','musica','Violão demonstrativo',39990),
 ('bela-essencia','Cuidado Essencial','Farmácia','saude','saude','Sabonete de higiene',1290),
 ('casa-aconchego','Casa Aconchego','Móveis','casa','casa','Mesa lateral',22990),
 ('estilo-jardim','Estilo Jardim','Roupas infantis','moda','moda','Camiseta infantil',3990),
 ('ponto-casual','Ponto Casual','Moda praia','moda','moda','Saída de praia',7990),
 ('passos-da-serra','Passos da Serra','Calçados infantis','tenis','calcados','Tênis infantil',9990),
 ('rota-do-calcado','Rota do Calçado','Bolsas e malas','acessorios','acessorios','Mochila casual',13990),
 ('laco-e-linho','Laço e Linho','Moda íntima','moda','moda','Pijama confortável',8990),
 ('movimento-livre','Festa e Cor','Artigos para festas','presentes','presentes','Kit de balões',2490),
 ('toque-natural','Olhar Claro','Ótica','acessorios','acessorios','Óculos de sol',9990),
 ('cafe-da-praca','Café da Praça','Loja de açaí','alimentacao','alimentacao','Açaí demonstrativo',2190),
 ('luz-e-forma','Luz e Forma','Joalheria','acessorios','acessorios','Colar demonstrativo',19990),
 ('cantinho-das-letras','Presente Vivo','Presentes','presentes','presentes','Caneca para presente',3590),
 ('universo-pixel','Amigo Pet','Pet shop','pets','pets','Brinquedo para cachorro',2990),
 ('onda-conectada','Brilho Miúdo','Bijuterias','acessorios','acessorios','Pulseira demonstrativa',2990),
 ('sabor-da-vila','Sabor da Vila','Restaurante','alimentacao','alimentacao','Refeição demonstrativa',3590),
 ('essencia-clara','Nuvem Gelada','Sorveteria','cafe-doces','cafe','Sorvete demonstrativo',1690),
 ('pista-ativa','Sabor Rápido','Lanchonete','alimentacao','alimentacao','Sanduíche demonstrativo',2590);

do $$
begin
 if (select count(*) from demo_vitrine_seed) <> 40 or
    (select count(distinct specialty) from demo_vitrine_seed) <> 40 or
    (select count(*) from public.stores where mall_id='aurora' and is_demo and active) <> 40 or
    (select count(distinct unit_id) from public.stores where mall_id='aurora' and is_demo and active) <> 39 or
    (select count(*) from public.stores where mall_id='aurora' and is_demo and active and unit_id is null) <> 1 or
    exists (select 1 from demo_vitrine_seed d left join public.stores s on s.id=d.store_id and s.mall_id='aurora' and s.is_demo and s.active where s.id is null) then
  raise exception 'As 40 lojas fictícias esperadas não estão disponíveis; revisão manual necessária';
 end if;
 if exists (
  select 1 from public.stores s where s.mall_id='aurora' and s.is_demo and s.active and s.unit_id is not null
   and not exists (select 1 from public.mall_maps m,
    lateral jsonb_array_elements(m.document->'floors') f,
    lateral jsonb_array_elements(f->'units') u
    where m.mall_id=s.mall_id and m.active and u->>'id'=s.unit_id)
 ) then raise exception 'Unidade de loja ausente do mapa ativo'; end if;
end $$;

update public.stores s set name=d.store_name,category_id=d.category_id,
 specialty=d.specialty,demo_image_key=d.image_key
from demo_vitrine_seed d where s.id=d.store_id and s.is_demo;

insert into public.catalog_types(id,category_id,name)
 select 'demo-tipo-'||store_id,category_id,specialty from demo_vitrine_seed;
insert into public.catalog_products(id,name,category_id,type_id,is_demo,published)
 select 'demo-prod-'||store_id,product_name,category_id,'demo-tipo-'||store_id,true,true from demo_vitrine_seed;
insert into public.catalog_variants(id,product_id,label,attributes)
 select 'demo-var-'||store_id,'demo-prod-'||store_id,'Padrão','{}'::jsonb from demo_vitrine_seed;
insert into public.catalog_synonyms(id,term,product_id,category_id)
 select 'demo-sinonimo-'||store_id,specialty,'demo-prod-'||store_id,null from demo_vitrine_seed;
insert into public.catalog_offers(id,variant_id,store_id,price_cents,availability,updated_at,published,is_demo)
 select 'demo-oferta-'||store_id,'demo-var-'||store_id,store_id,price_cents,'available',now(),true,true from demo_vitrine_seed;
commit;
