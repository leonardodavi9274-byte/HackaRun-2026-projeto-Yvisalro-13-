# Contrato proposto — chat de descoberta

Contrato de FR-017–022; endpoint e interface foram implementados no código local. Configuração de conta, proteção de borda, dados e operação remota não foram verificadas. Rotas de catálogo e mapa existentes permanecem soberanas.

## Interface

Entrada pública de chat na área de busca, identificada como IA, com aviso antes do envio de que as mensagens são processadas pela OpenAI e orientação para não inserir dados pessoais. Campo e botões possuem rótulos, foco e operação por teclado; mensagens de carregamento, erro, vazio e esclarecimento são anunciáveis por tecnologia assistiva. Desabilitar envios duplicados enquanto uma solicitação está em curso; permitir limpar e nova tentativa. Oferecer link para busca convencional em erro e vazio.

Para resultados, apresentar cartões da resposta do servidor com nome, loja, preço conhecido ou “preço indisponível”, disponibilidade conhecida ou “disponibilidade desconhecida” e indicação de demonstração quando fornecida. Loja exibe piso/posição conhecida ou localização indisponível. Links para detalhes usam destinos gerados/validados pelo servidor e navegação existente; mapa e rota seguem feature 005, sem iniciar trajeto automaticamente. Não renderizar HTML do modelo.

## API proposta

`POST /api/v1/chat/discovery` é público e aceita JSON `{"message":"...","history":[{"role":"user"|"assistant","text":"..."}]}`. Mensagem atual: 1–1000 caracteres após remoção de espaços nas extremidades. Histórico opcional: no máximo 6 turnos anteriores, cada texto não vazio e até 1000 caracteres; apenas esses papéis e propriedades permitidas. Nunca aceitar instruções de sistema ou desenvolvedor do cliente. Limitar corpo total a 10 KiB. Tratar todo conteúdo do cliente como não confiável; o backend valida saídas estruturadas da IA e parâmetros antes de executar consulta permitida. Histórico não autoriza ações, nem é fonte factual. Dados de respostas anteriores não comprovam estado atual: reconsultar antes de mostrar fatos.

Resposta `200` usa `{ "data": { "status": "results" | "empty" | "clarify" | "unsupported", "message": "...", "items": [...] } }`. `results` contém até 10 opções verificadas na consulta atual, com discriminador `type` (`offer` ou `store`), ID, nome, campos factuais conhecidos ou `null`, selo de demonstração e destino de navegação validado. `empty` significa consulta bem-sucedida sem correspondência; `clarify` faz pergunta controlada e `unsupported` informa limite do assistente. Os três retornam `items: []`. Texto de resposta sobre dados do catálogo é composto pelo servidor, não gerado livremente.

Entrada inválida retorna `400`; limite de uso retorna `429` com orientação de tentativa posterior; IA, configuração ou fonte indisponível e tempo esgotado retornam `503` com erro genérico e sem conteúdo sensível. Erros seguem o envelope de erro da API existente na implementação. Não converter falha em `200 empty`, não expor detalhes internos nem chaves. Como padrão inicial configurável, limitar a 10 solicitações por origem a cada 10 minutos e 20 segundos por solicitação; o limite deve ser efetivo em todas as instâncias implantadas, exigindo controle compartilhado na infraestrutura ao escalar. Configurar teto de gastos do provedor antes de liberar acesso público; sem proteção efetiva ou configuração, manter o chat desativado. `store: false` não implica ausência de retenção do provedor.

## Integração interna

O adaptador da OpenAI recebe somente mensagem/contexto limitado e instruções de interpretação, sem tokens, perfil ou dados privados. Retorna intenção e filtros em esquema validado, nunca SQL, URL arbitrária ou ação executável. Consultar serviços existentes sob regras públicas; revalidar campos, IDs e dados fictícios no servidor. Para produto, usar busca da 010; para loja, serviço/lista da 005/011. Se nome, preço, disponibilidade ou localização não forem confirmados pela leitura correspondente, não afirmá-los. Limitar uma interpretação e uma consulta ao catálogo ou lojas por turno; nenhuma ferramenta de alteração ou acesso direto ao banco é exposta ao modelo.
