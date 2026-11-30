# Status de execução — Universo IF Avalia

**Atualizado em 23/11/2026.** Site em operação; **homologação parcial com ressalvas**; versão estável integrada à `main` com autorização explícita.

| Etapa | Situação em 23/11/2026 | Evidência |
| --- | --- | --- |
| G0 — Repositório | **Estável na `main`** | [PR #2 integrado](https://github.com/anaclaracunhasanthos-gif/aula12.11/pull/2), commit `63ebd68de537`; PR de acessibilidade futura separado |
| G1 — Catálogo | **Aprovado** | 46 IDs: 24 Nacional + 22 Extensão; busca, filtros, detalhes |
| G2 — Frontend e build | **Aprovado** | TypeScript, testes Vitest, build e GitHub Pages publicado |
| G3 — Dados oficiais | **Conferido** | 46 projetos, 80 hashes (60 ativos, 20 inativos), 8 avaliações válidas no retrato |
| G4 — Votação oficial | **Aberta e recebendo avaliações** | Configuração `TRUE`; oito avaliações reais observadas; recibos únicos na amostra |
| G5 — Ranking | **Aprovado nos testes** | Separação por modalidade, amostra mínima de cinco, retorno ao catálogo |
| G6 — Homologação real separada | **Parcial** | Cinco códigos de teste e oito votos de homologação; faltam stress real e auditoria completa |
| G7 — Testes da versão estável | **Aprovado** | 16 Vitest + verificação de concorrência simulada com 24 workers; CI/build |
| G8 — Acessibilidade futura | **Adiada** | Melhorias já desenvolvidas em `feat/universo-if-avalia-mvp`, sem incluir na release |
| G9 — Integração `main` | **Concluída** | Merge squash do PR #2, commit `63ebd68de537`; sem nova implantação do site |

## Produção

- O frontend no [GitHub Pages](https://anaclaracunhasanthos-gif.github.io/aula12.11/) foi confirmado por teste manual em celular e notebook.
- O [Web App do Apps Script](https://script.google.com/macros/s/AKfycbz4LOGOx52e0ErthiXDlKXCmk0FsNLPCGYKmrBDS4L-hVAs6GjaVxAZylIdNf7EZs8lKw/exec) está em uso para formulários e ranking.
- A planilha oficial continua **privada**, acessível apenas a usuários autorizados; oito avaliações válidas na última consulta. Essa quantidade pode aumentar.
- A abertura de votação foi autorizada pela equipe **conforme informado pela responsável**. Nenhum ajuste de abertura/fechamento faz parte deste processo de organização do GitHub.

## Homologação

- Planilha e Apps Script de testes distintos da produção, com 5 códigos habilitados e 8 avaliações de teste.
- Validados em ambiente de homologação: voto aceito, duplicado bloqueado, código em outro projeto permitido, ranking após cinco votos, verificação de erros e configurações de abertura.
- A concorrência simulada já passou; **a simultaneidade rigorosa no Google real não foi comprovada**.
- Leitor de tela, contraste em todas as telas e foco foram **adiados** e não impedem documentar a versão atual com ressalvas.
- Revisão administrativa da versão efetivamente implantada no Apps Script ainda pendente.

## Controle de versões

- A release estável foi derivada do commit anterior às correções de acessibilidade (`5e6c8e4b6c52`), acrescentando **apenas documentação e teste de concorrência isolado**, sem alterar o frontend ou o backend que os participantes usam.
- O site oficial não foi atualizado por esta etapa. O fluxo Pages não publica automaticamente alterações ao preparar um PR para `main`.
- A integração estável à `main` foi concluída. Para próximas releases, consultar [Guia de release](GUIA_RELEASE_MAIN.md) e [Relatório consolidado](RELATORIO_HOMOLOGACAO_ETAPA.md).

**Não misturar dados de produção/homologação nem expor códigos ou recibos.** Novas publicações e futuros merges exigem decisões próprias.

## Atualização operacional — 30/11/2026

- **Novo formulário (quatro perguntas):** disponível no site oficial, conforme confirmação da responsável.
- **Correção de reutilização após avaliar:** PR #5 integrado à `main` (commit `c839c7bf79f19ba96a7f416e2eb34aa36a5defce`); responsável confirmou seleção de novas notas e digitação de outro código após o recibo.
- **Homologação manual isolada:** responsável confirmou envio válido com recibo, rejeição do mesmo código no mesmo projeto, aceitação do mesmo código em outro projeto, nota ponderada de 4,55 para notas 5/4/5/4 e ranking com amostra mínima de cinco.
- **Pendências:** concorrência real simultânea em ambiente de homologação, auditoria administrativa do Apps Script e acessibilidade manual (adiada).
- **Estado atualizado:** **fluxos funcionais validados na amostra da homologação; homologação técnica geral ainda parcial, com ressalvas.** Dados e contagens de 23/11/2026 permanecem apenas como retrato histórico, sem recontagem nesta data.
