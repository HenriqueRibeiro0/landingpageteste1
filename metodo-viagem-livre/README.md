# Método Viagem Livre

Landing page em React + Vite, com servidor Express para produção.

## O que já está pronto

- Build do front-end (`vite build`) e bundle do servidor (`esbuild`).
- Servidor de produção em `dist/index.js` servindo `dist/public`.
- Analytics Umami agora é carregado **somente quando** as variáveis de ambiente estiverem configuradas.

## Configuração obrigatória para publicar

1. Instalar dependências:
   ```bash
   pnpm install
   ```
2. Copiar o arquivo de exemplo de ambiente:
   ```bash
   cp .env.example .env
   ```
3. Preencher no `.env` o que for necessário para seu ambiente.
4. Gerar build:
   ```bash
   pnpm run build
   ```
5. Subir em produção:
   ```bash
   pnpm start
   ```

## Variáveis de ambiente

Veja `.env.example` para todos os campos disponíveis.

- `VITE_ANALYTICS_ENDPOINT` e `VITE_ANALYTICS_WEBSITE_ID`: opcionais (Umami).
- `VITE_OAUTH_PORTAL_URL` e `VITE_APP_ID`: opcionais (fluxo OAuth).
- `VITE_FRONTEND_FORGE_API_KEY` e `VITE_FRONTEND_FORGE_API_URL`: opcionais (mapa).

## Deploy (exemplo rápido)

Em plataformas como Railway/Render/Fly/VM:

- Build command: `pnpm run build`
- Start command: `pnpm start`
- Porta: usar variável `PORT` (o servidor já respeita essa variável).
