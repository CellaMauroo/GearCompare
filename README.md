# GearCompare

SPA para explorar e comparar especificações de mouses, teclados e headsets gamer. São dez modelos por categoria, com busca por nome ou marca, filtros de marca e conexão, detalhes e comparação de até três itens da mesma categoria. A seleção fica salva no navegador. A aplicação não exibe preços nem escolhe um vencedor.

## Serviço proposto e arquitetura

React, TypeScript e Vite no frontend; catálogo versionado em `src/catalog.ts`, sem backend. As regras puras de filtragem e seleção estão em `src/logic.ts`. O build gera `dist/`; `server.mjs` serve o diretório estático, respeita a porta `PORT` do Railway e retorna `index.html` para rotas da SPA.

As ilustrações dos cartões são elementos gráficos originais, sem fotografias de fabricantes. Os links nas fichas levam ao catálogo oficial da marca para conferir a variante. Especificações ausentes aparecem como **Não informado**; dados do catálogo devem ser revisados na página do fabricante antes de uma decisão de compra.

## Execução local

Requer Node.js 22 e npm.

O arquivo `.npmrc` usa `legacy-peer-deps=true` porque a versão do npm no runner falhou ao resolver um conjunto de peers opcionais do Vitest. O lockfile foi gerado no CI e o pipeline usa `npm ci` para instalação reproduzível; isso não desativa a auditoria de vulnerabilidades.

```bash
npm ci
npm run dev
```

`npm run lint`, `npm run typecheck`, `npm test` e `npm run build` executam as validações. O Vitest mede cobertura das regras em `src/logic.ts` e exige ao menos 75% das linhas. Para servir o build, rode `npm start` depois do build. A aplicação usa `localStorage` apenas para a seleção de comparação.

## Branches e versionamento

`main` contém versões publicáveis. Incrementos usam branches curtas `feat/*`, correções `fix/*` e manutenção `chore/*`, integradas por pull request depois das validações. Commits descrevem a alteração, e tags podem identificar marcos de entrega.

## CI, testes e qualidade

`.github/workflows/ci.yml` roda em PRs e pushes para `main`: instalação reproduzível com `npm ci`, ESLint, checagem de tipos, Vitest, auditoria de dependências e build. Falhas interrompem o job. O diretório `dist/` é publicado como artefato da execução. Os testes de regras cobrem catálogo, combinação de filtros, limite de três, mesma categoria e recuperação de dados persistidos inválidos.

## Segurança

O lockfile fixa versões de dependências. `npm audit --audit-level=high` bloqueia vulnerabilidades altas ou críticas relatadas pelo registro. ESLint e TypeScript fazem análise estática do código. Não há credenciais no frontend; qualquer token de deploy futuro deverá ficar nos secrets do GitHub. Varredura de segredos dedicada e análise SAST serão acrescentadas em PR separado e demonstradas no pipeline.

## Build, artefato e deploy

`npm run build` valida tipos e gera `dist/`. A execução de CI preserva esse diretório como artefato. A publicação planejada é no Railway conectado à branch `main`, com **Wait for CI** ativado para que um commit com checks falhos não seja implantado. Railway executará `npm run build` e `npm start`, servindo o build do commit aprovado. O domínio público será registrado aqui após o deploy.

## Monitoramento

`.github/workflows/monitor.yml` verifica a URL pública a cada seis horas e também pode ser acionado manualmente. A URL virá da variável de repositório `APP_URL`. O workflow exige HTTP válido e o identificador `GearCompare` na página, tenta até três vezes e registra o resultado no histórico do Actions. A primeira execução real será vinculada após o deploy.

## Evidências e apresentação

Os links de PRs, execuções de CI, artefato, deploy e monitoramento serão adicionados conforme ocorrerem. O vídeo final deverá mostrar o código, branches e PRs, teste de bloqueio, validações, build, deploy, aplicação pública e monitoramento. A entrega no Moodle terá três links: este repositório, a aplicação publicada e o vídeo.
