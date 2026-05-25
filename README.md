# Concessionaria Premium

Plataforma completa para gestao de concessionaria com duas experiencias:

- Vitrine publica premium para clientes.
- Painel administrativo para dono e vendedores.

## Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Recharts.
- Backend: Spring Boot, Spring Security, JWT, Spring Data JPA, Flyway.
- Banco: MySQL.

## Estrutura

```txt
backend/   API REST Spring Boot
frontend/  Aplicacao React
```

## Banco de dados

Opcao com Docker:

```bash
docker compose up -d
```

Opcao manual:

```sql
CREATE DATABASE concessionaria CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Configure usuario e senha em `backend/src/main/resources/application.yml`.

## Credenciais iniciais

O backend cria automaticamente um usuario administrador:

- Email: `admin@luxmotors.com`
- Senha: `admin123`

## Rodando

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

URLs principais:

- Vitrine: `http://localhost:5173`
- Estoque: `http://localhost:5173/estoque`
- Login admin: `http://localhost:5173/admin/login`
- API: `http://localhost:8080/api`
- Swagger: `http://localhost:8080/swagger-ui/index.html`

## Funcionalidades implementadas

- Vitrine premium com hero, busca, destaques, diferenciais e cards animados.
- Estoque publico com filtros por marca, modelo, tipo, preco, ano, KM, cor e ordenacao.
- Detalhe do veiculo com galeria, ficha tecnica, comparativo FIPE e formulario de proposta.
- Login administrativo com JWT no backend.
- Painel admin com KPIs, grafico de vendas por mes e estoque por marca.
- CRUD de estoque com status, custos extras e multiplas URLs de imagens.
- Fluxo de venda com cliente, pagamento, lucro real e baixa do veiculo.
- Leads/propostas com status de atendimento.
- Integracao FIPE no backend.

## Observacoes

O frontend possui dados de demonstracao para a vitrine continuar visivel quando a API estiver desligada. O login `admin@luxmotors.com` / `admin123` tambem abre um modo preview do painel se o backend nao responder; com o backend ativo, ele usa o JWT real emitido pela API.
