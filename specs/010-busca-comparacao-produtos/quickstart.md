# Quickstart: Busca e comparação de produtos

Este guia descreve pré-requisitos e cenários futuros; não registra execução funcional ou serviço configurado. A constituição prevê fluxo sem testes como etapa padrão. Não execute migrações remotas, seeds ou alterações no ambiente da equipe sem o procedimento e credenciais autorizados.

**Inventário local em 2026-11-14:** antes da implementação havia migrações 0001–0018; foram criadas localmente 0019 e 0020 para o catálogo. A 009 previa esses números e deverá usar outros após integração. Confirmar o conjunto efetivo antes do corte. Existe um arquivo de ambiente do backend, sem que sua presença confirme conexão ou migrações remotas; o estado remoto não foi consultado. O Node global é 26.13.1 e há Node portátil 24.22.3 em `.tools`.

**Compilação:** `npm run build` passou com Node 24.22.3 em 2026-11-14. Nenhum teste funcional, migração SQL ou corte remoto foi executado; a compilação não demonstra funcionamento ponta a ponta.

## Pré-requisitos

1. O código local das rotas e telas de catálogo foi criado; a aplicação depende da configuração, migrações e corte coordenado descritos abaixo.
2. Usar Node.js 24.22.3 e npm com as dependências do workspace. A API precisa do Supabase principal configurado somente no servidor; não registrar credenciais em arquivos versionados.
3. Confirmar migrações aplicadas e número livre, inclusive trabalho da 009. Aplicar a migração de catálogo somente conforme procedimento de implantação e transição da [008](data-model.md#migração-e-ciclo-de-vida-promocional), com mapeamento explícito e backup. O planejamento não aplicou migrações.
4. Disponibilizar dados fictícios identificados: uma variante ofertada em duas lojas, outra variante ou produto da mesma categoria, nomes/sinônimos, tipos e ofertas com diferentes estados, incluindo valores desconhecidos. Não inventar preço ou posição para completar resultado.

## Comandos de desenvolvimento

Na raiz do projeto, depois da implementação e configuração:

```powershell
npm ci
npm run build
npm run dev
```

Se o Node global não for a versão prevista, coloque `.tools/node-v24.22.3-win-x64` no início do `PATH` antes dos comandos. Não execute `npm ci` sem necessidade se as dependências já estiverem instaladas.

O frontend de desenvolvimento é `http://127.0.0.1:5173` e o proxy `/api` aponta ao backend local. No Windows sem Node global, consultar [desenvolvimento](../../docs/desenvolvimento.md). Build bem-sucedido só demonstra compilação; sem Supabase/dados confirmados, a busca deve informar indisponibilidade. Não executar esses comandos como se já provassem os fluxos.

## Cenários de aceite para referência futura

| Cenário | Resultado esperado |
| --- | --- |
| Visitante abre `/buscar` com sessão ausente ou falha | Pesquisa acessível; resultado indica produto, variante, loja abaixo, preço e disponibilidade conhecidos e selo de demonstração. |
| Buscar parte do nome com acento omitido ou sinônimo cadastrado | Encontra correspondências; nome precede sinônimo e categoria, com desempates descritos no contrato. |
| `têns` quando existir `tênis` como termo cadastrado | Sugere `tênis`; só altera a busca após ação da pessoa. Se apenas os filtros eliminarem os resultados, não atribuir o vazio a erro de grafia. |
| Filtrar mínimo 100 e máximo 200 reais | Inclui limites; valor desconhecido não aparece com filtro de preço. Mínimo maior que máximo é rejeitado com orientação. |
| Comparar a mesma variante em duas lojas | Disponíveis primeiro por preço conhecido, depois disponíveis sem preço, esgotadas e disponibilidade desconhecida; os últimos grupos por loja. Variante diferente aparece como alternativa. |
| Selecionar loja com posição conhecida | Mapa recebe a loja e permite escolher ponto inicial; rota não inicia automaticamente. Sem posição, explicar indisponibilidade. |
| Promoção migrada e sua confirmação | O mesmo ID identifica a oferta no catálogo e na 008; confirmação por revisão preserva critérios de elegibilidade e suprime pop-up durante rota ativa. |
| Fonte falha, item removido ou consulta vazia | Distinguir erro, referência ausente e resultado vazio; não mostrar preço, estoque ou equivalência inventados. |

Histórico, desejos e recomendações da 009 permanecem dependentes de sua própria integração. Não afirmar que foram implementados por disponibilizar o catálogo.

## Ampliação — chat de descoberta

O código do chat foi implementado localmente e `npm run build` concluiu com sucesso em 2026-11-16 usando Node 24.22.3. Nenhum cenário funcional, chamada à OpenAI, configuração de conta ou verificação de dados remotos foi executado nesta etapa. A política do projeto não exige testes como etapa padrão; compilação não prova funcionamento do chat.

1. Preparar Node e dependências como acima, catálogo de demonstração e lojas no ambiente escolhido. Confirmar conta OpenAI com acesso a `gpt-5.4-mini`, cobrança e teto de gastos configurados. Configurar `OPENAI_API_KEY` apenas no backend, `OPENAI_MODEL=gpt-5.4-mini`, `CHAT_ENABLED=true` e `CHAT_BUDGET_CONFIRMED=true`; não versionar segredos. Em desenvolvimento local usar `CHAT_RATE_MODE=local`; em ambiente público configurar limite compartilhado na borda e confirmar com `CHAT_RATE_MODE=edge` e `CHAT_EDGE_RATE_CONFIRMED=true`, conforme [backend/README.md](../../backend/README.md). As confirmações são declarações do operador, não verificações automáticas. Sem configuração completa o chat retorna indisponibilidade.
2. Na raiz, usar `npm run build` e `npm run dev` depois da instalação, conforme o guia existente. Abrir `http://localhost:5173/assistente` ou a busca. Build apenas verifica compilação; não comprova disponibilidade dos serviços.
3. No chat, perguntar por um produto e por uma loja presentes no catálogo de demonstração. Esperar opções com dados conhecidos, identificação fictícia e links corretos; perguntar em seguida por uma característica relacionada e limpar a conversa. Atualizar a página deve descartar o histórico local.
4. Pedir item inexistente e comparar com a condição de API ou OpenAI indisponível: vazio e erro devem ser diferentes, com acesso à busca comum. Verificar que informação ausente não vira preço, estoque ou endereço inventado.
5. Consultar [contrato do chat](contracts/chat.md) e [modelo](data-model.md#ampliação--chat-de-descoberta) para limites, estados, privacidade e navegação. Não inserir dados pessoais ou credenciais nas mensagens.
