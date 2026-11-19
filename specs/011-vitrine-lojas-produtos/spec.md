# Feature Specification: Vitrine de lojas e produtos de demonstração

**Feature Branch**: nenhuma branch criada nesta etapa.

**Created**: 2026-11-14

**Status**: Draft

**Input**: Organizar a vitrine a partir da documentação e da lista fornecida, com exatamente 10 lojas fictícias, produtos, imagens e preços de demonstração. Imagens ilustrativas podem ser repetidas quando corresponderem à categoria.

**Referências**: [visão geral](../001-vitrine-perto/spec.md), [mapa](../005-mapa-rota-lojas/spec.md), [início](../006-tela-inicial-descoberta/spec.md), [promoções](../008-promocoes-proximas/spec.md), [busca](../010-busca-comparacao-produtos/spec.md) e [telas](../../docs/frontend.md).

## Clarifications

### Session 2026-11-16

- Q: Quantas lojas fictícias devem compor a vitrine de demonstração? → A: Exatamente 10 lojas de demonstração.
- Q: Como devem ser escolhidas as lojas da demonstração? → A: Podem ser criadas 10 lojas fictícias de tipos encontrados em um shopping.
- Q: Quais lojas fictícias compõem a demonstração? → A: Moda Leve, Passo Firme, Pixel House, Brilho Beleza, Página Viva, Ponto Esporte, Arena Games, Grão Fino, Presente Vivo e Amigo Pet.
- Q: Quantos pisos deve ter o mapa da demonstração? → A: Cinco pisos, conforme a especificação.
- Q: Qual mapa e quantos pisos usar após a revisão do usuário? → A: Restaurar o mapa antigo do Shopping Veredas Douradas com seus dois pisos e apresentar nele as 10 lojas aprovadas; esta decisão substitui a escolha anterior de cinco pisos.

## User Scenarios & Testing *(mandatory)*

Os cenários são critérios de aceite; não afirmam testes executados nem impõem testes ao fluxo do projeto.

### User Story 1 - Descobrir lojas e seus produtos (Priority: P1)

Como consumidor, quero explorar as lojas e encontrar exemplos de produtos que elas vendem, para entender a variedade do shopping.

**Why this priority**: É o objetivo principal da vitrine.

**Independent Test**: Consultar a lista de lojas, abrir uma loja e pesquisar seu produto de demonstração.

**Acceptance Scenarios**:

1. **Given** a demonstração disponível, **When** a pessoa consulta as lojas, **Then** encontra exatamente 10 lojas fictícias, cada uma de um tipo encontrado em um shopping e associada a pelo menos um produto compatível.
2. **Given** uma loja com localização cadastrada, **When** a pessoa a seleciona no mapa, **Then** identifica seu nome, categoria, piso e acesso aos produtos da loja; loja sem posição continua disponível na lista e informa essa condição.
3. **Given** uma loja, **When** a pessoa consulta seus produtos, **Then** vê somente ofertas pertencentes àquela loja e pode retornar à descoberta.

### User Story 2 - Encontrar e comparar produtos (Priority: P1)

Como consumidor, quero percorrer categorias e pesquisar produtos para encontrar preços e lojas sem precisar comprar pelo aplicativo.

**Why this priority**: As informações devem estar organizadas e navegáveis.

**Independent Test**: Selecionar uma categoria, pesquisar um produto e abrir sua oferta.

**Acceptance Scenarios**:

1. **Given** o Início, **When** a pessoa escolhe uma categoria ou abre a busca, **Then** chega aos resultados correspondentes.
2. **Given** uma oferta de demonstração, **When** ela aparece, **Then** identifica produto, loja, preço fixo, disponibilidade e condição fictícia.
3. **Given** um produto sem equivalência cadastrada com outro, **When** os dois são apresentados, **Then** não são tratados como ofertas do mesmo item apenas por terem nome ou imagem parecidos.

### User Story 3 - Entender imagens e promoções (Priority: P2)

Como consumidor, quero ver imagens e promoções organizadas para reconhecer as categorias e avaliar ofertas.

**Why this priority**: As imagens ajudam na descoberta sem substituir dados confiáveis.

**Independent Test**: Consultar uma oferta e uma loja com ilustração e identificar seu caráter demonstrativo.

**Acceptance Scenarios**:

1. **Given** uma imagem compartilhada, **When** é exibida para produtos ou lojas compatíveis, **Then** é identificada como ilustração da categoria e não como fotografia exata do item ou da fachada. A lista e os detalhes das 10 lojas apresentam fachada ilustrativa da própria loja ou imagem compartilhada do seu tipo.
2. **Given** uma promoção próxima elegível e rota inativa, **When** ela é apresentada, **Then** informa produto, loja e valores conhecidos; uma rota ativa ou de estado desconhecido impede o pop-up.
3. **Given** imagem ausente ou indisponível, **When** a pessoa acessa a oferta ou loja, **Then** mantém nome, dados conhecidos e navegação utilizáveis.

### Edge Cases

