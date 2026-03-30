# Mini CRM

📖 **Leia a documentação completa da arquitetura: [docs/README.md](./docs/README.md)**

Uma aplicação de para gerenciamento simplificado (Mini CRM)

## Funcionalidades

- Cadastro de Pacientes (Nome, Telefone)
- Cadastro de Atendimentos
- Painel para Listagem e progressão de Atendimentos (`AGUARDANDO -> EM_ATENDIMENTO -> FINALIZADO`)

---

## Estrutura Atual

Adotamos uma abordagem *Docker-First* focada em isolar os ambientes, simplificada em dois principais sistemas, substituindo lógicas acopladas de monorepo:

- `/apps/backend`: API via Fastify, Prisma (PostgreSQL), Zod.
- `/apps/frontend`: SPA utilizando React, Vite, TailwindCSS (v3) e @tanstack/react-query.
- `/docs`: Registro de decisões técnicas.

📖 **Leia a documentação completa da arquitetura: [docs/README.md](./docs/README.md)**

---

## Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados.

### Rodando o Projeto do Zero

Na raiz do projeto, execute:

```bash
docker-compose up --build
```

Isso iniciará:

1. O Banco de Dados Postgres (`localhost:5432`)
2. A API do Backend (`http://localhost:3333`)
3. O Frontend `http://localhost:3000`

> O Backend é configurado para rodar as migrations (`npx prisma migrate deploy`) no start automaticamente ao inicializar o docker-compose.

### Executando Testes de Integração Backend

A API possui testes e para testar localmente:

1. Tenha o `node` instalado.
2. Na aba de terminal, acesse o backend `cd apps/backend`
3. Instale as dependências com `npm install`
4. Execute os testes com `npm test`

---
