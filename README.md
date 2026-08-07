# Gastos

Registro minimalista de gastos **diarios, semanales y mensuales**. No usa base de datos ni servidor: todo se guarda en el `localStorage` del navegador y puedes exportar/importar un respaldo en JSON o CSV.

## Stack

- **Vite + React + TypeScript** — app 100% estática.
- **Tailwind CSS** — interfaz minimalista.
- **Recharts** — gráfica de tendencia.
- **localStorage** — persistencia local, sin cuentas ni backend.

## Requisitos

Node 22 (ver `.nvmrc`).

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # genera dist/ listo para publicar
npm run preview
```

## Funcionalidad

- Alta de gastos con importe, categoría, nota y fecha.
- Vistas **Diario / Semanal / Mensual** con navegación entre períodos (`‹` / `›`) y botón para volver al período actual.
- Resumen del período: total, comparación con el período anterior, número de gastos y promedio diario.
- Gráfica de tendencia (últimos 14 días / 8 semanas / 12 meses) y desglose por categoría.
- Lista de movimientos agrupada por día, con borrado.
- Selector de moneda y respaldo con **Exportar JSON / Exportar CSV / Importar** (la importación omite gastos con un `id` ya existente).

## Despliegue

Cualquier hosting estático sirve: `npm run build` y publica la carpeta `dist/` (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Dónde viven los datos

En el navegador, bajo las claves `gastos.expenses` y `gastos.currency`. Borrar los datos del sitio elimina el historial; usa **Exportar JSON** para respaldarlo.
