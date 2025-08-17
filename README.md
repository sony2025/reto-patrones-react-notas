# App de Notas – React + Vite

Aplicación web para crear, visualizar y eliminar notas, desarrollada con React y Vite, empleando el patrón contenedor y `useContext` para la gestión global del estado.

## Características

- Añade, visualiza y elimina notas de manera sencilla.
- Estado global de notas usando React Context.
- Interfaz moderna y responsiva con CSS modular.
- Despliegue automático en GitHub Pages.

## Estructura del proyecto

```
src/
	App.jsx
	Formulario.jsx
	ListaTarjetas.jsx
	context/
		ContextoNotas.jsx
	assets/
	App.css
	Formulario.css
	index.css
	main.jsx
```

## Instalación y uso local

```sh
npm install
npm run dev
```

## Despliegue en GitHub Pages

1. Configura el campo `base` en `vite.config.js` con el nombre del repositorio.
2. Instala `gh-pages`:
	 ```sh
	 npm install --save-dev gh-pages
	 ```
3. Agrega el script `"deploy": "gh-pages -d dist"` en `package.json`.
4. Ejecuta:
	 ```sh
	 npm run build
	 npm run deploy
	 ```

## Demo

[Ver app en línea](https://sony2025.github.io/reto-patrones-react-notas/)
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
