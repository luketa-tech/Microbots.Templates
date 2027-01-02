# Modelo de Setup de Projeto (Template)

> Este documento é um **template (modelo) de PBI de Scrum** consolidado. 
Ele consolida todos os PBIs de setup necessários para inicializar um novo projeto do zero, seguindo o padrão: versão mais nova do C#, API ASP.NET Core (.NET Core), projeto de testes XUnit e automação via Opencode.


## User Story

**Como** um desenvolvedor,
**Quero** ter uma base de projeto padronizada com a versão mais nova do C#, uma API ASP.NET Core (.NET Core), testes automatizados com XUnit e as ferramentas do Opencode configuradas,
**Para que** eu possa iniciar novos projetos rapidamente, seguindo o mesmo padrão de qualidade, automação de testes e revisão de código.

---

## O que é

Este PBI é um **conjunto consolidado de PBIs de Scrum** — servindo como template sempre que um novo projeto for iniciado. Ele engloba, em ordem, todas as atividades de setup:

1. Criação da solução (esqueleto)
2. Configuração do harness do agente local (Opencode)
3. Mapa do sistema (AGENTS.md)
4. Ferramentas de harness (`run_tests` + stop hook)
5. Habilidades de desenvolvimento (skills)
6. Notas de handoff
7. Subagente revisor somente leitura
8. Servidor Azure DevOps MCP
9. Regras de workflow (PBI, tarefa, commit, push e PR)
10. Revisão de PR (skill + template)
11. Contexto compartilhado do ecossistema
12. Verificação final

**Stack do projeto:**
- Linguagem: C# (versão mais nova disponível)
- API: ASP.NET Core (.NET Core)
- Testes: XUnit

---

## Estrutura Física do Projeto

Todo novo projeto deve seguir a estrutura física abaixo na raiz do repositório. As pastas `src/` e `tests/` devem ser refletidas no **Solution Explorer** como *Solution Folders* (pastas de solução) com os mesmos nomes, para que a organização no Visual Studio espelhe a organização no disco.

```text
[NomeDoProjeto]/
├── .opencode/                    # Estrutura do harness do Opencode (plugins, skills, agents, config)
├── src/                          # Todos os projetos de código (API, bibliotecas, etc.)
│   └── [NomeDoProjeto].Api/      # Primeiro projeto criado pelo agente (API ASP.NET Core)
├── tests/                        # Todos os tipos de testes (unitários, integração, etc.)
│   └── [NomeDoProjeto].UnitTests/  # Primeiro projeto de testes unitários criado pelo agente
├── docs/
│   ├── handoff.md                # Estado atual do trabalho
│   ├── ecosystem.md              # Projetos relacionados, limites e decisões em aberto
│   └── workflow/                 # Regras de PBI, tarefa, commit e PR
├── .azuredevops/pull_request_template.md   # no GitHub: .github/PULL_REQUEST_TEMPLATE.md
├── .gitattributes
├── .gitignore
├── AGENTS.md                     # Mapa do sistema (na raiz, para o agente carregar sozinho)
├── opencode.jsonc
├── README.md
└── [NomeDoProjeto].slnx          # Solução com Solution Folders: src, tests, .opencode
```

**Regras de organização:**
1. Qualquer novo projeto de código deve ser criado dentro de `src/`.
2. Qualquer novo projeto de teste (XUnit, integração, etc.) deve ser criado dentro de `tests/`.
3. Toda a estrutura do harness do Opencode fica dentro de `.opencode/`.
4. No Solution Explorer, criar *Solution Folders* chamados `src`, `tests` (e `.opencode` quando desejável) e adicionar os respectivos projetos dentro delas, replicando a estrutura física.
5. O `AGENTS.md` fica na raiz. Outros arquivos que o agente julgar necessário (ex.: workflows de CI/CD) podem ser adicionados na raiz ou em `docs/`.

---

## Passos / Critérios de Aceitação

### PBI 1 — Create the solution skeleton (Esqueleto da solução)

**User story:** As a developer, I want a minimal solution that builds and tests, so that the harness has something to verify.

**Passos:**
1. Pergunte ao desenvolvedor o nome que vai dar ao projeto e guarde em: [NomeDoProjeto].
2. Verifique se a pasta local e o repositório remoto já existem. Se existirem, não sobrescreva arquivos. Se não, crie o repositório e clone-o.
3. Execute estes comandos na raiz do repositório:
   ```bash
   dotnet new gitignore
   dotnet new gitattributes
   dotnet new sln -n [NomeDoProjeto]   # no .NET 10 ou superior gera .slnx
   dotnet new webapi -controllers -o src/[NomeDoProjeto].Api
   dotnet new xunit -o tests/[NomeDoProjeto].UnitTests
   dotnet sln add src/[NomeDoProjeto].Api tests/[NomeDoProjeto].UnitTests
   dotnet add tests/[NomeDoProjeto].UnitTests reference src/[NomeDoProjeto].Api
   dotnet build
   dotnet test
   ```
