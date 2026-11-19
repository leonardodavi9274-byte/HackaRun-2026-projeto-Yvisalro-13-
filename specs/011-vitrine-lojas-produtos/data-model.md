# Modelo de dados

- **Loja**: identificador estável, categoria, especialidade textual, chave de ilustração local, piso opcional e marcador fictício. Setores adicionais da vitrine não integram as nove opções de interesses do cadastro.
- **Produto**: nome, categoria, tipo, uma variante e identificação fictícia. Cada uma das 10 lojas aprovadas recebe ao menos uma oferta de produto apropriado; variantes só são compartilhadas por equivalência explícita.
- **Oferta**: loja, variante, preço fixo em centavos, disponibilidade, vigência opcional e marcadores fictício e promocional. Preços anteriores existentes não são sobrescritos; ofertas comuns não são anunciadas como promoções.
- **Imagem**: chave controlada para recurso local, ilustrativa de uma categoria. Chave desconhecida ou recurso ausente preserva texto e navegação.
- **Filtro**: `storeId` opcional combinado com os filtros existentes; loja desconhecida retorna lista vazia.
