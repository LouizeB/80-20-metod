# Atlas do método 80/20

Página explicativa e animada do método 80/20 de design em código: o design entrega 80% da tela já em código, montada com o design system, e a engenharia completa os 20%.

- Atlas científico e anatômico em seis partes, figuras numeradas e regras de Gestalt.
- Modo claro (padrão) e escuro.
- Página estática: um único `index.html`, sem build.

## Rodar localmente

Abra `index.html` no navegador.

## Deploy

Importe o repositório na Vercel (framework: Other, sem build command). A raiz é servida como site estático.

## Aplicar o método

A pasta `metodo/` tem a skill de trabalho `metodo-8020`: ela ensina a IA a montar telas com os componentes do seu design system, fazer todos os estados, separar o que é da engenharia e fechar a entrega.

- `metodo/metodo-8020.skill`: pacote para Claude e Claude Code
- `metodo/metodo-8020-instrucoes.md`: tudo num arquivo, para AGENTS.md, Cursor, Copilot, ChatGPT ou Gemini
- `metodo/metodo-8020/templates/`: CONTRATO-80, HANDOFF, MAPA-DE-TELAS, LACUNAS-DS, DECISOES

`extras/atlas-skill/` guarda a skill que gera páginas no estilo deste atlas.