4. Defina em `launchSettings.json` portas que nenhum outro projeto do ecossistema use.
5. Rode a API e chame um endpoint. Build e testes unitários não detectam erros de inicialização.
6. Adicione um README com os comandos de build e teste.
7. Adicione os arquivos ao stage. Faça commit e push somente com a aprovação do desenvolvedor.

**Done when:** Um clone novo do repositório constrói, passa nos testes e a API responde.

---

### PBI 2 — Set up the local agent harness (Harness do agente local)

**User story:** As a developer, I want Opencode configured for the project, so that everyone works the same way.

**O que é:** A configuração compartilhada do Opencode em cada máquina do desenvolvedor.

**Passos:**
1. Verifique a versão com `opencode --version`.
2. Abra o Opencode no repositório e escolha o provedor de modelo.
3. Adicione o arquivo de configuração do projeto, com permissões de edição e comandos.
4. Mantenha chaves de API fora do repositório.
5. Documente a configuração no README e peça a um colega para segui-la.

**Done when:** O agente consegue fazer uma pequena mudança, então construir e testar.

---

### PBI 3 — Create the AGENTS.md system map (Mapa do sistema)

**User story:** As an agent, I want a short map of the system, so that I know where each change belongs.

**O que é:** O arquivo de instruções que o agente lê primeiro. Ele aponta para detalhes em vez de repeti-los.

**Passos:**
1. Descreva o sistema em duas ou três linhas.
2. Liste as pastas que existem, e rotule módulos futuros como planejados.
3. Adicione os comandos de build e teste.
4. Adicione regras: rode os testes, sem segredos, sem dados reais de clientes.
5. Pergunte ao agente para onde um novo recurso deve ir, e corrija qualquer coisa pouco clara.

**Done when:** O agente responde corretamente usando o mapa.

---

### PBI 4 — Create the harness tools (Ferramentas do harness)

**User story:** As an agent, I want a tool to run the tests, so that I can check my work.

**O que é:** Uma ação que o agente pode chamar.

**Passos:**
1. Copie `new_projects/.Net/index.ts` do repositório https://github.com/luketa-tech/Microbots.Templates para `.opencode/plugins/harness/index.ts` do novo projeto. Ele contém tanto `run_tests` quanto o stop hook, então termine o PBI 5 antes de mesclar.
2. Reinicie o Opencode.
3. Peça ao agente para rodar os testes com todos passando.
4. Quebre um teste propositalmente e rode-os novamente.

**Done when:** O agente relata ambos os resultados corretamente.

---

### PBI 5 — Implement the stop hook (Stop hook)

**User story:** As a developer, I want tests to run when the agent finishes, so that broken work isn’t reported as done.

**O que é:** Uma verificação automática que envia falhas de volta ao agente.

**Passos:**
1. Revise o código do hook no plugin, incluindo o limite de duas tentativas.
2. Quebre um teste e peça ao agente uma pequena mudança de código.
3. Confirme que a falha retorna ao agente.
4. Confirme que para após duas tentativas.

**Done when:** Um teste quebrado é pego sem ninguém pedir.

---

### PBI 6 — Create the development skills (Habilidades de desenvolvimento)

**User story:** As a developer, I want reusable instructions, so that the agent follows our way of working.

**O que é:** Três skills, carregadas apenas quando necessárias.

**Passos:**
1. Create `.opencode/skills/develop-feature/SKILL.md`: Read the PBI, plan, implement in small steps, verify.
2. Create `.opencode/skills/write-tests/SKILL.md`: nomeação, casos extremos, testes unitarios.
3. Create `.opencode/skills/run-tests/SKILL.md`: use `run_tests`, naming, extreme cases, unit tests.
4. Give each one a `name` and a clear `description` at the top. Put the description in quotes if it contains `: `, or the YAML is invalid.
5. Test them on a small sample task.

**Done when:** The agent carries the right skill for each task.

---

### PBI 7 — Implement handoff notes (Notas de handoff)

**User story:** As a developer, I want a record of the current work, so that another session can continue it.

**O que é:** Uma nota curta mantida no repositório.

**Passos:**
1. Adicione a skill `handoff` e o `docs/handoff.md` file.
2. No `AGENTS.md`, diga ao agente para ler a nota no início e atualizá-la no fim.
3. Termine uma sessão, então inicie uma nova e pergunte o que vem a seguir.

**Done when:** A nova sessão continua sem explicação extra.

---

### PBI 8 — Create the read-only reviewer subagent (Subagente revisor)

**User story:** As a developer, I want a second review of each change, so that mistakes are found early.

**O que é:** Um agente separado que lê e comenta, mas nunca edita.

**Passos:**
1. Crie `.opencode/agents/reviewer.md`:
   ```markdown
   ---
   description: Reviews changes for bugs, tests, security and privacy
   mode: subagent
   permissions:
     - action: edit
       resource: "*"
       effect: deny
     - action: shell
       resource: "*"
       effect: deny
   ---
   Review the changes. Report findings in order of severity,
   with the file and line. Do not modify anything.
   ```
2. Crie uma mudança de exemplo com um bug deliberado.
3. Peça ao revisor para verificar os arquivos alterados.

**Done when:** Ele encontra o bug e não altera nenhum arquivo.

---

