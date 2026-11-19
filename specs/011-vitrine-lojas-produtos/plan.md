# Implementation Plan: Vitrine de lojas e produtos

**Branch**: Git atual, sem criação ou troca | **Date**: 2026-11-14 | **Spec**: [spec.md](spec.md)

## Summary

Organizar as 10 lojas fictícias aprovadas em `spec.md`, com ofertas de demonstração no mapa antigo simulado de dois pisos do Shopping Veredas Douradas. Integrar lista, busca e mapa no modo local e na fonte Supabase, preservando comparação por variante, proteção de rota, identificação de ilustrações e estados de erro.

## Technical Context

**Language/Version**: Node.js 24, TypeScript no backend e JSX no frontend existentes.
**Primary Dependencies**: React, Vite, Express e Supabase já instalados; sem serviços novos.
**Storage**: Catálogo canônico e lojas no Supabase; imagens locais estáticas. Migração adicional sem alterar migrações anteriores, com indicador explícito para distinguir ofertas comuns de promoções.
**Testing**: Política constitucional sem testes. Compilação documentada; cenários são expectativas, não resultados executados.
**Target Platform**: Web responsiva existente.
**Project Type**: Vitrine web e API.
**Performance Goals**: Sem nova meta de carga; 10 lojas e ao menos uma oferta por loja.
**Constraints**: Sem escrita dupla, dados reais fabricados, GPS adicional, interrupção de rota ou alteração de equivalência de variantes.
**Scale/Scope**: Shopping fictício, 10 lojas, dois pisos simulados, filtros, imagens e links entre telas já existentes; sem pagamento ou painel empresarial.

## Constitution Check

I: preços, estoque, ilustrações e rotas identificados como fictícios; sem equivalência inferida. II: FR e tarefas rastreáveis. III: dados públicos, segredos no servidor e preferências não alteradas. IV: nomes textuais, erros e estado de rota preservados. V: catálogo único, tecnologias existentes, sem testes ou serviço novo. Gate inicial e após design: aprovado.

## Project Structure

### Documentation (this feature)

`specs/011-vitrine-lojas-produtos/`: especificação, plano, pesquisa, modelo, contratos, roteiro e tarefas.

### Source Code (repository root)

```text
backend/supabase/migrations/       # dados, especialidades e imagens de demonstração
backend/src/domain/catalog/        # ofertas e comparação
backend/src/application/services/  # filtro de ofertas por loja
backend/src/infrastructure/supabase/ # leitura de catálogo e mapa
frontend/src/features/{home,catalog,mall-map,nearby-promotions}/
frontend/src/shared/components/   # imagens ilustrativas com fallback
frontend/public/demo/             # arquivos de imagem locais
docs/lojas-shopping-demonstracao.md
```

**Structure Decision**: manter API e clientes existentes. O acesso por loja usa identificador explícito, sem pesquisa textual. As nove categorias de interesse existentes permanecem no cadastro; setores adicionais são marcados como não selecionáveis no cadastro. Imagens usam chaves de demonstração controladas. A página de resultados combina os filtros e a lista de lojas sem posição fornece link de produtos.

**Complemento — imagens das lojas**: reutilizar as duas fachadas fictícias existentes e imagens genéricas de fachadas por grupo compatível para as demais lojas. Mostrar as fachadas na lista, nos detalhes e quando couber nas promoções, com aviso de ilustração compartilhada; não alterar nomes, preços ou a fonte de dados.

**Integração pendente**: as migrações locais têm colisões de numeração, categorias e unidades. Identificar o estado efetivo antes de alterar histórico aplicado e preparar reconciliação sem tocar dados reais; não aplicar SQL remotamente nesta entrega. O usuário reviu a escolha anterior de cinco pisos e autorizou restaurar o mapa antigo de dois pisos, mantendo as 10 lojas fictícias.

## Complexity Tracking

Nenhuma exceção constitucional.
