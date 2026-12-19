# Contrato de 80% · checklist de entrega

Tela: `A1.2` · Fluxo: `A1 cadastro` · Exemplo ilustrativo

## Estrutura
- [x] Só componentes de produção do design system (`@seu-ds/react`)
- [x] Cores, tipografia e espaçamento vêm dos componentes e tokens
- [x] Código organizado: um arquivo por tela, estados separados

## Estados
- [x] Vazio — “Vamos começar pelo seu nome”
- [x] Carregando — esqueleto de título e campos
- [x] Erro — “Não deu para carregar seus dados” + Tentar de novo
- [x] Sucesso — formulário preenchido
- [x] Cada estado é alcançável com `?estado=vazio|carregando|erro|sucesso`

## Conteúdo e navegação
- [x] Textos finais, sem lorem ipsum
- [x] “Continuar” leva para a A1.3
- [ ] Variações testadas com usuários — teste marcado para a próxima semana

## Acessibilidade
- [x] Todos os campos têm `label`; o erro usa a propriedade `error` do componente
- [x] `autoComplete` nos campos de nome, e-mail e celular
- [x] Ordem de foco segue a ordem visual
- [x] Contraste herdado dos tokens

## Fronteira com a engenharia (20%)
- [x] Dados em `fixtures/perfil.json`, no formato de `GET /perfil`
- [x] 3 marcas `// 20%:` no código
- [x] `HANDOFF.md` preenchido

## Lacunas
- [x] Faltou máscara de celular no `TextField` → registrado em `LACUNAS-DS.md`

**Resultado:** entregue com uma pendência (teste com usuários).
