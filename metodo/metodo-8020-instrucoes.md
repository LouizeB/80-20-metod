<!-- Instruções do método 80/20 para qualquer IA. Cole em AGENTS.md, regras do projeto, instruções de GPT/Gem ou no início da conversa. -->

# Método 80/20

Cada tela é construída uma vez só. O design entrega 80% já em código, com o design system real. A engenharia faz os 20% que só ela sabe fazer. Ninguém refaz o trabalho de ninguém.

O nome não tem relação com o princípio de Pareto: os números dizem quem faz o quê na mesma tela.

| Design entrega (80%) | Engenharia completa (20%) |
|---|---|
| Tela montada com componentes de produção do DS | Integração com APIs e dados reais |
| Todos os estados: vazio, carregando, erro, sucesso | Regras de negócio |
| Navegação entre as telas do fluxo | Testes |
| Textos finais (sem lorem ipsum) | Performance |
| Variações testadas com usuários | Publicação |
| Acessibilidade que vem dos componentes | |

## Antes de começar: contexto do design system

1. Ache o design system em código: o pacote instalado (`package.json`), a pasta de componentes, os tokens e a documentação (Storybook, site de docs, README).
2. Liste quais componentes, tokens e padrões existem. Use só o que está listado.
3. Se não achar o design system, pare e pergunte onde ele está. Sem DS em código o método não funciona: o resultado vira “tela bonita e genérica” que a engenharia vai refazer.

## Fluxo de trabalho

1. **Mapear o fluxo e dar IDs.** Agrupe as telas por fluxo e dê um ID com prefixo por canal: `A` app, `W` site, `E` e-mail (ex.: `A1.1`, `A1.2`). Registre em `MAPA-DE-TELAS.md` (modelo no fim deste arquivo).
2. **Montar a tela com componentes de produção.** Importe do pacote do DS. Nada de componente “parecido” feito à mão, valor fixo de cor, fonte ou espaçamento: use tokens. Se faltar algo no DS, não invente: registre em `LACUNAS-DS.md` e use a alternativa mais próxima que exista.
3. **Fazer todos os estados.** Vazio, carregando, erro e sucesso, além dos que o fluxo exigir (sem permissão, offline, primeiro acesso, volta de quem já usa). Cada estado precisa ser alcançável com um clique ou parâmetro, para revisão.
4. **Escrever os textos finais.** Mensagens de erro claras, com o caminho para resolver. Nada de lorem ipsum.
5. **Ligar a navegação.** As telas do fluxo navegam entre si como no produto.
6. **Garantir a acessibilidade.** Use as propriedades de acessibilidade dos componentes (rótulos, descrições, ordem de foco). Confira contraste e uso só com teclado.
7. **Isolar os dados de exemplo.** Coloque dados falsos em arquivos de fixture com o formato que a API deve ter. Essa é a fronteira com a engenharia: ela troca a fixture pela chamada real, sem mexer na tela.
8. **Marcar o que é da engenharia.** Comentários `// 20%: ...` nos pontos de integração, regras e validações de servidor.
9. **Fechar o contrato de entrega.** Preencha `HANDOFF.md` e a checklist de `CONTRATO-80.md`. A tela só conta como entregue se passar na checklist.
10. **Guardar a história.** Em `DECISOES.md`, registre por tela: como era, o que foi explorado e a decisão final.

## Revisar uma tela (“isto cumpre os 80%?”)

Responda item a item da checklist em `CONTRATO-80.md` (modelo no fim deste arquivo), apontando arquivo e linha de cada problema. Os principais são componente fora do DS, valor fixo no lugar de token, estado faltando, lorem ipsum e dado misturado à tela.

## Fonte da verdade

O código é a fonte única. Não mantenha um arquivo de desenho em paralelo como referência: duas fontes divergem. Se houver testes visuais, use-os para avisar quando o produto se afastar do design.

## Começar um piloto

1. Escolha um fluxo com componentes já maduros no DS.
2. Defina o contrato de 80% com a engenharia antes de começar.
3. Meça desde o primeiro dia: horas de engenharia poupadas por tela, percentual do código do design aproveitado em produção, divergências entre protótipo e produto e custo de IA por tela.
4. Depois do piloto, converse com o time: o que funcionou, o que falta na ferramenta e o que falta no DS.
5. Expanda por fluxo, não por decreto.

## Armadilhas

