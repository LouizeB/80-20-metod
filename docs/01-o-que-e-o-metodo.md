# Lição 1 · O que é o método 80/20

**Objetivo:** entender por que a mesma tela é feita duas vezes e como o 80/20 resolve isso.

---

## O problema

O design entrega um **desenho**. Para virar produto, o desenho precisa ser **traduzido** em código.

Toda tradução perde alguma coisa:

- um espaçamento diferente;
- o estado de erro que ninguém desenhou;
- um botão que parece o do design system, mas foi feito à mão.

Specs, plugins e reuniões ajudam. Mas, enquanto a entrega for uma imagem, alguém vai refazer a tela do zero.

**Resultado:** o design faz a tela inteira, a engenharia faz a tela inteira de novo, e o produto ainda sai diferente.

## A ideia

Cada tela é construída **uma vez só**. O que muda é quem faz cada parte.

| Design entrega (80%) | Engenharia completa (20%) |
|---|---|
| Tela montada com componentes do design system | Integração com APIs e dados |
| Estados: vazio, carregando, erro, sucesso | Regras de negócio |
| Navegação entre as telas | Testes |
| Textos finais | Performance |
| Variações testadas com usuários | Publicação |

Ninguém refaz o trabalho de ninguém. A engenharia recebe uma tela que já funciona e termina o que só ela sabe fazer.

> **Não é Pareto.** O nome lembra o princípio de Pareto, mas aqui os números dizem quem faz o quê na mesma tela.

## O design system no centro

O método só funciona se o design system existir **em código**: componentes publicados, tokens e documentação (por exemplo, no Storybook).

Se ele existir só como biblioteca de desenho, a tela volta a ser uma imagem, e a engenharia volta a refazer.

## Uma ideia de mercado

Brad Frost separa o **front do front-end** (como a interface aparece e se comporta) do **back do front-end** (dados e lógica). No 80/20, o design fica com a primeira parte, e a engenharia ganha tempo para a segunda.

---

## Para fixar

- [ ] Consigo explicar por que a tela é feita duas vezes hoje.
- [ ] Sei dizer três coisas que o design entrega e três que a engenharia completa.
- [ ] Sei por que o design system precisa estar em código.

**Próxima lição:** [2. A trilha em 4 passos →](./02-a-trilha-em-4-passos.md)
