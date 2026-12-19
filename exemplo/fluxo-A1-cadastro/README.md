# Exemplo · Fluxo A1, cadastro no app

Um fluxo pequeno feito no 80/20, do começo ao fim. Use como referência para o seu primeiro piloto.

> **Ilustrativo.** O design system `@seu-ds/react`, os componentes e os dados são de exemplo. Troque pelos do seu projeto.

## O que olhar, nesta ordem

| | Arquivo | O que ele mostra |
|---|---|---|
| 1 | [`MAPA-DE-TELAS.md`](./MAPA-DE-TELAS.md) | As 4 telas do fluxo com IDs e status |
| 2 | [`codigo/A1-2-seus-dados.tsx`](./codigo/A1-2-seus-dados.tsx) | Uma tela montada só com componentes do DS, com os 4 estados e as marcas `// 20%:` |
| 3 | [`fixtures/perfil.json`](./fixtures/perfil.json) | Dados de exemplo no formato da API |
| 4 | [`CONTRATO-80.md`](./CONTRATO-80.md) | A checklist preenchida da tela A1.2 |
| 5 | [`HANDOFF.md`](./HANDOFF.md) | O que o design entregou e o que a engenharia completa |
| 6 | [`LACUNAS-DS.md`](./LACUNAS-DS.md) | Um componente que faltou e como foi resolvido |
| 7 | [`DECISOES.md`](./DECISOES.md) | Uma decisão registrada com antes, explorações e escolha |

## Como este exemplo segue a trilha

1. **Design system:** só importa de `@seu-ds/react` e usa tokens.
2. **Montagem:** cada tela tem ID e navega para a próxima.
3. **Estados:** a tela A1.2 tem vazio, carregando, erro e sucesso, com textos finais.
4. **Entrega:** fixture separada, marcas `// 20%:`, checklist e handoff preenchidos.
