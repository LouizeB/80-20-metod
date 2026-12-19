# Lição 5 · Perguntas frequentes

### Eu sou designer e não sei programar. Consigo?
Sim. No 80/20 você não escreve componentes: você **usa** os que já existem. Eles já são acessíveis e testados. Comece com uma tela, peça ajuda à IA e peça que ela explique cada passo.

### E se eu quebrar alguma coisa?
O trabalho fica num protótipo ou numa branch, não em produção. O risco é pequeno. A engenharia revisa antes de publicar.

### Por que “80/20”? É o princípio de Pareto?
Não. Os números dizem quem faz o quê na mesma tela: 80% design, 20% engenharia.

### Preciso abandonar o Figma (ou outra ferramenta de desenho)?
Não é esse o objetivo. Sair de uma ferramenta visual pode ser consequência, mas o objetivo é parar de construir duas vezes. Só evite manter o desenho como **segunda fonte da verdade**.

### Qual ferramenta devo usar?
Qualquer uma que monte telas com os componentes de produção do seu design system. Essa é a única condição.

### E se faltar um componente no design system?
Não crie um “só para esta tela”. Registre no [`LACUNAS-DS.md`](../metodo/metodo-8020/templates/LACUNAS-DS.md), use a alternativa mais próxima e leve a proposta ao time do design system.

### O que exatamente a engenharia recebe?
Uma tela que já funciona, com todos os estados, dados de exemplo separados em fixtures e marcas `// 20%:` onde entram APIs, regras e validações. Mais o [`HANDOFF.md`](../metodo/metodo-8020/templates/HANDOFF.md). Veja o [exemplo](../exemplo/fluxo-A1-cadastro/HANDOFF.md).

### Como peço ajustes?
Pelo ID da tela: *“muda o texto da A1.4”*. Fica claro para o time e para a IA.

### Funciona sem IA?
Sim. A IA acelera a montagem, mas o método é sobre **quem faz o quê** e **com quais peças**.

### Como sei se está dando certo?
Pelas métricas do piloto: horas de engenharia poupadas, código aproveitado, divergências e custo de IA por tela. Veja a [lição 4](./04-seu-primeiro-piloto.md).

---

**Voltar ao início:** [README](../README.md)
