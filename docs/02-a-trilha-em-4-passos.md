# Lição 2 · A trilha em 4 passos

**Objetivo:** saber a ordem de trabalho de uma tela no 80/20.

```mermaid
flowchart LR
  P1[1. Design system] --> P2[2. Montagem] --> P3[3. Estados] --> P4[4. Entrega]
```

Cada passo depende do anterior. Pular um passo faz o problema voltar.

---

## Passo 1 · Design system em código

**O que fazer:** descobrir o que já existe.

- Qual é o pacote do design system no projeto? (veja o `package.json`)
- Quais componentes existem? Quais tokens?
- Onde está a documentação? (Storybook, site de docs, README)

**Regra de ouro:** use só o que existe. Se faltar algo, registre em [`LACUNAS-DS.md`](../metodo/metodo-8020/templates/LACUNAS-DS.md).

## Passo 2 · Montagem

**O que fazer:** montar a tela com os componentes de produção.

- Importe do pacote do design system.
- Use tokens para cor, tipografia e espaçamento. Nada de valor fixo.
- Dê um ID para cada tela no [`MAPA-DE-TELAS.md`](../metodo/metodo-8020/templates/MAPA-DE-TELAS.md): `A` app, `W` site, `E` e-mail.

**Qualquer ferramenta serve** (kit de protótipo, Storybook, editor de código, IA), com uma condição: a tela que sai dali usa os componentes de produção do design system?

Com IA, vale o mesmo: ela só acerta quando conhece o design system. Sem esse contexto, sai uma tela bonita e genérica.

## Passo 3 · Estados

**O que fazer:** fazer a tela se comportar como o produto.

| Estado | O que mostrar |
|---|---|
| Vazio | O que vai aparecer aqui no primeiro acesso |
| Carregando | Esqueleto no lugar do conteúdo |
| Erro | Mensagem clara e um jeito de resolver |
| Sucesso | O conteúdo real |

Também:

- textos finais, sem lorem ipsum;
- navegação entre as telas do fluxo;
- acessibilidade: rótulos dos componentes, ordem de foco, contraste, uso só com teclado.

## Passo 4 · Entrega

**O que fazer:** deixar claro onde termina o design e onde começa a engenharia.

1. **Dados de exemplo separados** em arquivos de *fixture*, no formato que a API vai ter.
2. **Marcas no código** onde a engenharia entra: `// 20%: ...`
3. **Checklist** do [`CONTRATO-80.md`](../metodo/metodo-8020/templates/CONTRATO-80.md) preenchida.
4. **Handoff** no [`HANDOFF.md`](../metodo/metodo-8020/templates/HANDOFF.md).
5. **História** no [`DECISOES.md`](../metodo/metodo-8020/templates/DECISOES.md): como era, o que foi testado, o que ficou.

O código é a **fonte da verdade**. Não mantenha um arquivo de desenho em paralelo: duas fontes uma hora divergem.

---

## Veja na prática

O [exemplo do fluxo A1](../exemplo/fluxo-A1-cadastro) mostra os 4 passos prontos, com código, fixtures e modelos preenchidos.

## Para fixar

- [ ] Sei a ordem dos 4 passos.
- [ ] Sei o que é uma fixture e por que ela fica separada da tela.
- [ ] Sei onde marcar o que é da engenharia.

**Próxima lição:** [3. Instalar a skill →](./03-instalar-a-skill.md)
