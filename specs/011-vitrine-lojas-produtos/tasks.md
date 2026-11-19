---
description: "Vitrine fictícia de 10 lojas e produtos"
---

# Tasks: Vitrine de lojas e produtos

**Input**: [spec](spec.md), [plan](plan.md), [modelo](data-model.md) e [contrato](contracts/ui-api.md).
**Política**: sem tarefas de testes; critérios independentes descrevem resultados esperados.
**Estado**: T001–T012 são registros preservados do recorte anterior. As marcações não comprovam a entrega do novo escopo. T013–T029 são pendentes para as 10 lojas aprovadas em `spec.md`; o plano e o modelo anteriores precisam ser alinhados antes da implementação.

**Revisão de 2026-11-16**: após T013–T029, o usuário substituiu a decisão de cinco pisos pelo retorno ao mapa antigo de dois pisos. A tarefa T030 registra a adaptação; referências anteriores a cinco pisos são histórico da decisão anterior.

## Phase 1: Setup

- [X] T001 Verificar pré-requisitos e preservar migrações e alterações existentes em `backend/supabase/migrations/`.

## Phase 2: Foundational

- [X] T002 Criar `backend/supabase/migrations/0023_demo_vitrine.sql` para especialidades e ofertas fictícias do recorte anterior, com preço fixo em centavos, disponibilidade conhecida e preservação dos preços e IDs anteriores.
- [X] T003 Propagar especialidade opcional e chave de imagem de loja em `backend/src/application/ports/mall-repository.ts`, `backend/src/infrastructure/supabase/mall.repository.ts`, `backend/src/domain/catalog/catalog.ts` e `backend/src/infrastructure/supabase/catalog.repository.ts`.

## Phase 3: User Story 1 — Lojas e produtos (P1)

**Goal**: Registrar o trabalho anterior de identificação de lojas e acesso a produtos, incluindo loja sem posição.
**Independent Test**: Abrir a lista, selecionar uma loja e consultar suas ofertas.

- [X] T004 [US1] Adicionar filtro `storeId` combinado e lista vazia para ID desconhecido em `backend/src/application/services/catalog-search.service.ts`.
- [X] T005 [US1] Encaminhar detalhes e lista, inclusive loja sem posição, para a busca filtrada em `frontend/src/features/mall-map/views/StoreDetailsSheet.jsx` e `frontend/src/features/mall-map/views/StoreListView.jsx`.

## Phase 4: User Story 2 — Busca e categorias (P1)

**Goal**: Selecionar categoria e consultar resultados com loja, preço e demonstração.
**Independent Test**: Abrir uma categoria no Início, pesquisar e identificar a loja.

- [X] T006 [US2] Ler parâmetros de categoria e loja, preservá-los nos filtros e na navegação, em `frontend/src/features/catalog/viewmodels/useCatalogSearchViewModel.js`, `frontend/src/features/catalog/models/search-filters.js` e `frontend/src/features/catalog/views/CatalogSearchView.jsx`.
- [X] T007 [US2] Tornar categorias dos inícios público e autenticado acessíveis e associadas à busca em `frontend/src/features/home/views/ProjectHomeView.jsx` e `frontend/src/features/home/views/HomeView.jsx`.

## Phase 5: User Story 3 — Imagens e promoções (P2)

**Goal**: Exibir imagens de categoria claramente ilustrativas sem afetar as regras de rota.
**Independent Test**: Abrir uma oferta e uma loja, reconhecendo imagem ilustrativa e dados fictícios.

- [X] T008 [US3] Gerar e armazenar imagens ilustrativas reutilizáveis em `frontend/public/demo/`.
- [X] T009 [US3] Exibir imagens genéricas por chave controlada, rótulo e fallback em `frontend/src/shared/components/DemoImage.jsx`, `frontend/src/features/catalog/views/OfferCard.jsx`, `frontend/src/features/mall-map/views/StoreDetailsSheet.jsx` e `frontend/src/features/nearby-promotions/views/NearbyPromotionDialog.jsx`.

## Phase 6: Polish

- [X] T010 Documentar os tipos, produtos, preços e dependências do recorte anterior em `docs/lojas-shopping-demonstracao.md` e `backend/supabase/README.md`.
- [X] T011 Compilar workspaces e registrar limites e ausência de testes em `specs/011-vitrine-lojas-produtos/quickstart.md`.

## Dependencies & Execution Order — registro do recorte anterior

T001 → T002–T003 → US1 → US2 → US3 → documentação e compilação. O filtro da US1 é necessário aos links. Imagens podem ser preparadas enquanto os demais arquivos são analisados; edições no mesmo arquivo seguem sequenciais.

## Parallel Example: User Story 1 — registro do recorte anterior

Após a fundação, o serviço de filtro T004 e a apresentação T005 podem ser preparados em arquivos distintos; a integração depende do mesmo parâmetro `storeId`.

## Implementation Strategy — registro do recorte anterior

