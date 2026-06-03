# QUALITY.md — Manifesto de Qualidade · MediSync

## 1. Analisador Estático (Linter)

**Ferramenta:** ESLint `^8.x`  
**Configuração:** `eslint:recommended` + plugin `plugin:node/recommended`  
**Comando na esteira:** `npm run lint`  
**Critério de falha:** qualquer erro de lint encerra o pipeline com exit code ≠ 0 e bloqueia o merge.

## 2. Suíte de Testes Automatizados

**Framework:** Jest `^29.x`  
**Escopo:** testes unitários das camadas de _service_ e _repository_ (lógica de negócio isolada de I/O externo via mocks de banco de dados e JWT).  
**Comando na esteira:** `npm test -- --coverage`  
**Relatório:** gerado em `coverage/lcov-report/` (artefato do CI).

## 3. Threshold de Cobertura de Testes

| Métrica   | Mínimo Aceitável |
|-----------|-----------------|
| Linhas    | **60 %**        |
| Funções   | **60 %**        |
| Branches  | **60 %**        |

> **Justificativa do threshold:** O projeto MediSync integra componentes de recomendação probabilística (IA/ML) para sugestão de profissionais, o que eleva a dificuldade de cobertura determinística de branches. O limite de 60 % segue a calibração proposta por Bernardo et al. (2024) para sistemas com lógica probabilística. O valor será revisado para 80 % nas sprints futuras, à medida que os módulos de IA forem refatorados com interfaces testáveis.

## 4. Política de Merge

- **Nenhum commit direto** é permitido na branch `main`.
- Todo código entra via **Pull Request** revisado por ao menos 1 membro da equipe.
- O PR só pode ser mergeado se o job `quality-gate` do GitHub Actions passar (lint ✅ + testes ✅ + cobertura ✅).
