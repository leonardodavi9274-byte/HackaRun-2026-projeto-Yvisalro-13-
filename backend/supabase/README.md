# Configuração do Supabase

Aplicar as migrações SQL em ordem numérica, no SQL Editor de um projeto de desenvolvimento pertencente à equipe. Cada arquivo é executado em transação; registrar os nomes aplicados e não reescrever migrações já executadas. A criação dos arquivos não significa aplicação no serviço.

O esquema app_private não deve constar nos esquemas expostos pela Data API. As funções hy_* são restritas a service_role; todas as tabelas de negócio têm RLS e não concedem DML aos clientes. A API autoriza cada sujeito mesmo usando chave privilegiada.

Configurar e-mail/senha, confirmação habilitada, mínimo 8 caracteres, validade 3600 segundos e reenvio mínimo 60 segundos. Site URL local: http://127.0.0.1:5173. Template de confirmação:

{{ .SiteURL }}/cadastro/confirmar#token_hash={{ .TokenHash }}&type=email

Configurar SMTP próprio para consumidores externos; não desligar confirmação para contornar falta de SMTP. Criar bucket consumer-avatars privado, com image/webp e limite de 5242880 bytes. Não permitir listagem, leitura pública ou upload direto do cliente.

Preencher backend/.env a partir do exemplo, mantendo segredos fora do Git. Termos e Política precisam de conteúdo e destinos reais. Sem configuração completa o cadastro retorna 503, preservando a saúde da base.

Consulte ../../specs/004-cadastro-preferencias/quickstart.md para pré-requisitos. Nenhuma configuração externa foi feita ao criar este documento.


## Ordem das migrações e manutenção

0001–0006 definem tabelas e restrições; 0007 define sessões; 0008 vincula a identidade Auth;
0009–0010 inicializam perfil/intenção; 0011–0012 suportam retomada; 0013 altera publicidade;
0014 registra e associa avatar com revisão. Aplicar todos antes de liberar a feature.

O script maintenance/cleanup-registration-state.sql é manual: limpa snapshots confirmados,
intenções não vinculadas expiradas e sessões vencidas/revogadas. Não apaga identidades nem
rascunhos pendentes vinculados à conta.

Para objetos órfãos, identificar operações superseded ou não vigentes, conferir que nenhum
consumer_profiles.photo_object_path ou operação ainda retomável referencia o objeto e então
remover pela API Storage administrativa. Nunca apagar linhas de storage.objects diretamente
ou remover foto vigente. Não executar limpeza automática junto ao cadastro/upload.

## Mapa do shopping (feature 005)

Aplicar depois de 0001–0014, em ordem: 0015_mall_map_stores.sql (malls, mall_maps, stores,
RLS e grants só para service_role) e 0016_demo_mall_seed.sql (Shopping Aurora, mapa
provisório de três pisos e 18 lojas fictícias, uma delas sem posição). O 0015 depende de
interest_categories (0002). A WebAPI é a única leitora, por GET /api/v1/mall.

Logos são opcionais: criar bucket público store-logos e preencher stores.logo_url com a URL
pública HTTPS. As lojas de demonstração não usam logo.

Troca do mapa provisório pela planta da coordenação, sem mudar código:

1. Converter a planta para o documento schemaVersion 1 (metros, eixo y para baixo), conforme
   ../../specs/005-mapa-rota-lojas/data-model.md.
2. Inserir a nova linha em mall_maps com source = 'coordination' e active = false.
3. Atualizar stores.unit_id para as unidades da nova planta; lojas sem unidade ficam sem posição.
4. Numa transação: update mall_maps set active = false onde está ativo; depois
   update mall_maps set active = true na nova versão (o índice único parcial exige essa ordem).
5. Ajustar malls.reference_lat, reference_lng, area_radius_m e is_demo conforme a coordenação.

Se o documento ativo for inválido, a API responde 503 MAP_INVALID e o log registra a regra
violada, sem o conteúdo do mapa.