O recorte anterior previa catálogo e acesso por loja, depois categorias e imagens, com falha explícita sem Supabase. Essa estratégia histórica foi substituída pela estratégia do novo recorte abaixo, que contempla a demonstração local. A proibição de aplicar migrações remotamente permanece.

## Phase 7: Fachadas das lojas existentes

- [X] T012 [US3] Criar fachadas ilustrativas reutilizáveis por categoria em `frontend/public/demo/` e apresentá-las na lista, detalhes e promoções em `frontend/src/features/mall-map/views/` e `frontend/src/features/nearby-promotions/views/NearbyPromotionDialog.jsx`, indicando quando são compartilhadas.

## Phase 8: Setup — Alinhamento do novo recorte

- [X] T013 Atualizar `specs/011-vitrine-lojas-produtos/plan.md`, `specs/011-vitrine-lojas-produtos/data-model.md`, `specs/011-vitrine-lojas-produtos/research.md` e `specs/011-vitrine-lojas-produtos/contracts/ui-api.md` para as 10 lojas aprovadas em `specs/011-vitrine-lojas-produtos/spec.md`, a fonte da demonstração e os fluxos de erro; preservar o requisito de cinco pisos e registrar a divergência com o mapa existente de dois pisos para resolução sem alterar a especificação por conta própria.
- [ ] T014 Inventariar em `backend/supabase/README.md` as dependências e colisões entre `backend/supabase/migrations/0021_demo_fashion_offers.sql`, `backend/supabase/migrations/0021_veredas_douradas_map.sql`, `backend/supabase/migrations/0022_demo_40_stores.sql`, `backend/supabase/migrations/0022_prototype_demo_stores.sql` e `backend/supabase/migrations/0023_demo_vitrine.sql`; distinguir migrações já aplicadas de arquivos locais e registrar a sequência segura antes de alterar SQL. **Parcial**: inventário local registrado; histórico de aplicação e sequência definitiva ainda não confirmados.

## Phase 9: Foundational — Fontes e migrações

- [ ] T015 Reconciliar as migrações de demonstração em `backend/supabase/migrations/` após T014, definindo numeração sem colisão e uma sequência que disponibilize as 10 lojas aprovadas; preservar migrações já aplicadas e dados não fictícios, não executar SQL em serviço externo e registrar em `backend/supabase/README.md` qualquer decisão que dependa do estado desconhecido do banco.
- [X] T016 Ajustar a fonte de lojas e mapa em `backend/src/infrastructure/demo/veredas-seed.ts`, `backend/src/infrastructure/demo/demo-mall.repository.ts` e `backend/scripts/generate-demo-veredas.mjs` para expor somente as 10 lojas aprovadas, com IDs estáveis, posições conhecidas preservadas e identificação fictícia; alinhar o mapa aos cinco pisos exigidos pela especificação antes da entrega.
- [X] T017 Ajustar `frontend/src/features/demo/data/catalog.js` e `frontend/src/features/demo/data/store-placement.js` para consumir as mesmas 10 lojas e IDs da API de demonstração; cada loja deve ter produto compatível, oferta fictícia com preço fixo em centavos e disponibilidade conhecida, sem referências órfãs.

## Phase 10: User Story 1 — Descobrir lojas e produtos (P1)

**Goal**: Apresentar as 10 lojas aprovadas na lista e no mapa, com acesso aos respectivos produtos.
**Critério independente**: A lista contém somente as 10 lojas; cada loja abre suas próprias ofertas e a posição conhecida aparece no mapa.

- [X] T018 [US1] Integrar as 10 lojas aos detalhes e à lista em `frontend/src/features/mall-map/views/StoreDetailsSheet.jsx`, `frontend/src/features/mall-map/views/StoreListView.jsx` e `frontend/src/features/mall-map/views/MallMapView.jsx`, preservando navegação por teclado, nome, categoria, piso conhecido e tratamento de posição indisponível.
- [X] T019 [US1] Alinhar `backend/src/application/services/catalog-search.service.ts` e `frontend/src/features/demo/views/SearchView.jsx` para que `storeId` mostre apenas ofertas da loja selecionada, combinado com os demais filtros e com lista vazia para identificador desconhecido.
- [X] T020 [US1] Implementar em `frontend/src/features/mall-map/views/MallMapView.jsx` e `frontend/src/features/mall-map/views/StoreListView.jsx` os estados de carregamento, sem conexão e fonte indisponível, com nova tentativa e sem inventar dados.

## Phase 11: User Story 2 — Encontrar e comparar produtos (P1)

**Goal**: Pesquisar produtos das lojas aprovadas e manter comparação restrita à mesma variante cadastrada.
**Critério independente**: Categoria e filtros retornam ofertas correspondentes; produtos sem equivalência explícita não são agrupados como o mesmo item.

