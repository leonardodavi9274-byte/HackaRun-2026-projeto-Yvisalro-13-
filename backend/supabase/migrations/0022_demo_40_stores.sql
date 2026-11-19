-- Shopping Aurora fictício: amplia o mapa provisório e acrescenta 22 lojas.
-- Aplica-se somente à base de demonstração original; não substitui planta real.
begin;

do $$
declare
 original jsonb;
 template_floor jsonb;
 floor_four jsonb;
 floor_five jsonb;
 floor_edges jsonb;
 extended jsonb;
begin
 if not exists (select 1 from public.malls where id='aurora' and is_demo and active) then
  raise exception 'Shopping Aurora ativo de demonstração não encontrado';
 end if;
 select document into original from public.mall_maps
  where mall_id='aurora' and active and source='provisional' and version_label='provisorio-1';
 if original is null or original->>'schemaVersion' <> '1' or jsonb_array_length(original->'floors') <> 3
    or (select count(*) from jsonb_array_elements(original->'floors') f where f->>'id' in ('p1','p2','p3')) <> 3 then
  raise exception 'Mapa provisório original não encontrado; revisão manual necessária';
 end if;
 if (select count(*) from public.stores where mall_id='aurora') <> 18
    or exists (select 1 from public.stores where mall_id='aurora' and (not is_demo or not active)) then
  raise exception 'Lojas do Shopping Aurora divergentes da demonstração original';
 end if;
 if exists (select 1 from public.stores where mall_id='aurora' and unit_id in
  ('p1-u04','p1-u07','p2-u02','p2-u06','p3-u01','p3-u04','p3-u08')) then
  raise exception 'Uma unidade necessária já está ocupada';
 end if;
 if (select count(*) from jsonb_array_elements(original->'floors') f,
  lateral jsonb_array_elements(f->'units') u where u->>'id' in
  ('p1-u04','p1-u07','p2-u02','p2-u06','p3-u01','p3-u04','p3-u08')) <> 7 then
  raise exception 'Unidades necessárias não constam no mapa provisório';
 end if;
 if (select count(*) from jsonb_array_elements(original->'floors') f,
  lateral jsonb_array_elements(f->'nodes') n where f->>'id'='p3' and n->>'id' in
  ('p3-n-esc','p3-n-elev','p3-n-leste')) <> 3 then
  raise exception 'Conexões do terceiro piso não constam no mapa provisório';
 end if;

 select f into template_floor from jsonb_array_elements(original->'floors') f where f->>'id'='p2';
 if template_floor is null then raise exception 'Piso modelo P2 não encontrado'; end if;
 floor_four := jsonb_set(replace(replace(replace(replace(template_floor::text,
  '"p2"','"p4"'),'p2-','p4-'),'P2','P4'),'Piso 2','Piso 4')::jsonb,'{order}','4'::jsonb);
 floor_five := jsonb_set(replace(replace(replace(replace(template_floor::text,
  '"p2"','"p5"'),'p2-','p5-'),'P2','P5'),'Piso 2','Piso 5')::jsonb,'{order}','5'::jsonb);
 select coalesce(jsonb_agg(e),'[]'::jsonb) into floor_edges
  from jsonb_array_elements(original->'edges') e
  where e->>'from' like 'p2-%' and e->>'to' like 'p2-%';
 if jsonb_array_length(floor_edges)=0 then raise exception 'Caminhos do piso modelo não encontrados'; end if;
 extended := jsonb_set(original,'{floors}',(original->'floors') || jsonb_build_array(floor_four,floor_five));
 extended := jsonb_set(extended,'{edges}',(original->'edges')
  || replace(floor_edges::text,'p2-','p4-')::jsonb
  || replace(floor_edges::text,'p2-','p5-')::jsonb
  || '[{"from":"p3-n-esc","to":"p4-n-esc","kind":"escalator","lengthM":15},
       {"from":"p3-n-elev","to":"p4-n-elev","kind":"elevator","lengthM":20},
       {"from":"p3-n-leste","to":"p4-n-leste","kind":"stairs","lengthM":12},
       {"from":"p4-n-esc","to":"p5-n-esc","kind":"escalator","lengthM":15},
       {"from":"p4-n-elev","to":"p5-n-elev","kind":"elevator","lengthM":20},
       {"from":"p4-n-leste","to":"p5-n-leste","kind":"stairs","lengthM":12}]'::jsonb);

 update public.mall_maps set active=false where mall_id='aurora' and active;
 insert into public.mall_maps(mall_id,version_label,source,document,active)
  values('aurora','provisorio-40-lojas','provisional',extended,true);
end $$;

insert into public.stores(id,mall_id,name,category_id,unit_id,logo_url,is_demo,active) values
 ('linha-urbana','aurora','Linha Urbana','moda','p1-u04',null,true,true),
 ('aroma-doce','aurora','Aroma Doce','cafe-doces','p1-u07',null,true,true),
 ('conexao-digital','aurora','Conexão Digital','eletronicos','p2-u02',null,true,true),
 ('jogo-em-foco','aurora','Jogo em Foco','games','p2-u06',null,true,true),
 ('letra-livre','aurora','Letra Livre','livros','p3-u01',null,true,true),
 ('bela-essencia','aurora','Bela Essência','beleza','p3-u04',null,true,true),
 ('casa-aconchego','aurora','Casa Aconchego','casa','p3-u08',null,true,true),
 ('estilo-jardim','aurora','Estilo Jardim','moda','p4-u01',null,true,true),
 ('ponto-casual','aurora','Ponto Casual','moda','p4-u02',null,true,true),
 ('passos-da-serra','aurora','Passos da Serra','tenis','p4-u03',null,true,true),
 ('rota-do-calcado','aurora','Rota do Calçado','tenis','p4-u04',null,true,true),
 ('laco-e-linho','aurora','Laço e Linho','moda','p4-u05',null,true,true),
 ('movimento-livre','aurora','Movimento Livre','esporte','p4-u06',null,true,true),
 ('toque-natural','aurora','Toque Natural','beleza','p4-u07',null,true,true),
 ('cafe-da-praca','aurora','Café da Praça','cafe-doces','p4-u08',null,true,true),
 ('luz-e-forma','aurora','Luz e Forma','casa','p5-u01',null,true,true),
 ('cantinho-das-letras','aurora','Cantinho das Letras','livros','p5-u02',null,true,true),
 ('universo-pixel','aurora','Universo Pixel','games','p5-u03',null,true,true),
 ('onda-conectada','aurora','Onda Conectada','eletronicos','p5-u04',null,true,true),
 ('sabor-da-vila','aurora','Sabor da Vila','cafe-doces','p5-u05',null,true,true),
 ('essencia-clara','aurora','Essência Clara','beleza','p5-u06',null,true,true),
 ('pista-ativa','aurora','Pista Ativa','esporte','p5-u07',null,true,true);

commit;