Planta de dois pisos em escala real (Shopping Veredas Douradas, fictício):
0021_veredas_douradas_map.sql aplica os passos 1–3 de uma vez. Cria as categorias inativas
alimentacao, servicos e lazer (só para lojas), o shopping veredas-douradas (is_demo = true,
inativo), a versão planta-2026-11 (Térreo e Praça de Alimentação) e 152 lojas com nomes
inventados (ids com prefixo vd-). O Shopping Aurora continua ativo; o passo 4 está comentado no
fim do arquivo. Aplicar depois de 0001–0020 (0019 e 0020 são do catálogo da feature 010).
Ver research D13 da feature 005.

Lojas e ofertas das telas do protótipo: 0022_prototype_demo_stores.sql acrescenta ao Shopping
Aurora as lojas fictícias Megatech, Sport Vibe e Som&Cia e três ofertas (Grão Fino, Moda Leve,
Pixel House) com vigência relativa ao momento da aplicação. Requer 0016 e 0017.

## Modo demonstração sem Supabase

Sem SUPABASE_URL e SUPABASE_SECRET_KEY, a API serve GET /mall e /promotions a partir de
backend/src/infrastructure/demo: o mapa antigo fictício do Shopping Veredas Douradas, com
dois pisos e as 10 lojas aprovadas, gerado por backend/scripts/generate-demo-veredas.mjs a
partir da planta da migração 0021. O gerador
também grava piso e distância de caminhada em frontend/src/features/demo/data. O frontend
detecta database.configured = false em /health e usa o catálogo fictício e uma conta local
(frontend/src/features/demo). Em produção, defina VITE_DEMO_MODE=false.

## Promoções próximas (feature 008)

Após 0015–0016, preparar 0017_published_promotional_offers.sql e, para demonstração,
0018_demo_promotional_offers.sql. A fonte contém somente ofertas publicadas para leitura;
os dados do segundo arquivo são fictícios. A API é a única leitora. O catálogo definitivo
deverá substituir ou absorver esses dados, sem escrita dupla ou fontes concorrentes.
Antes da integração, conferir conflitos de numeração com migrações de outras branches.
O arquivo 0018 é opcional e insere café fictício na loja de demonstração Grão Fino;
com 0017 apenas, a lista de ofertas pode estar vazia. A aplicação usa somente a API e
não armazena coordenadas ou ponto no servidor. Nenhum SQL foi aplicado remotamente aqui.

Em 2026-11-14, o código e os arquivos SQL foram preparados; nenhum projeto remoto recebeu
essas migrações nesta execução. Os scripts SQL não foram executados contra PostgreSQL/Supabase.

## Desejos e histórico (feature 009)

Antes de criar as migrações de desejos e histórico, conferir a próxima numeração livre no
conjunto integrado de migrações e coordená-la com as outras branches. A 009 previa 0019 e
0020, agora utilizados pelos arquivos locais da 010; as migrações futuras da 009 devem usar
numeração livre após a integração. Preservar 0017 e 0018 da feature 008.
O esquema concreto de desejos depende dos identificadores e do ciclo de vida de produto e
oferta do catálogo; a feature 010 adiciona código e migrações locais, mas o ambiente remoto
e a integração de desejos não foram confirmados.

## Catálogo de demonstração (feature 010)

Os arquivos locais 0019_catalog_foundation.sql e 0020_catalog_demo.sql foram criados após
0018. Conferir a numeração no conjunto integrado, incluindo a 009, antes de aplicar.
O corte aposenta o acesso da API à fonte promocional antiga e exige backup, mapeamento
explícito de cada oferta, janela coordenada e implantação conjunta do adaptador. Consultar
../../docs/migracao-catalogo-promocoes.md. Nenhum SQL foi aplicado remotamente nesta execução.

## Inventário para reconciliação da vitrine (feature 011)

No repositório local, `0021_veredas_douradas_map.sql` e `0022_prototype_demo_stores.sql`
são versionadas; `0021_demo_fashion_offers.sql`, `0022_demo_40_stores.sql` e
`0023_demo_vitrine.sql` são arquivos locais ainda não versionados. Ser versionado não
comprova aplicação em banco; o estado de qualquer Supabase existente não foi consultado.