- Sem conexão ou com fonte indisponível: informar a condição e oferecer nova tentativa, sem fabricar respostas. Sem resultado: informar a ausência e oferecer ajuste da busca ou dos filtros.
- Sem preço, disponibilidade ou localização: indicar ausência; não inferir valores, estoque ou trajeto.
- Uma imagem genérica não é apresentada como fotografia exata ou como prova de equivalência.
- Uma loja sem posição permanece na lista, com localização indisponível e sem iniciar rota.
- Oferta expirada ou alterada segue as regras de confirmação existentes; nenhuma promoção interrompe rota ativa.
- Categorias sem ofertas informam ausência em vez de repetir itens para preencher espaço.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Disponibilizar exatamente 10 lojas fictícias com identificadores estáveis, nomes, categorias e tipos distintos encontrados em um shopping, conforme a lista aprovada nas clarificações; preservar identificadores e posições conhecidas das lojas existentes que forem selecionadas. Aceite: US1.1.
- **FR-002**: Associar a cada loja pelo menos um produto compatível com seu tipo, uma oferta fictícia com preço fixo e disponibilidade conhecida e identificação da loja. Aceite: US1.1 e US2.2.
- **FR-003**: Identificar shopping, lojas, produtos, preços, ilustrações e distâncias de demonstração como fictícios ou ilustrativos, sem apresentá-los como dados reais. Aceite: US2.2 e US3.1.
- **FR-004**: Organizar o Início com acesso à busca e categorias; selecionar uma categoria abre os resultados da própria categoria. Aceite: US2.1.
- **FR-005**: Permitir pesquisar produtos e filtrar resultados por loja, preservando filtros de categoria, tipo e preço existentes. Aceite: US1.3 e US2.1.
- **FR-006**: No mapa e na lista, mostrar nome e categoria da loja; nos detalhes apresentar acesso às ofertas dessa loja e piso conhecido ou condição de posição indisponível. Aceite: US1.2–3.
- **FR-007**: Exibir ilustrações associadas a produtos e lojas, inclusive fachadas na lista e nos detalhes das lojas fictícias; admitir repetição apenas para a categoria correspondente, sinalizar imagens genéricas como ilustrações compartilhadas e manter alternativas textuais. Aceite: US3.1 e US3.3.
- **FR-008**: Preservar comparação somente entre ofertas da mesma variante explicitamente cadastrada e não inferir equivalência a partir de imagens ou nomes. Aceite: US2.3.
- **FR-009**: Preservar promoção próxima apenas com dados elegíveis confirmados e nenhuma abertura durante rota ativa ou com estado desconhecido. Aceite: US3.2.
- **FR-010**: Comunicar carregamento, ausência de conexão, indisponibilidade da fonte, ausência de dados e resultados vazios. Oferecer nova tentativa quando houver falha e ajuste da busca ou dos filtros quando não houver resultados, sem inventar dados. Aceite: casos de exceção.
- **FR-011**: Permitir ações por teclado com identificação acessível, sem depender de cor ou imagem para informações essenciais. Aceite: US1.2–3 e US3.3.
- **FR-012**: Preservar preços documentados de ofertas correspondentes; usar valores fictícios fixos coerentes para novos exemplos, sem atualização automática. Aceite: US2.2.

### Key Entities

- **Loja e tipo**: estabelecimento fictício, com categoria, especialidade e posição no shopping quando conhecida.
- **Produto, variante e oferta**: item, características identificadas e sua relação com loja, preço, disponibilidade e demonstração.
- **Imagem ilustrativa**: imagem específica ou ilustração genérica identificada da categoria, reutilizável em contexto compatível.
- **Mapa e rota**: pisos e posições simulados, ponto escolhido e rota cujo estado protege contra interrupção promocional.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A demonstração contém exatamente 10 lojas e cada uma possui ao menos uma oferta de produto compatível.
- **SC-002**: Em todos os resultados de demonstração, produto, loja, preço conhecido, disponibilidade e indicação fictícia estão identificáveis.
- **SC-003**: As 10 lojas podem ser consultadas pela lista; as que possuem posição conhecida podem ser localizadas no mapa, e as demais informam ausência de posição.
- **SC-004**: Todas as ofertas de demonstração possuem imagem específica ou ilustração identificada da categoria, mantendo texto utilizável em caso de falha.
- **SC-005**: Nos cenários de filtro por loja, 100% dos resultados pertencem à loja selecionada e os demais filtros continuam aplicáveis.
- **SC-006**: Em todos os cenários de rota ativa ou desconhecida, nenhum pop-up promocional de proximidade é aberto.

## Assumptions

- As 10 lojas aprovadas representam tipos encontrados em um shopping: Moda Leve (roupas), Passo Firme (calçados), Pixel House (eletrônicos), Brilho Beleza (cosméticos), Página Viva (livraria), Ponto Esporte (artigos esportivos), Arena Games (jogos), Grão Fino (cafeteria), Presente Vivo (presentes) e Amigo Pet (artigos para animais).
- O mapa antigo do Shopping Veredas Douradas tem dois pisos; mapa, trajetos e localizações são simulados. Lojas sem posição conhecida permanecem disponíveis na lista.
- Cada loja terá ao menos um exemplo de produto; uma imagem genérica pode ser reutilizada entre produtos ou lojas da mesma categoria se for rotulada como ilustração, sem sugerir aparência exata.
- Preços e estoques são exemplos fixos, não dados externos nem aprendizado automático. Não há compra, pagamento, reserva, coleta adicional de localização ou gestão empresarial nesta entrega.
- A organização preserva as telas e funcionalidades existentes descritas na documentação; não implica reconstrução total, publicação nem ativação de serviços externos.
