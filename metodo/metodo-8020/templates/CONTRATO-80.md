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
