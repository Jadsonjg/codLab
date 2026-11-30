# Guia de Conventional Commits

## O que são?

Conventional Commits é uma convenção de padronização
das mensagens de commit, utilizada para facilitar a
organização e a leitura do histórico de alterações.

## Estrutura padrão

git commit -m "tipo: descrição da alteração"

## Prefixos mais utilizados

| Prefixo  | Significado   | Quando utilizar                         |
|----------|---------------|-----------------------------------------|
| feat     | Feature       | Adicionar uma funcionalidade            |
| fix      | Fix           | Corrigir um erro ou bug                  |
| refactor | Refactoring   | Melhorar o código sem alterar sua lógica |
| docs     | Documentation | Adicionar ou alterar documentação        |
| style    | Style         | Alterar a formatação do código           |
| test     | Test          | Adicionar ou modificar testes            |
| chore    | Chore         | Realizar tarefas de manutenção           |
| perf     | Performance   | Melhorar o desempenho do código          |
| build    | Build         | Alterar dependências ou processo de build|
| ci       | CI            | Alterar configurações de integração contínua |
| revert   | Revert        | Reverter um commit anterior               |

## Exemplos práticos

git commit -m "feat: adiciona cadastro de contatos"

git commit -m "fix: corrige erro na validacao do email"

git commit -m "refactor: simplifica funcoes de armazenamento"

git commit -m "docs: atualiza README"

git commit -m "style: corrige indentacao do codigo"

git commit -m "test: adiciona testes de validacao"

git commit -m "chore: organiza estrutura de pastas"

git commit -m "perf: otimiza carregamento dos dados"

## Escopo (opcional)

É possível indicar qual parte do projeto foi alterada.

Estrutura:

git commit -m "tipo(escopo): descrição"

Exemplos:

git commit -m "feat(contatos): adiciona edicao de contatos"

git commit -m "fix(localStorage): corrige recuperacao dos dados"

git commit -m "docs(readme): atualiza instrucoes de instalacao"

## Boas práticas

- Escrever mensagens curtas, claras e objetivas.
- Utilizar o prefixo correspondente à alteração.
- Preferir verbos como adiciona, corrige, remove e atualiza.
- Evitar mensagens genéricas como "alteracoes" ou "ajustes".
- Agrupar alterações relacionadas em um mesmo commit.
- Separar alterações com objetivos diferentes.
- Manter um padrão de idioma nas mensagens.

## Observações

- Conventional Commits não é uma exigência do Git.
- O escopo é opcional.
- O prefixo style refere-se à formatação do código,
  não necessariamente à aparência visual da aplicação.
- O prefixo refactor não deve alterar o comportamento
  da aplicação.

## Referência oficial

https://www.conventionalcommits.org/pt-br/v1.0.0/# Guia de Conventional Commits

## O que são?

Conventional Commits é uma convenção de padronização
das mensagens de commit, utilizada para facilitar a
organização e a leitura do histórico de alterações.

## Estrutura padrão

git commit -m "tipo: descrição da alteração"

## Prefixos mais utilizados

| Prefixo  | Significado   | Quando utilizar                         |
|----------|---------------|-----------------------------------------|
| feat     | Feature       | Adicionar uma funcionalidade            |
| fix      | Fix           | Corrigir um erro ou bug                  |
| refactor | Refactoring   | Melhorar o código sem alterar sua lógica |
| docs     | Documentation | Adicionar ou alterar documentação        |
| style    | Style         | Alterar a formatação do código           |
| test     | Test          | Adicionar ou modificar testes            |
| chore    | Chore         | Realizar tarefas de manutenção           |
| perf     | Performance   | Melhorar o desempenho do código          |
| build    | Build         | Alterar dependências ou processo de build|
| ci       | CI            | Alterar configurações de integração contínua |
| revert   | Revert        | Reverter um commit anterior               |

## Exemplos práticos

git commit -m "feat: adiciona cadastro de contatos"

git commit -m "fix: corrige erro na validacao do email"

git commit -m "refactor: simplifica funcoes de armazenamento"

git commit -m "docs: atualiza README"

git commit -m "style: corrige indentacao do codigo"

git commit -m "test: adiciona testes de validacao"

git commit -m "chore: organiza estrutura de pastas"

git commit -m "perf: otimiza carregamento dos dados"

## Escopo (opcional)

É possível indicar qual parte do projeto foi alterada.

Estrutura:

git commit -m "tipo(escopo): descrição"

Exemplos:

git commit -m "feat(contatos): adiciona edicao de contatos"

git commit -m "fix(localStorage): corrige recuperacao dos dados"

git commit -m "docs(readme): atualiza instrucoes de instalacao"

## Boas práticas

- Escrever mensagens curtas, claras e objetivas.
- Utilizar o prefixo correspondente à alteração.
- Preferir verbos como adiciona, corrige, remove e atualiza.
- Evitar mensagens genéricas como "alteracoes" ou "ajustes".
- Agrupar alterações relacionadas em um mesmo commit.
- Separar alterações com objetivos diferentes.
- Manter um padrão de idioma nas mensagens.

## Observações

- Conventional Commits não é uma exigência do Git.
- O escopo é opcional.
- O prefixo style refere-se à formatação do código,
  não necessariamente à aparência visual da aplicação.
- O prefixo refactor não deve alterar o comportamento
  da aplicação.

## Referência oficial

https://www.conventionalcommits.org/pt-br/v1.0.0/