# GearCompare

SPA para explorar e comparar especifica��es de mouses, teclados e headsets gamer. S�o dez modelos por categoria, com busca por nome ou marca, filtros de marca e conex�o, detalhes e compara��o de at� tr�s itens da mesma categoria. A sele��o fica salva no navegador. A aplica��o n�o exibe pre�os nem escolhe um vencedor.

## Servi�o proposto e arquitetura

React, TypeScript e Vite no frontend; cat�logo versionado em `src/catalog.ts`, sem backend. As regras puras de filtragem e sele��o est�o em `src/logic.ts`. O build gera `dist/`; `server.mjs` serve o diret�rio est�tico, respeita a porta `PORT` do Railway e retorna `index.html` para rotas da SPA.

As ilustra��es dos cart�es s�o elementos gr�ficos originais, sem fotografias de fabricantes. Os links nas fichas levam ao cat�logo oficial da marca para conferir a variante. Especifica��es ausentes aparecem como **N�o informado**; dados do cat�logo devem ser revisados na p�gina do fabricante antes de uma decis�o de compra.

## Execu��o local

Requer Node.js 22 e npm.

```bash
npm ci
npm run dev
```

`npm run lint`, `npm run typecheck`, `npm test` e `npm run build` executam as valida��es. Para servir o build, rode `npm start` depois do build. A aplica��o usa `localStorage` apenas para a sele��o de compara��o.

## Branches e versionamento

`main` cont�m vers�es public�veis. Incrementos usam branches curtas `feat/*`, corre��es `fix/*` e manuten��o `chore/*`, integradas por pull request depois das valida��es. Commits descrevem a altera��o, e tags podem identificar marcos de entrega.

## CI, testes e qualidade

`.github/workflows/ci.yml` roda em PRs e pushes para `main`: instala��o reproduz�vel com `npm ci`, ESLint, checagem de tipos, Vitest, auditoria de depend�ncias e build. Falhas interrompem o job. O diret�rio `dist/` � publicado como artefato da execu��o. Os testes de regras cobrem cat�logo, combina��o de filtros, limite de tr�s, mesma categoria e recupera��o de dados persistidos inv�lidos.

## Seguran�a

O lockfile fixa vers�es de depend�ncias. `npm audit --audit-level=high` bloqueia vulnerabilidades altas ou cr�ticas relatadas pelo registro. ESLint e TypeScript fazem an�lise est�tica do c�digo. N�o h� credenciais no frontend; qualquer token de deploy futuro dever� ficar nos secrets do GitHub. Varredura de segredos dedicada e an�lise SAST ser�o acrescentadas em PR separado e demonstradas no pipeline.

## Build, artefato e deploy

`npm run build` valida tipos e gera `dist/`. A execu��o de CI preserva esse diret�rio como artefato. A publica��o planejada � no Railway conectado � branch `main`, com **Wait for CI** ativado para que um commit com checks falhos n�o seja implantado. Railway executar� `npm run build` e `npm start`, servindo o build do commit aprovado. O dom�nio p�blico ser� registrado aqui ap�s o deploy.

## Monitoramento

`.github/workflows/monitor.yml` verifica a URL p�blica a cada seis horas e tamb�m pode ser acionado manualmente. A URL vir� da vari�vel de reposit�rio `APP_URL`. O workflow exige HTTP v�lido e o identificador `GearCompare` na p�gina, tenta at� tr�s vezes e registra o resultado no hist�rico do Actions. A primeira execu��o real ser� vinculada ap�s o deploy.

## Evid�ncias e apresenta��o

Os links de PRs, execu��es de CI, artefato, deploy e monitoramento ser�o adicionados conforme ocorrerem. O v�deo final dever� mostrar o c�digo, branches e PRs, teste de bloqueio, valida��es, build, deploy, aplica��o p�blica e monitoramento. A entrega no Moodle ter� tr�s links: este reposit�rio, a aplica��o publicada e o v�deo.
