# Lição 4 · Seu primeiro piloto

**Objetivo:** começar o 80/20 com um fluxo, sem mudar a operação inteira.

> Comece por um fluxo, não por decreto.

---

## Antes de começar: o que precisa existir

| | Pergunta | Se a resposta for “não” |
|---|---|---|
| 1 | O design system está em código, com componentes publicados? | Comece por publicar os componentes do fluxo piloto. |
| 2 | Há um lugar para montar telas com ele? | Kit de protótipo, Storybook ou um repositório simples servem. |
| 3 | A IA conhece o design system? | Instale a skill e dê acesso ao código ou à documentação. |
| 4 | Design e engenharia combinaram o que conta como 80%? | Use o [`CONTRATO-80.md`](../metodo/metodo-8020/templates/CONTRATO-80.md) como ponto de partida. |

## Os 5 passos do piloto

### 1. Escolha um fluxo piloto
Prefira um fluxo **pequeno** (3 a 6 telas) e com componentes **já maduros** no design system.

### 2. Defina o contrato de 80%
Sente com a engenharia e ajuste a checklist do `CONTRATO-80.md` ao seu time. Decidam juntos o que é entregue por quem.

### 3. Meça desde o primeiro dia

| Métrica | Como medir |
|---|---|
| Horas de engenharia poupadas por tela | Compare com telas parecidas feitas do jeito antigo |
| Código do design aproveitado em produção | Percentual de linhas ou componentes que ficaram |
| Divergências entre protótipo e produto | Conte as diferenças na revisão final |
| Custo de IA por tela | Uso da ferramenta dividido pelo número de telas |

Anote o “antes” para ter com o que comparar.

### 4. Converse com o time depois
Faça uma roda de conversa:

- O que funcionou?
- O que faltou na ferramenta?
- O que faltou no design system? (veja o `LACUNAS-DS.md`)

### 5. Expanda por fluxo
Leve o que aprendeu para o próximo fluxo. Um de cada vez.

---

## Armadilhas

| Armadilha | Como evitar |
|---|---|
| **80% mal feitos custam mais que 0%.** Se a estrutura vier ruim, a engenharia reescreve. | A qualidade do código é critério de entrega. |
| **Componente fora do sistema.** A vontade de criar algo “só para esta tela” volta rápido. | Registre no `LACUNAS-DS.md` e use a alternativa mais próxima. |
| **Curva de aprendizado.** Designers precisam de formação e de tempo. | Trate como mudança de modelo de trabalho, não troca de ferramenta. |
| **Ferramenta como objetivo.** | O objetivo é parar de construir duas vezes. |

---

## Para fixar

- [ ] Escolhi um fluxo de 3 a 6 telas.
- [ ] Combinei o contrato de 80% com a engenharia.
- [ ] Anotei as métricas de “antes”.

**Próxima lição:** [5. Perguntas frequentes →](./05-perguntas-frequentes.md)