### PBI 9 — Configure the Azure DevOps MCP server (Servidor Azure DevOps MCP)

**User story:** As a developer, I want the agent to read our work items, so that I don’t have to copy them by hand.

**O que é:** Uma conexão entre o agente e o Azure DevOps.

**Passos:**
1. Leia o guia de setup da Microsoft para o Azure DevOps MCP server.
2. Adicione o servidor à configuração do Opencode, usando o formato V2.
3. Faça login com uma conta que tenha apenas o acesso necessário. Prefira `--authentication azcli` com `az login`, que dispensa token. Com `--authentication pat`, o servidor lê somente a variável `PERSONAL_ACCESS_TOKEN`, com o valor `<email>:<token>` em base64. Para revisar PRs, inclua também o domínio `repositories` e um token com acesso a código.
4. Peça ao agente para ler um PBI.
5. Documente o setup, sem credenciais.

**Done when:** O agente lê um PBI corretamente.

---

### PBI 10 — Consolidate all PBIs into a single file (Este PBI)

**User story:** As a developer, I want all setup PBIs consolidated in a single Scrum PBI file, so that it can serve as a template for new projects.

**O que é:** Este próprio documento — um modelo de PBI de Scrum que consolida todos os PBIs anteriores.

**Passos:**
1. Mantenha este arquivo no repositório (ex.: `docs/PBI-Scrum-Template.md`).
2. Sempre que iniciar um novo projeto, copie este arquivo, substitua `[NomeDoProjeto]` pelos valores reais e ajuste os IDs.
3. Vincule este PBI ao item de trabalho criado no Azure DevOps para o novo projeto.

**Done when:** O arquivo existe no repositório e é usado como template para novos projetos.

---

### PBI 11 — Add the workflow rules (Regras de workflow)

**User story:** As a developer, I want the PBI, commit, and PR rules in the repository, so that every agent follows them.

**Passos:**
1. Crie `docs/workflow/pbi-task-commit-pr-rules.md` com estas regras:
   - Confirme a pasta, a branch e o remote antes de qualquer operação Git.
   - Trabalhe sempre dentro de um PBI, com tarefas filhas vinculadas e a área correta.
   - Use branches `pbi/<id>-<descricao-curta>` e mensagens `PBI <id>: <descrição>`.
   - Adicione as mudanças ao stage, mas só faça commit com aprovação.
   - Pergunte antes do push e envie para todos os remotes configurados: o principal e, se houver, o espelho.
   - Pergunte antes de abrir um PR. Nunca complete (mescle) um PR.
2. Resuma as regras no `AGENTS.md` e aponte para o arquivo.

**Done when:** O agente prepara uma mudança e para antes do commit.

---

### PBI 12 — Add the PR review (Revisão de PR)

**User story:** As a developer, I want each PR reviewed locally and again on the server, so that problems are caught before the merge.

**Passos:**
1. Crie `.opencode/skills/reviewer-pr/SKILL.md`, com `name` e `description`. Ela revisa o PR aberto e comenta, mas nunca mescla.
2. Crie `.azuredevops/pull_request_template.md` (o Azure DevOps não lê `.github/`) e, se houver espelho no GitHub, `.github/PULL_REQUEST_TEMPLATE.md`, com resumo, work items, mudanças, testes e checklist.
3. No `AGENTS.md`, defina a ordem: subagente `reviewer` antes do PR, skill `reviewer-pr` depois.

**Done when:** O agente usa o revisor certo em cada etapa.

---

### PBI 13 — Add the shared context (Contexto compartilhado)

**User story:** As an agent, I want to know how this project relates to the others, so that I keep its context when the folder changes.

**O que é:** Um arquivo curto que aponta para a fonte de cada informação em vez de copiá-la.

**Passos:**
1. Crie `docs/ecosystem.md` com:
   - uma tabela de projetos: responsabilidade, pasta local e estado;
   - o que este projeto possui e o que **não** possui;
   - o fluxo entre os serviços e as portas locais;
   - o caminho do roadmap, mantido em um único repositório;
   - as decisões em aberto.
2. No `AGENTS.md`, mande ler esse arquivo antes de mudanças que afetem outro projeto.
3. Adicione o novo projeto ao `docs/ecosystem.md` dos projetos existentes.

**Done when:** Uma sessão nova, aberta só nesta pasta, explica o papel do projeto e seus limites.

---

### PBI 14 — Verify the setup (Verificação final)

**Passos:**
1. Rode `dotnet build` e `dotnet test`, e chame um endpoint da API em execução.
2. Rode `opencode debug agents` e `opencode plugin list`. O `reviewer` e o `microbots.harness` devem aparecer.
3. Rode `opencode mcp list` ou peça ao agente para ler um PBI, e confirme a conexão com o Azure DevOps.
4. Procure nomes e caminhos do projeto de origem que tenham sobrado nos arquivos copiados.
5. Registre no `docs/handoff.md` somente o que foi realmente verificado.

**Done when:** Todos os passos passam, ou a falha está registrada no handoff.

---

## Complemento

- Verificar que foi criado um metodo teste no projeto e testes unitarios no projeto de teste.
- Verificar ao final se as skills e subagentes rodaram.