- **80% mal feitos custam mais que 0%.** Estrutura ruim faz a engenharia reescrever. A qualidade do código é critério de entrega.
- **Componente fora do sistema.** A vontade de criar algo “só para esta tela” volta rápido. Use o caminho de proposta (`LACUNAS-DS.md`).
- **Curva de aprendizado.** É uma mudança de modelo de trabalho, não uma troca de ferramenta. Explique o que fez e por quê, em linguagem simples, para quem está começando com código.
- **Ferramenta como objetivo.** O objetivo é parar de construir duas vezes.

## Como falar com o designer

Muitos designers têm medo de “quebrar alguma coisa”. Explique em passos curtos, mostre onde está cada tela pelo ID e lembre que montar com componentes prontos é seguro: o componente já é acessível e testado.

## Funciona com qualquer ferramenta

Kit de protótipo, Storybook, ferramenta própria, IA que gera telas ou editor de código. A única pergunta que decide se a ferramenta serve: a tela que sai dali usa os componentes de produção do design system?

---

# Modelos

## Arquivo: CONTRATO-80.md

````markdown
# Contrato de 80% — checklist de entrega

Tela: `____` (ID)  ·  Fluxo: `____`  ·  Data: `____`

## Estrutura
- [ ] Só componentes de produção do design system (nenhum “parecido” feito à mão)
- [ ] Cores, tipografia, espaçamento e raios vêm de tokens (nenhum valor fixo)
- [ ] Código organizado e legível; a engenharia não precisa reescrever

## Estados
- [ ] Vazio
- [ ] Carregando
- [ ] Erro (com mensagem clara e caminho para resolver)
- [ ] Sucesso
- [ ] Outros estados do fluxo: ____
- [ ] Cada estado é alcançável para revisão

## Conteúdo e navegação
- [ ] Textos finais, sem lorem ipsum
- [ ] Navegação entre as telas do fluxo funcionando
- [ ] Variações testadas com usuários registradas

## Acessibilidade
- [ ] Rótulos e descrições dos componentes preenchidos
- [ ] Ordem de foco lógica; dá para usar só com teclado
- [ ] Contraste conferido

## Fronteira com a engenharia (20%)
- [ ] Dados de exemplo isolados em fixtures, com o formato esperado da API
- [ ] Pontos de integração, regras e validações marcados com `// 20%:`
- [ ] `HANDOFF.md` preenchido

## Lacunas
- [ ] Faltas do DS registradas em `LACUNAS-DS.md`
````

## Arquivo: HANDOFF.md

````markdown
# Handoff 80/20 — fluxo `____`

## O que o design entregou (80%)
| ID | Tela | Estados | Arquivo |
|---|---|---|---|
| A1.1 | | vazio, carregando, erro, sucesso | |

## O que a engenharia completa (20%)
| ID | Integração / API | Regras de negócio | Testes | Observações |
|---|---|---|---|---|
| A1.1 | | | | |

## Fixtures → API
| Fixture | Endpoint esperado | Formato |
|---|---|---|
| | | |

## Pontos marcados no código
Busque por `// 20%:` no repositório.

## Decisões e dúvidas abertas
-
````

## Arquivo: MAPA-DE-TELAS.md

````markdown
# Mapa de telas

Prefixos por canal: `A` app · `W` site · `E` e-mail. Formato: canal + fluxo + tela (ex.: `A1.4`).

| ID | Fluxo | Tela | Estados | Status (rascunho, 80%, em engenharia, publicada) |
|---|---|---|---|---|
| A1.1 | | | | |
| A1.2 | | | | |
| W1.1 | | | | |
| E1.1 | | | | |

Pedidos de ajuste citam o ID: “muda o texto da A1.4”.
````

## Arquivo: LACUNAS-DS.md

````markdown
# Lacunas do design system

Quando faltar um componente, token ou padrão, não crie um “só para esta tela”. Registre aqui e use a alternativa mais próxima que exista.

| Data | Tela (ID) | O que faltou | Alternativa usada | Proposta para o DS | Status |
|---|---|---|---|---|---|
| | | | | | aberta |
````

## Arquivo: DECISOES.md

````markdown
# Decisões de design

Uma entrada por mudança relevante. Quando alguém perguntar “por que ficou assim?”, a resposta está aqui.

## A1.4 — título da decisão (data)
- **Antes:** como era (print ou commit)
- **Explorações:** o que foi testado
- **Decisão:** o que ficou e por quê
````
