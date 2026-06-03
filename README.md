# 🩺 MediSync - Sistema de Agendamento Médico

Projeto desenvolvido como parte do **Projeto Integrador**, com foco em facilitar o agendamento de consultas médicas através de uma aplicação web completa.

---

## 📖 Índice

- [Visão Geral](#-visão-geral)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Execução](#-instalação-e-execução)
  - [Banco de Dados (PostgreSQL)](#1-banco-de-dados-postgresql)
  - [Back-end (Node.js)](#2-back-end-nodejs)
  - [Front-end](#3-front-end)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Funcionalidades](#-funcionalidades)

---

## 🚀 Visão Geral

O **MediSync** é um sistema de agendamento médico que permite:

- Gerenciar pacientes e médicos.
- Realizar agendamentos de consultas.
- Visualizar horários disponíveis.
- Autenticação de usuários com login seguro.

---

## 🛠 Tecnologias Utilizadas

- **Banco de Dados:** PostgreSQL
- **Back-end:** Node.js + Express
- **Front-end:** HTML, CSS e JavaScript
- **Gerenciamento de Dependências:** npm

---

## 📋 Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão recomendada: 18+)
- [PostgreSQL](https://www.postgresql.org/) (versão recomendada: 14+)
- npm (instalado junto com o Node.js)

---

## ⚙️ Instalação e Execução

### 1. Banco de Dados (PostgreSQL)

1. Crie um banco de dados chamado `medisync`.
2. Execute o script localizado em `/database/schema.sql` para criar as tabelas e índices necessários.

### 2. Back-end (Node.js)

1. Acesse a pasta do back-end:
   ```bash
   cd medi-sync-backend
   ```

## 3. Instalar Dependências

```bash
npm install
```

---

## 4. Configurar Variáveis de Ambiente

Crie um arquivo:

```bash
.env
```

Exemplo:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=medisync
DB_USER=postgres
DB_PASSWORD=senha

JWT_SECRET=medisync_secret
```

---

## 5. Executar Aplicação

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

Servidor:

```text
http://localhost:3000
```

---

# 📂 Estrutura do Projeto

```text
medisync
│
├── frontend
│   ├── css
│   ├── js
│   ├── pages
│   └── assets
│
├── backend
│   ├── controllers
│   ├── services
│   ├── repositories
│   ├── routes
│   ├── middlewares
│   └── app.js
│
├── database
│   ├── schema.sql
│   └── seed.sql
│
├── .env
├── package.json
└── README.md
```

---

# ✅ Funcionalidades

- Cadastro de pacientes.
- Cadastro de médicos.
- Login de usuários.
- Agendamento de consultas.
- Cancelamento de consultas.
- Consulta de horários disponíveis.
- Controle de autenticação.
- Gerenciamento de dados médicos.

---
