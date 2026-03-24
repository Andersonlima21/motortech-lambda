# MotorTech Lambda — Autenticação via CPF

> Function Serverless (AWS Lambda) para autenticação de clientes via CPF no sistema MotorTech.

## Arquitetura

```
Cliente → API Gateway → Lambda → RDS MySQL → JWT Token
```

```mermaid
sequenceDiagram
    participant C as Cliente
    participant AG as API Gateway
    participant L as Lambda
    participant DB as RDS MySQL

    C->>AG: POST /api/auth/cpf { cpf: "12345678901" }
    AG->>L: Invoke Lambda
    L->>L: Validar formato CPF
    L->>DB: SELECT FROM cliente WHERE cpf_cnpj = ?
    DB-->>L: Dados do cliente
    L->>L: Gerar JWT (HS256)
    L-->>AG: { access_token, token_type, expires_in }
    AG-->>C: 200 OK
```

## Tecnologias

- **Node.js 20** (runtime AWS Lambda)
- **jsonwebtoken** — Geração de tokens JWT (HS256)
- **mysql2** — Conexão com RDS MySQL
- **Jest** — Testes automatizados

## Variáveis de Ambiente

| Variável | Descrição |
|----------|-----------|
| `DB_HOST` | Endpoint do RDS MySQL |
| `DB_PORT` | Porta do MySQL (default: 3306) |
| `DB_DATABASE` | Nome do banco (default: motortech) |
| `DB_USERNAME` | Usuário do banco |
| `DB_PASSWORD` | Senha do banco |
| `JWT_SECRET` | Chave secreta compartilhada com a API Laravel |
| `JWT_TTL` | Tempo de vida do token em minutos (default: 60) |
| `APP_URL` | URL da aplicação (usado como issuer no JWT) |

## Execução Local

### Pré-requisitos
- Node.js 20+
- npm

### Instalar dependências
```bash
npm install
```

### Rodar testes
```bash
npm test
```

### Empacotar para deploy
```bash
npm run package
```

## CI/CD (GitHub Actions)

| Workflow | Trigger | Ação |
|----------|---------|------|
| `ci.yml` | PR para main | Lint + Testes |
| `deploy-hml.yml` | Push em homologation | Deploy Lambda (HML) |
| `deploy-prod.yml` | Push em production | Deploy Lambda (PROD) |

## Request/Response

### Request
```json
POST /api/auth/cpf
Content-Type: application/json

{
  "cpf": "529.982.247-25"
}
```

### Response (200)
```json
{
  "success": true,
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "expires_in": 3600,
  "cliente": {
    "id": 1,
    "nome": "João Silva"
  }
}
```

### Errors
- `400` — CPF inválido ou não informado
- `404` — Cliente não encontrado
- `500` — Erro interno
