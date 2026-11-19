# Pesquisa de integração

## Filtro por loja

**Decisão**: combinar identificador de loja aos filtros existentes de ofertas. **Motivo**: a busca textual não pesquisa loja e não garante isolamento de resultados. **Alternativa**: pesquisar pelo nome, rejeitada por ambiguidade.

## Classificação

**Decisão**: manter nove categorias selecionáveis no cadastro, criar setores adicionais apenas para a vitrine e acrescentar especialidade de loja. **Motivo**: o cadastro aceita até nove interesses e o agrupamento de lojas deve ser compreensível. **Alternativa**: tornar todos os setores selecionáveis no cadastro, rejeitada por alterar um fluxo independente.

## Imagens

**Decisão**: usar ilustrações locais reutilizáveis associadas a grupos compatíveis, rotuladas como ilustração. **Motivo**: imagens repetidas foram autorizadas, mas não comprovam aparência ou identidade. **Alternativa**: usar uma mesma imagem para todos os produtos, rejeitada por ser enganosa.

## Dependências

**Decisão**: reconciliar colisões dos seeds e versões antes de preparar migração posterior; preservar IDs e preços das lojas aprovadas e não reescrever histórico aplicado. O modo local existente deve compartilhar os mesmos identificadores e valores da demonstração, sem escrita dupla em dados reais. Nenhuma migração remota é autorizada nesta entrega.
