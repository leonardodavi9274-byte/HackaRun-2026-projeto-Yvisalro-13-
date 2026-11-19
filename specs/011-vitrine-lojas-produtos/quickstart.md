# Roteiro de utilização

1. Para usar Supabase em ambiente autorizado, primeiro levantar o histórico real e reconciliar as versões duplicadas descritas em [backend/supabase/README.md](../../backend/supabase/README.md) e o procedimento de corte em [docs/migracao-catalogo-promocoes.md](../../docs/migracao-catalogo-promocoes.md). O histórico é desconhecido e a criação dos arquivos não aplica migrações.
2. Configurar os serviços existentes conforme [backend/supabase/README.md](../../backend/supabase/README.md) e iniciar o projeto pelos scripts documentados.
3. No modo local, a vitrine prevê as 10 lojas aprovadas em `spec.md`, no mapa antigo fictício de dois pisos; no Início, abrir uma categoria e acessar a busca. No mapa e na lista, escolher uma loja e acessar seus produtos.
4. Identificar produtos, lojas, preços e ilustrações como demonstração; confirmar ausência de popup quando a rota está ativa.

Roteiro descritivo: não registra testes ou aplicação já executados.

## Registro desta entrega

O mapa e o catálogo de 10 lojas foram preparados localmente. O histórico anterior do Supabase é desconhecido; nenhum SQL foi aplicado nesta execução e a reconciliação das migrações permanece pendente. Nenhum cenário funcional foi executado; o banco deve estar na mesma versão que a API antes do uso.

Em 2026-11-16, `npm run build` compilou os workspaces de backend e frontend com Node.js 24.22.3. A compilação não comprova funcionamento dos fluxos; não foram executados testes funcionais.
