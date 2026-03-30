# Documentação de Arquitetura

Decisões arquiteturais Mini CRM.

## Decisões Principais

1. **Foco em Containers (Docker-first)**
   A aplicação foi dividida em duas pastas isoladas (`apps/backend` e `apps/frontend`) que gerenciam suas próprias dependências de forma local, abolindo ferramentas complexas de repositórios (como Turborepo ou pnpm-workspaces). O **Docker/Docker Compose** age como único orquestrador e integrador de ambiente, minimizando os gargalos de Setup.

2. **Frontend Simplificado (React + Vite SPA)**
   **React via Vite (SPA)** com controle de estado local e cache remoto foi adotado usando o `@tanstack/react-query`

3. **Backend Modular (Fastify + Prisma)**
   O backend está estruturado com base em controladoras de rotas usando o `Fastify`. O `Prisma` como ORM junto com `Zod` para validação de parâmetros.

4. **Máquina de Estados de Atendimento Integrada e Protegida**
   A validação do fluxo do modelo `Appointment` (`AGUARDANDO → EM_ATENDIMENTO → FINALIZADO`) a arquitetura está preparada para extrair isso para events se no futuro houverem filas
