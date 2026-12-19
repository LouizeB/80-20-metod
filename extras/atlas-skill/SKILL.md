---
name: atlas-cientifico-animado
description: Transforma um método, artigo ou processo em uma página explicativa animada no estilo de atlas científico e anatômico (pranchas numeradas, desenhos de linha, Gestalt, modo claro/escuro). Use quando pedirem página explicativa animada, atlas, explainer visual ou "estilo mapa anatômico/científico".
---

# Atlas científico animado

Página HTML única, sem build, que explica um método como um atlas: capítulos, pranchas numeradas e figuras SVG animadas em loop. Referência pronta: `assets/exemplo-metodo-8020.html` (atlas do método 80/20). Leia o exemplo antes de construir e reaproveite o CSS, o JS e os padrões de figura.

## Fluxo

1. **Reunir o conteúdo.** Leia o artigo ou texto-fonte (projeto, docs, conversas anteriores). Extraia: tese em 1 frase, problema, mecanismo, partes, papéis, riscos, primeiros passos. Não invente números, depoimentos nem resultados; dados de exemplo levam a marca "ilustrativo".
2. **Planejar capítulos.** De 5 a 7 partes, com 3 pranchas cada (ou 1 larga + 1). Estrutura padrão:
   - como ler este atlas (regras de Gestalt usadas)
   - parte 1 o problema · parte 2 o método · parte 3 a base/estrutura · parte 4 na prática · parte 5 pessoas · parte 6 adoção
3. **Abrir com a fig. 0.** Um diagrama-síntese em perspectiva: eixos com "+", ponto de origem rotulado, planos que crescem em profundidade, linhas de projeção tracejadas, rótulo "título:" + descrição curta acima de cada plano.
4. **Escrever cada prancha** nesta ordem fixa (hierarquia):
   `fig. N.N` → título (mono, 20px) → subtítulo em inglês → explicação (1 a 2 frases, sans 15px) → figura SVG → nota **"Repare:"** dizendo onde olhar.
5. **Animar** cada figura com uma ideia de movimento ligada ao conteúdo (ver catálogo).
6. **Verificar**: renderizar com Playwright em 1320px e 390px, nos dois temas, checar erros de console, rótulos cortados ou sobrepostos e largura sem rolagem horizontal (só a fig. 0 rola no celular).
7. **Entregar** como artefato; se pedirem, enviar para um repositório (index.html + README) e Vercel como site estático (framework "Other", sem build).

## Estética

- **Tipografia:** IBM Plex Mono para títulos, rótulos e legendas; IBM Plex Sans para texto corrido (legibilidade). Título da página em minúsculas com cursor `_` piscando.
- **Desenho:** linhas de tinta finas, formas neutras em cinza (`--bone`, `--st`) como fundo; cor só no que importa. Rótulos com linha de chamada (`.lb` + `.en` em inglês menor).
- **Cores por categoria (sempre as mesmas):** terracota `#c96a5c`, ocre `#d9b45a`, verde `#8bbf6a`, lilás `#c58cc4`, azul `#5b6fd6`. Defina o significado de cada uma na legenda do topo e mantenha em todas as figuras.
- **Temas:** claro padrão, botão "Modo escuro" que grava em `localStorage`; todas as cores via variáveis CSS com versão `[data-theme=dark]`. Nada de `#fff`/`#333` fixo dentro de SVG, exceto texto sobre círculo colorido.

## Gestalt e espaçamento

- **Semelhança:** cada cor = uma categoria, em todo o atlas.
- **Proximidade:** escala de 8px. Dentro da prancha 4–16px; entre pranchas 24px; entre capítulos 64px.
- **Região comum:** cada capítulo numa faixa `--band` com cantos arredondados; pranchas brancas dentro.
- **Continuidade:** setas, linhas e passos ligados guiam a sequência.
- **Figura e fundo:** cinza para contexto, cor para o foco.
- **Hierarquia:** cabeçalho de capítulo em 2 colunas (número + título | parágrafo), com linha de 1.5px embaixo.
- Grade de 3 colunas (2 em ≤1100px, 1 em ≤720px), `align-items:start` para não sobrar espaço vazio dentro das pranchas; a nota "Repare" vem logo após a figura, nunca empurrada para o fundo.

## Catálogo de animações (SVG + CSS)

- **Sequência em loop** (`seq()` do exemplo): elementos com `data-s="n"` ganham `.on` em ordem, só quando visíveis (IntersectionObserver). Use com `.fx` (fade) e `.dw` (traço desenhando).
- **Esteira com perdas:** itens deslizando (`mv`) e alguns caindo no meio (`lost`).
- **Fluxo de dados:** `stroke-dasharray` correndo (`flow`).
- **Barra que cresce** (`grow`), **anel pulsando** (`ring`), **forma instável** (`wob`), **peça flutuando** (`float`), **esqueleto carregando** (`pulse`), **cursor** (`blink`).
- **Interativas:** camadas isométricas liga/desliga (vista explodida); player de estados com pausar e velocidade 0,5x/1x/2x; árvore de IDs com destaque.
- Sempre: `@media (prefers-reduced-motion:reduce)` desliga animações e `seq()` mostra o estado final.

## Armadilhas

- Rótulos longos em SVG estouram: abrevie, quebre com `|` em `<tspan>` ou reduza para 10px naquela figura.
- Marcadores (`marker`) definidos em um SVG valem na página toda; defina uma vez.
- Script único no fim do `<body>`, dentro de `{ }`; rode `node --check` no JS extraído.
- Não use nomes internos da empresa em versões públicas, salvo pedido.
