# Handoff 80/20 · fluxo A1, cadastro

Exemplo ilustrativo.

## O que o design entregou (80%)

| ID | Tela | Estados | Arquivo |
|---|---|---|---|
| A1.1 | Boas-vindas | sucesso | `codigo/A1-1-boas-vindas.tsx` |
| A1.2 | Seus dados | vazio, carregando, erro, sucesso | `codigo/A1-2-seus-dados.tsx` |
| A1.3 | Confirmar e-mail | carregando, erro, sucesso | `codigo/A1-3-confirmar-email.tsx` |
| A1.4 | Conta criada | sucesso | `codigo/A1-4-conta-criada.tsx` |

Neste exemplo, só a A1.2 está no repositório. As outras seguem o mesmo padrão.

## O que a engenharia completa (20%)

| ID | Integração / API | Regras de negócio | Testes |
|---|---|---|---|
| A1.2 | `GET /perfil`, `POST /contas` | E-mail já cadastrado; domínio bloqueado | Envio, erro de rede, e-mail inválido |
| A1.3 | `POST /contas/confirmar` | Código expira em 10 min | Código certo, errado e expirado |
| A1.4 | — | Registrar evento “conta_criada” | Navegação final |

## Fixtures → API

| Fixture | Endpoint esperado | Formato |
|---|---|---|
| `fixtures/perfil.json` | `GET /perfil` | `{ nome, email, telefone, aceitouTermos }` |

## Pontos marcados no código

Busque por `// 20%:` no repositório. Na A1.2 são 3 pontos:

1. Trocar a fixture por `GET /perfil`.
2. Validar o e-mail no servidor.
3. Enviar `POST /contas` e tratar erros.

## Dúvidas abertas

- O celular é obrigatório? (produto decide até sexta)
