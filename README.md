# Muralis Frontend Case

Frontend em React com Vite, focado em um painel com gráficos e um formulário. O projeto prioriza componentes reutilizáveis, validação de formulário e estilos consistentes via theme tokens.

## Visão geral

- Dashboard com gráficos (Recharts) e cards de KPI.
- Formulário de ingressantes com validação (React Hook Form + Yup).
- Componentes reutilizáveis (`Input`, `Select`, `SuccessModal`, `ChartCard`).
- Layout responsivo com sidebar e ajustes para mobile.

## Stack

- React 19 + Vite 8
- TypeScript
- React Router
- Styled Components
- React Hook Form + Yup
- Recharts
- React Select

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:5173 no navegador.

## Rotas principais

- `/dashboard`: dashboard com gráficos
- `/ingressantes`: formulário de cadastro

## Estrutura relevante

```
src/
	components/
		ChartCard/
		Input/
		Select/
		Sidebar/
		SuccessModal/
	data/
	layouts/
	pages/
		Dashboard/
		Ingressantes/
	routes/
	styles/
```

## Decisões de arquitetura

- Theme tokens centralizados em `src/styles/theme.ts` para manter consistência visual.
- Validações com Yup desacopladas dos componentes em `src/validations`.
- Dados mockados em `src/data` para facilitar evolução para API real.
