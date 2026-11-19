# Contratos de interface

- `GET /api/v1/catalog/offers?storeId=<id>` combina loja com os filtros existentes; ausência de correspondência retorna lista vazia.
- `GET /api/v1/mall` fornece nome da especialidade e chave de ilustração da loja quando conhecidas, inclusive para loja sem posição.
- `/buscar?storeId=<id>` mostra somente ofertas da loja; `/buscar?categoryId=<id>` abre categoria correspondente; navegar e voltar preservam o filtro da URL.
- Início oferece links de categoria e busca; mapa e lista oferecem acesso à oferta de cada loja. Imagem compartilhada é rotulada ilustração de categoria.
- Dados indisponíveis mostram erro ou resultado vazio; pop-up não altera bloqueio de rota existente.
- A demonstração apresenta exatamente as 10 lojas aprovadas em `spec.md`, com mapa antigo simulado de dois pisos e ofertas fictícias coerentes entre lista, busca e mapa. Ausência de conexão ou falha oferece nova tentativa; resultado vazio oferece ajuste de filtros.
