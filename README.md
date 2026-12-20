# Método 80/20 · design em código

**Construir cada tela uma vez só.**
O design entrega 80% da tela já em código, montada com o design system. A engenharia faz os 20% que só ela sabe fazer.

**[▶ Ver a página explicativa animada](https://raw.githack.com/LouizeB/80-20-metod/main/index.html)** · [Aprender em 5 lições](./docs) · [Instalar a skill](./docs/03-instalar-a-skill.md) · [Ver um exemplo pronto](./exemplo/fluxo-A1-cadastro)

---

## Em 30 segundos

Hoje, quase sempre, a mesma tela é feita duas vezes:

```mermaid
flowchart LR
  D[Design desenha a tela] -->|spec, inspeção, reunião| E[Engenharia refaz a tela em código]
  E --> X[Resultado diferente do pensado]
```

Com o 80/20, a tela é feita uma vez e completada:

```mermaid
flowchart LR
  DS[(Design system em código)] --> D[Design monta a tela com componentes reais: 80%]
  D --> E[Engenharia liga dados, regras, testes e publica: 20%]
  E --> P[Mesma tela em produção]
```

| Design entrega (80%) | Engenharia completa (20%) |
|---|---|
| Tela montada com componentes do design system | Integração com APIs e dados |
| Todos os estados: vazio, carregando, erro, sucesso | Regras de negócio |
| Navegação entre as telas | Testes |
| Textos finais | Performance |
| Acessibilidade que vem dos componentes | Publicação |

> O nome não tem relação com o princípio de Pareto. Os números dizem **quem faz o quê** na mesma tela.

---

## Comece por aqui

Escolha o seu caso:

| Você é… | Comece lendo | Depois faça |
|---|---|---|
| **Designer** | [1. O que é o método](./docs/01-o-que-e-o-metodo.md) | [Instale a skill](./docs/03-instalar-a-skill.md) e peça sua primeira tela |
| **Engenharia** | [2. A trilha em 4 passos](./docs/02-a-trilha-em-4-passos.md) | Leia o [exemplo de handoff](./exemplo/fluxo-A1-cadastro/HANDOFF.md) |
| **Liderança / produto** | [4. Seu primeiro piloto](./docs/04-seu-primeiro-piloto.md) | Escolha um fluxo e defina as métricas |
| **Curioso** | [A página animada](https://raw.githack.com/LouizeB/80-20-metod/main/index.html) | [Perguntas frequentes](./docs/05-perguntas-frequentes.md) |

---

## Instale em 5 minutos

A skill ensina sua ferramenta de IA a trabalhar no 80/20. Escolha o formato:

| Ferramenta | Arquivo | Onde colocar |
|---|---|---|
| Claude (app) | [`metodo-8020.skill`](./metodo/metodo-8020.skill) | Área de skills do Claude |
| Claude Code | pasta [`metodo/metodo-8020/`](./metodo/metodo-8020) | `.claude/skills/` do repositório do produto |
| Cursor, Windsurf | [`metodo-8020-instrucoes.md`](./metodo/metodo-8020-instrucoes.md) | Regra do projeto (`.cursor/rules/`) |
| GitHub Copilot | [`metodo-8020-instrucoes.md`](./metodo/metodo-8020-instrucoes.md) | `.github/copilot-instructions.md` |
| ChatGPT, Gemini | [`metodo-8020-instrucoes.md`](./metodo/metodo-8020-instrucoes.md) | Instruções de um GPT, Gem ou projeto |
| Codex e outros agentes | [`metodo-8020-instrucoes.md`](./metodo/metodo-8020-instrucoes.md) | `AGENTS.md` na raiz do repositório |

Passo a passo de cada uma: [docs/03-instalar-a-skill.md](./docs/03-instalar-a-skill.md).

Depois de instalar, experimente:

```text
Monte o fluxo A1 (cadastro) com o nosso design system seguindo o método 80/20.
```

---

## O que tem neste repositório

```text
80-20-metod/
├── README.md                  ← você está aqui
├── index.html                 ← página explicativa animada (abra no navegador)
│
├── docs/                      ← curso curto, uma lição por arquivo
│   ├── 01-o-que-e-o-metodo.md
│   ├── 02-a-trilha-em-4-passos.md
│   ├── 03-instalar-a-skill.md
│   ├── 04-seu-primeiro-piloto.md
│   ├── 05-perguntas-frequentes.md
│   └── glossario.md
│
├── metodo/                    ← a skill de trabalho (o que você instala)
│   ├── metodo-8020.skill          pacote para Claude
│   ├── metodo-8020-instrucoes.md  tudo num arquivo, para qualquer IA
│   └── metodo-8020/
│       ├── SKILL.md               instruções que a IA segue
│       └── templates/             os 5 modelos de trabalho
│
├── exemplo/                   ← um fluxo de cadastro feito no 80/20
│   └── fluxo-A1-cadastro/
│
└── extras/atlas-skill/        ← skill que gera páginas como a index.html
```

### Os 5 modelos de trabalho

| Modelo | Para que serve | Quem usa |
|---|---|---|
| [`MAPA-DE-TELAS.md`](./metodo/metodo-8020/templates/MAPA-DE-TELAS.md) | Dar um ID a cada tela (A app, W site, E e-mail) | Todos |
| [`CONTRATO-80.md`](./metodo/metodo-8020/templates/CONTRATO-80.md) | Checklist: a tela só conta como entregue se passar | Design |
| [`HANDOFF.md`](./metodo/metodo-8020/templates/HANDOFF.md) | O que o design entregou e o que falta para a engenharia | Design → engenharia |
| [`LACUNAS-DS.md`](./metodo/metodo-8020/templates/LACUNAS-DS.md) | O que faltou no design system, sem criar componente por fora | Design → time do DS |
| [`DECISOES.md`](./metodo/metodo-8020/templates/DECISOES.md) | Como era, o que foi testado e o que ficou | Todos |

---

## Ver a página

- **Online:** https://raw.githack.com/LouizeB/80-20-metod/main/index.html
- **No computador:** baixe o repositório e abra `index.html` no navegador.
- **Publicar:** importe o repositório na Vercel (framework “Other”, sem comando de build). A raiz é servida como site estático.

---

## Status

O método está em teste com o time. Os exemplos são ilustrativos.
Licença: ainda não definida.

Baseado no artigo *“Construir uma vez: o método 80/20 para design em código”*, de Louize Bueno de Moura.
