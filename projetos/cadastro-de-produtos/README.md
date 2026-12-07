# Cadastro de Produtos

Aplicação de estudo para cadastro de produtos, com API Express, persistência PostgreSQL, autenticação e interface HTML/CSS/JavaScript. A estrutura inclui adaptadores para deploy na Vercel.

## Estrutura

| Pasta | Responsabilidade |
| --- | --- |
| `BACKEND/` | API, autenticação, conexão com o banco, migrações e testes. |
| `FRONTEND/` | Interface, tela de login, estilos e recursos visuais. |
| `api/` | Entradas para a configuração de deploy. |

## Executar

Requisitos: Node.js 24 e uma base PostgreSQL de testes.

```sh
npm ci
```

Copie `BACKEND/.env.example` para `BACKEND/.env` e preencha as variáveis necessárias. A conexão de banco e as chaves de serviços pertencem ao seu ambiente. Siga o [guia do backend](BACKEND/README.md) para a migração e a criação do administrador.

```sh
npm test
npm start
```

## Deploy

Ao conectar este monorepositório à Vercel, configure **Root Directory** como `projetos/cadastro-de-produtos`. As variáveis de ambiente devem ser configuradas no provedor. A consolidação não altera nem cria um deployment.

As etapas anteriores do projeto estão em [cadastro-produtos-versoes](../../formacao-tecnica/backend/cadastro-produtos-versoes/).
