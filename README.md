# Delivery Ops — Dashboard SaaS (simulação)

Painel administrativo para gestão de pedidos de delivery em tempo quase real, com métricas, gráficos, filtros, lista com scroll infinito e API REST simulada (latência + mutações automáticas no servidor).

<p align="center">
  <img src="screenshots/capa.jpg" alt="Delivery Ops: painel com totais por status, pedidos por dia e faturamento por dia" width="900">
</p>

## Objetivo

Demonstrar um produto **SaaS** com foco em **performance**, **UX** e **organização de código**: componentização, camadas (páginas, componentes, serviços, estado), tema claro/escuro, persistência local e atualização periódica dos dados — semelhante ao que equipes de mobilidade e logística usam em operações.

## Telas

<table>
  <tr>
    <td width="50%"><img src="screenshots/capa.jpg" alt="Visão geral do painel de delivery"><br><sub>Visão geral: totais por status, pedidos por dia e faturamento por dia</sub></td>
    <td width="50%"><img src="screenshots/pedidos.jpg" alt="Lista de pedidos com busca e filtro de status"><br><sub>Pedidos ao vivo: busca por cliente, filtro de status e scroll infinito</sub></td>
  </tr>
</table>

## Tecnologias

| Camada | Escolha |
|--------|---------|
| UI | **Vue 3** (Composition API, `<script setup>`) |
| Build | **Vite** |
| Estado | **Pinia** + **pinia-plugin-persistedstate** (tema e sidebar) |
| Rotas | **Vue Router** (lazy loading da página principal) |
| Estilos | **SCSS** (variáveis, reset, escopo por componente) |
| Gráficos | **Chart.js** (chunks separados no build) |
| API | **Node.js** (`server/index.js`) — HTTP nativo, persistência em `db.json` |

## Estrutura do projeto

```
├── public/              # Assets estáticos
├── server/
│   └── index.js         # API REST + latência + simulação operacional
├── src/
│   ├── components/      # Layout, dashboard, orders, UI
│   ├── pages/           # Views (Dashboard)
│   ├── router/
│   ├── services/        # Cliente HTTP (fetch + /api via proxy)
│   ├── stores/          # Pinia (pedidos, UI)
│   ├── styles/          # SCSS global (_variables, _reset, main)
│   ├── utils/           # Formatação, constantes, debounce
│   ├── App.vue
│   └── main.js
├── db.json              # Base inicial dos pedidos (persistida pelo servidor)
├── index.html
├── package.json
└── vite.config.js
```

## Endpoints da API (simulados)

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/orders` | Lista todos os pedidos |
| `GET` | `/orders/:id` | Detalhe de um pedido |
| `PATCH` | `/orders/:id` | Atualiza campos permitidos (`status`, `estimatedMinutes`, `amount`) |

O servidor aplica **latência aleatória** em cada resposta e, em segundo plano, **avança status** de pedidos aleatórios para simular operação real (alterações gravadas em `db.json`).

No cliente, o Vite faz **proxy** de `/api` → `http://localhost:3001`, então as chamadas usam o prefixo `/api`.

## Decisões técnicas

1. **Vue + Vite**: SPA rápida, HMR e code-splitting nativos; gráficos em chunk separado (`manualChunks`).
2. **`shallowRef` para lista de pedidos**: lista grande muda por referência — evita reatividade profunda desnecessária.
3. **Polling** no cliente (`POLL_INTERVAL_MS`) em vez de WebSocket: mais simples para mock e suficiente para “tempo real” simulado.
4. **Scroll infinito** com `IntersectionObserver` + debounce no carregamento para evitar disparos em cascata.
5. **`defineAsyncComponent`** para gráficos com skeleton de carregamento — primeira pintura mais leve.
6. **Tema**: variáveis CSS em `[data-theme]` + persistência do tema e da sidebar no `localStorage` via Pinia.
7. **Servidor HTTP próprio** (não json-server): controle total de latência, PATCH e job de atualização de status.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+ (recomendado 20+)

### Instalação

```bash
npm install
```

### Desenvolvimento (front + API)

```bash
npm run dev
```

- Front: `http://localhost:5173`
- API: `http://localhost:3001`

O script `dev` sobe **os dois** processos (concurrently).

### Só o front (sem API)

```bash
npm run dev:client
```

*(Sem o servidor, as requisições falharão — use o comando completo acima.)*

### Só a API

```bash
npm run dev:server
```

### Build de produção

```bash
npm run build
npm run preview
```

> **Nota:** O build de produção entrega apenas o front. Para dados reais (mesmo simulados), é preciso hospedar ou executar o `server/index.js` e configurar o proxy ou `VITE_API_URL` se você estender o projeto.

## Scripts

| Script | Função |
|--------|--------|
| `npm run dev` | Vite + servidor mock |
| `npm run dev:client` | Apenas Vite |
| `npm run dev:server` | Apenas API mock |
| `npm run build` | Build estático em `dist/` |
| `npm run preview` | Preview do build |

## Funcionalidades implementadas

- Dashboard com totais, pedidos por status e faturamento do dia
- Gráficos: pedidos por dia e faturamento por dia (últimos 7 dias agregados)
- Filtros por status e busca por nome (com debounce)
- Atualização dinâmica (polling + mudanças automáticas no servidor)
- Dark mode, skeletons, notificações toast simuladas, persistência de tema/sidebar
- Lista de pedidos com scroll infinito e responsividade (tabela no desktop, cards no mobile)

## Licença

Uso livre para estudo e portfólio.
