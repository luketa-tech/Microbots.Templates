# Microbots.Templates

Repositório central de **templates da empresa Microbots**.  
Cada template aqui definido é lido por uma IA para gerar automaticamente a estrutura inicial de um projeto, incluindo testes unitários e os arquivos necessários do `.opencode` para criar o harness local.

---

## Objetivo

Padronizar a criação de novos projetos dentro da Microbots, garantindo que todos comecem com:

- Estrutura de pastas consistente
- Arquivos de configuração do `.opencode` (harness local)
- Testes unitários básicos
- Documentação inicial

---

## Estrutura do Repositório

```
Microbots.Templates/
├── README.md
├── templates/
│   ├── <nome-do-template>/
│   │   ├── .opencode/                # arquivos do harness local
│   │   │   ├── agents/
│   │   │   ├── commands/
│   │   │   ├── skills/
│   │   │   └── config.yaml
│   │   ├── src/                      # código inicial do projeto
│   │   ├── tests/                    # testes unitários iniciais
│   │   ├── README.md                 # documentação do template
│   │   └── template.json             # metadados do template
│   └── ...
└── docs/
    └── como-criar-template.md
```

---

## Como Usar um Template

1. Escolha o template desejado dentro de `templates/`
2. Copie o conteúdo do template para o diretório do seu novo projeto
3. A IA lerá os arquivos (especialmente `template.json` e `.opencode/`) e gerará:
   - A estrutura inicial do projeto
   - Os testes unitários
   - A configuração do harness local (`.opencode`)

---

## Como Criar um Novo Template

Dentro de `templates/`, crie uma pasta com o nome do projeto/tipo, por exemplo:

```
templates/minha-api/
├── .opencode/
│   ├── agents/
│   ├── commands/
│   ├── skills/
│   └── config.yaml
├── src/
├── tests/
├── README.md
└── template.json
```

### Exemplo de `template.json`

```json
{
  "nome": "minha-api",
  "descricao": "Template de API REST padrão Microbots",
  "versao": "1.0.0",
  "tipo": "api",
  "autor": "Microbots",
  "estrutura": [
    "src/",
    "tests/",
    ".opencode/"
  ],
  "gerarTestes": true,
  "gerarOpencodeHarness": true
}
```

### Arquivos do `.opencode`

O diretório `.opencode/` contém a configuração do harness local:

- `agents/` — definições de agentes especializados
- `commands/` — comandos customizados para a IA
- `skills/` — skills reutilizáveis
- `config.yaml` — configuração geral do harness

---

## Contribuição

1. Crie um branch a partir de `main`
2. Adicione ou atualize templates em `templates/`
3. Inclua testes unitários e arquivos `.opencode` quando aplicável
4. Abra um Pull Request

---

## Licença

Projeto interno da empresa Microbots.