- [X] T021 [P] [US2] Preservar em `backend/src/domain/catalog/catalog.ts` e `backend/src/application/services/catalog-search.service.ts` a comparação somente entre ofertas da mesma variante explicitamente cadastrada, sem inferência por nome ou imagem.
- [X] T022 [P] [US2] Ajustar os acessos de categoria e busca em `frontend/src/features/demo/views/DemoHomeView.jsx`, `frontend/src/features/home/views/HomeView.jsx` e `frontend/src/features/home/views/ProjectHomeView.jsx` para as categorias disponíveis e as lojas aprovadas, sem preencher categorias vazias com dados inventados.
- [X] T023 [US2] Ajustar `frontend/src/features/demo/views/SearchView.jsx` e `frontend/src/features/catalog/views/CatalogSearchView.jsx` para mostrar produto, loja, preço conhecido, disponibilidade e indicação fictícia; comunicar carregamento, falha, ausência de conexão e resultado vazio com nova tentativa ou ajuste de filtros.

## Phase 12: User Story 3 — Imagens e promoções (P2)

**Goal**: Exibir ilustrações identificadas e preservar o bloqueio de promoções durante rotas.
**Critério independente**: As lojas e ofertas apresentam ilustrações ou alternativa textual; nenhuma promoção abre com rota ativa ou estado desconhecido.

- [X] T024 [P] [US3] Ajustar `frontend/src/shared/components/DemoImage.jsx`, `frontend/src/features/catalog/views/OfferCard.jsx` e `frontend/src/features/mall-map/views/StoreDetailsSheet.jsx` para exibir imagens compatíveis e rotuladas, com alternativas textuais e fallback quando ausentes.
- [X] T025 [P] [US3] Alinhar as ofertas de `backend/src/infrastructure/demo/demo-promotion.repository.ts` às 10 lojas aprovadas, com valores conhecidos coerentes e sem apresentar ofertas comuns como promoções.
- [X] T026 [US3] Preservar em `frontend/src/features/nearby-promotions/viewmodels/useNearbyPromotions.js` e `frontend/src/features/nearby-promotions/views/NearbyPromotionDialog.jsx` a confirmação da oferta e o bloqueio de abertura com rota ativa ou desconhecida, inclusive durante respostas assíncronas e falha de imagem.

## Phase 13: Polish & Cross-Cutting

- [X] T027 Atualizar `docs/lojas-shopping-demonstracao.md`, `backend/supabase/README.md`, `docs/desenvolvimento.md` e `specs/011-vitrine-lojas-produtos/quickstart.md` com as 10 lojas aprovadas, valores fictícios, fontes efetivamente usadas e instruções locais; distinguir arquivos preparados de migrações aplicadas.
- [ ] T028 Revisar referências ao recorte anterior em `frontend/README.md`, `docs/frontend.md` e `specs/011-vitrine-lojas-produtos/` e alinhar descrições atuais ao novo escopo, preservando registros históricos necessários e os marcadores do checklist, sem alterar especificações de outras funcionalidades sem confirmação do alvo.
- [X] T029 Compilar os workspaces de `package.json` e registrar o resultado, a ausência de testes funcionais, o estado real das migrações e os limites restantes em `specs/011-vitrine-lojas-produtos/quickstart.md`.

## Dependências do novo recorte

T013 → T014 → T015 → T016 → T017. Após a fundação, US1, US2 e US3 seguem os requisitos compartilhados; tarefas que alteram o mesmo arquivo são sequenciais: T018 antes de T020, T019 antes de T023 e T020 antes de T024. T027–T029 ocorrem depois da implementação. A indisponibilidade de uma decisão sobre migrações aplicadas bloqueia somente o trabalho que dependa dela e deve ser informada ao usuário.

## Exemplos de trabalho em paralelo

- US1: após T017, preparar o filtro da API em `backend/src/application/services/catalog-search.service.ts` enquanto se revisam os detalhes em `frontend/src/features/mall-map/views/StoreDetailsSheet.jsx`; integrar pela tarefa T019 e respeitar os arquivos compartilhados.
- US2: T021 e T022 podem ser preparados em paralelo após T017, pois alteram arquivos distintos; T023 integra os resultados de busca depois de T019.
- US3: T024 e T025 podem ser preparados em paralelo depois de T020, pois alteram arquivos distintos; T026 depende das ofertas coerentes e mantém a proteção de rota.

## Estratégia de entrega do novo recorte

Primeiro alinhar o plano e resolver a fonte e as migrações; depois entregar US1 com as 10 lojas e acesso às ofertas. US2 e US3 completam busca, comparação, imagens e proteção das promoções. Nenhuma tarefa autoriza aplicação remota de migração ou alteração de dados reais.

## Phase 14: Retorno ao mapa anterior

- [X] T030 [US1] Restaurar o mapa antigo fictício de dois pisos em `backend/scripts/generate-demo-veredas.mjs` e `backend/src/infrastructure/demo/veredas-seed.ts`, manter as 10 lojas aprovadas e alinhar o shopping em `backend/src/infrastructure/demo/demo-mall.repository.ts` e `frontend/src/features/demo/data/catalog.js`; atualizar a documentação da feature.