A migração local de moda depende do catálogo 0019–0020. A expansão local de lojas
depende da planta original de 0016 e de unidades vagas que podem ser ocupadas pela
migração versionada de protótipo. A vitrine local 0023 depende da expansão e adiciona
campos e categorias que podem colidir com as da planta versionada. As duas versões
0021 e as duas versões 0022 não formam uma sequência automática válida. Nenhuma delas
deve ser reordenada ou aplicada supondo que um banco esteja vazio.

Antes de qualquer aplicação em ambiente autorizado, consultar o histórico real do banco,
verificar dados, dependências e conflitos, preservar migrações já aplicadas e preparar
uma sequência com versões únicas. As 10 lojas aprovadas e o mapa antigo de dois pisos são o
novo alvo da feature 011. Não há autorização para aplicar SQL remotamente nesta tarefa.

## Produtos e imagens de moda para demonstração (feature 008)

**Atenção — integração pendente:** a `main` também contém migrações numeradas 0021
e 0022. Os arquivos locais de moda, das 40 lojas e da vitrine ainda não foram
compatibilizados com elas e não devem ser aplicados em sequência. A 0022 da `main`
acrescenta lojas e ocupa unidades que a migração local considera vazias; a 0021 da
`main` também cria categorias que colidem com a numeração e os dados previstos na
vitrine local. É necessário planejar a reconciliação dos dados e dos identificadores
antes de atribuir nova numeração ou executar qualquer migração.

Depois de 0019 e 0020, o arquivo local 0021_demo_fashion_offers.sql acrescenta a
Camiseta Areia à loja fictícia Moda Leve: R$ 59,90, antes R$ 79,90. O Tênis Estrela
preto e os preços de R$ 150,00 na Passo Firme e R$ 165,00 na Corre Tênis já constam
em 0020 e não são alterados. Todos são exemplos fictícios; os valores não são preços
reais e não recebem atualização automática. As imagens ilustrativas locais estão em
frontend/public/demo e são vinculadas somente aos identificadores de demonstração.
Confirme a numeração e o estado das migrações antes de aplicar; a criação do arquivo
não significa aplicação no Supabase.

## Histórico local da expansão anterior (não reconciliada)

A migração local 0022_demo_40_stores.sql acrescenta 22 lojas às 18 da demonstração e
cria uma nova versão provisória do mapa com cinco pisos. Preserva a loja originalmente
sem posição: são 39 lojas no mapa e uma na lista como localização indisponível.
O script só aceita o Shopping Aurora fictício e o mapa provisório original, com as
unidades necessárias livres; aborta a transação se as condições não forem atendidas.
A lista completa está em ../../docs/lojas-shopping-demonstracao.md. A migração foi
preparada localmente e não foi aplicada em serviço externo.

## Histórico local da vitrine anterior (não reconciliada)

A migração local 0023_demo_vitrine.sql complementa as 40 lojas com especialidades e
uma oferta fictícia por loja, preservando os produtos e preços existentes. Alguns nomes
de loja são ajustados à especialidade, sem mudar seus identificadores ou posições.
Setores adicionais são visíveis na vitrine e não aumentam as nove opções de interesses
do cadastro. Imagens locais por grupo são identificadas como ilustrativas e podem ser
reutilizadas. A migração também diferencia explicitamente ofertas comuns de promoções.
Consulte ../../docs/lojas-shopping-demonstracao.md para produtos e valores fictícios.
Fachadas genéricas por categoria também são compartilhadas entre lojas fictícias e
identificadas como ilustrações na interface; não são fotografias de estabelecimentos reais.

A implantação da API que depende dos novos campos exige migração e versão de código
coordenadas. Revise a ordem 0019–0023 e o corte do catálogo antes de qualquer aplicação.
Nenhuma migração foi aplicada a Supabase nesta execução.
