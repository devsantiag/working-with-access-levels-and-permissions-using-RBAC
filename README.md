# Acme CRM — ambiente de desenvolvimento

Base de front-end React + Vite + TypeScript e estrutura de backend Node.js +
Express + TypeScript, com as dependências para PostgreSQL (`pg`) instaladas.

O backend está intencionalmente vazio: não há pool de conexões, rotas
funcionais, consultas SQL, integração com o React ou inicialização de servidor.
Os arquivos de `backend/src/` são pontos de partida para implementação manual.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm
- PostgreSQL (necessário somente quando a conexão for implementada)

## Front-end

Na raiz do projeto:

```powershell
npm install
npm run dev
```

Scripts disponíveis: `npm run dev`, `npm run build`, `npm run lint` e
`npm run preview`.

## Backend

Dentro de `backend/`, instale as dependências:

```powershell
cd backend
npm install
```

O backend inclui scripts básicos para desenvolvimento e TypeScript:

- `npm run dev` observa `src/server.ts`, sem iniciar um servidor HTTP.
- `npm run typecheck` verifica os tipos.
- `npm run build` compila os arquivos TypeScript.
- `npm start` executa o arquivo compilado, que permanece sem servidor ativo.

## Ambiente PostgreSQL

`backend/.env.example` documenta os nomes das variáveis de ambiente. O arquivo
local `backend/.env` está ignorado pelo Git e contém somente valores de exemplo.
Substitua-os localmente quando decidir implementar a conexão. Nenhuma conexão
ou consulta ao PostgreSQL está configurada neste ambiente.

## Estrutura

```text
backend/
├── src/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middlewares/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

O front-end existente foi mantido; não há serviço React configurado para
consumir a API.
