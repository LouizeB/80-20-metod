// A1.2 · Seus dados — fluxo A1, cadastro
// Exemplo ilustrativo do método 80/20.
// O design entrega esta tela pronta (80%). A engenharia completa os pontos marcados com "// 20%:".

import { useState } from "react";

// 1. Só componentes de produção do design system. Nada feito à mão.
import {
  Screen,
  Title,
  Text,
  TextField,
  Button,
  Skeleton,
  EmptyState,
  ErrorState,
} from "@seu-ds/react";

// 2. Dados de exemplo separados da tela, no formato da API.
import perfilExemplo from "../fixtures/perfil.json";

type Estado = "vazio" | "carregando" | "erro" | "sucesso";

type Perfil = {
  nome: string;
  email: string;
  telefone: string;
  aceitouTermos: boolean;
};

// 3. O estado vem por parâmetro para facilitar a revisão: ?estado=erro
const estadoInicial = (new URLSearchParams(window.location.search).get("estado") as Estado) || "sucesso";

export default function A1_2_SeusDados({ irPara }: { irPara: (id: string) => void }) {
  const [estado, setEstado] = useState<Estado>(estadoInicial);
  const [perfil, setPerfil] = useState<Perfil>(perfilExemplo);
  const emailInvalido = perfil.email !== "" && !perfil.email.includes("@");

  // 20%: trocar a fixture por GET /perfil e tratar falha de rede (status "erro").

  if (estado === "carregando") {
    return (
      <Screen id="A1.2">
        <Skeleton variant="title" />
        <Skeleton variant="field" count={3} />
      </Screen>
    );
  }

  if (estado === "erro") {
    return (
      <Screen id="A1.2">
        <ErrorState
          title="Não deu para carregar seus dados"
          description="Confira sua conexão e tente de novo."
          actionLabel="Tentar de novo"
          onAction={() => setEstado("carregando")}
        />
      </Screen>
    );
  }

  if (estado === "vazio") {
    return (
      <Screen id="A1.2">
        <EmptyState
          title="Vamos começar pelo seu nome"
          description="Leva menos de um minuto. Você pode mudar tudo depois."
          actionLabel="Começar"
          onAction={() => setEstado("sucesso")}
        />
      </Screen>
    );
  }

  return (
    <Screen id="A1.2">
      <Title level={1}>Seus dados</Title>
      <Text tone="subtle">Usamos estes dados para criar sua conta.</Text>

      {/* 4. Acessibilidade vem do componente: rótulo, descrição de erro, foco. */}
      <TextField
        label="Nome completo"
        value={perfil.nome}
        onChange={(nome) => setPerfil({ ...perfil, nome })}
        autoComplete="name"
      />

      <TextField
        label="E-mail"
        type="email"
        value={perfil.email}
        onChange={(email) => setPerfil({ ...perfil, email })}
        error={emailInvalido ? "Falta o @. Exemplo: nome@email.com" : undefined}
        autoComplete="email"
      />
      {/* 20%: validar o e-mail no servidor (já cadastrado, domínio bloqueado). */}

      <TextField
        label="Celular"
        type="tel"
        value={perfil.telefone}
        onChange={(telefone) => setPerfil({ ...perfil, telefone })}
        autoComplete="tel"
      />

      <Button
        variant="primary"
        disabled={!perfil.nome || emailInvalido}
        onClick={() => {
          // 20%: enviar POST /contas com o perfil e tratar erros do servidor.
          irPara("A1.3");
        }}
      >
        Continuar
      </Button>
    </Screen>
  );
}
