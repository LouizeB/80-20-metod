# Lição 3 · Instalar a skill

**Objetivo:** colocar o método 80/20 na sua ferramenta de IA.

A skill é um conjunto de instruções. Com ela, a IA segue a trilha em 4 passos, usa só o seu design system e fecha a entrega com a checklist.

## Qual arquivo usar

| Arquivo | Quando usar |
|---|---|
| [`metodo-8020.skill`](../metodo/metodo-8020.skill) | Claude (app). É um pacote com as instruções e os modelos. |
| [pasta `metodo-8020/`](../metodo/metodo-8020) | Claude Code ou qualquer agente que lê pastas de skill. |
| [`metodo-8020-instrucoes.md`](../metodo/metodo-8020-instrucoes.md) | Todas as outras ferramentas. Tem tudo num arquivo só. |

> **Dica:** a IA trabalha melhor quando consegue **ler o código** do seu projeto, com o design system instalado. Prefira ferramentas que abrem o repositório.

---

## Claude (app)

1. Baixe o [`metodo-8020.skill`](../metodo/metodo-8020.skill).
2. Adicione o arquivo na área de skills do Claude. Isso pode depender das permissões da sua organização.
3. Ligue um conector ao seu repositório ou anexe a documentação do design system.
4. Peça: *“Monte o fluxo A1 com o nosso design system seguindo o método 80/20.”*

Sem acesso a skills? Crie um projeto no Claude e cole o `metodo-8020-instrucoes.md` nas instruções.

## Claude Code

```bash
# dentro do repositório do seu produto
mkdir -p .claude/skills
cp -r caminho/para/80-20-metod/metodo/metodo-8020 .claude/skills/
```

Para valer em todos os projetos, use `~/.claude/skills/` no lugar de `.claude/skills/`.

## Cursor ou Windsurf

1. Crie um arquivo de regra do projeto, por exemplo `.cursor/rules/metodo-8020.mdc`.
2. Cole o conteúdo do [`metodo-8020-instrucoes.md`](../metodo/metodo-8020-instrucoes.md).
3. Deixe a regra para uso sob pedido, para não pesar em todas as conversas.

## GitHub Copilot

```bash
mkdir -p .github
cp caminho/para/80-20-metod/metodo/metodo-8020-instrucoes.md .github/copilot-instructions.md
```

## ChatGPT ou Gemini

1. Crie um GPT, um Gem ou um projeto com instruções próprias.
2. Cole o [`metodo-8020-instrucoes.md`](../metodo/metodo-8020-instrucoes.md) nas instruções.
3. Anexe a documentação do seu design system como conhecimento.

Sem acesso ao código, a IA não roda a tela. Confira se o resultado usa os componentes reais.

## Codex e outros agentes

```bash
cp caminho/para/80-20-metod/metodo/metodo-8020-instrucoes.md AGENTS.md
mkdir -p docs/8020
cp caminho/para/80-20-metod/metodo/metodo-8020/templates/* docs/8020/
```

Se o projeto já tem um `AGENTS.md`, cole o conteúdo no fim dele em vez de substituir.

---

## Teste se funcionou

Peça uma destas coisas:

```text
Monte o fluxo A1 (cadastro) com o nosso design system seguindo o método 80/20.
Faça todos os estados da tela A1.4: vazio, carregando, erro e sucesso.
Revise a A1.4 com a checklist do CONTRATO-80 e aponte o que falta.
Gere o HANDOFF do fluxo A1 para a engenharia.
```

A IA está seguindo o método se ela:

- [ ] procura o design system antes de montar;
- [ ] usa só componentes e tokens que existem;
- [ ] faz os quatro estados sem você pedir;
- [ ] separa os dados de exemplo e marca o que é `// 20%`;
- [ ] termina com a checklist.

**Próxima lição:** [4. Seu primeiro piloto →](./04-seu-primeiro-piloto.md)
