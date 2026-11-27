<<<<<<< HEAD
# Portafolio Profesional — Yoshira Skarleth Barros Bernal

Portafolio web desarrollado en **Angular 19** con enfoque editorial, carácter técnico y despliegue estático en minutos.

## Características principales

- **Identidad y diseño con carácter**: Paleta Obsidian & Garnet-Rose con tipografía editorial (`Syne`, `Instrument Serif` y `JetBrains Mono`) y selector de modo Oscuro / Claro.
- **Bilingüe (ES / EN)**: Cambio instantáneo de idioma mediante Angular Signals.
- **Sección interactiva de Arquitectura**: Muestra criterio de ingeniería en **Arquitectura Hexagonal (PHP/Laravel & Spring Boot)**, **Clean Architecture** y **Microservicios con Docker**.
- **Proyectos filtrables**: Incluye *Vortex Incident*, *Artemisa* y proyectos de arquitectura backend.
- **Contacto directo sin backend**: Copia de correo con un clic, enlaces a GitHub, LinkedIn, WhatsApp y formulario prellenado `mailto:`.

## Desarrollo local

```bash
npm install
npm start
```

Abre `http://localhost:4200/` en tu navegador.

## Cómo editar tu información o agregar proyectos

Todo el contenido está centralizado en:
`src/app/data/portfolio.data.ts`

Allí puedes agregar nuevos repositorios de Laravel / Arquitectura Hexagonal, actualizar fechas o añadir más proyectos fácilmente.

## Despliegue rápido (elige tu plataforma favorita)

### Opción 1: Vercel (Recomendado — 2 minutos)
1. Sube este proyecto a un repositorio en tu cuenta de **GitHub** (`github.com/Bernalyos`).
2. Entra a [vercel.com](https://vercel.com), haz clic en **Add New Project** e importa el repositorio.
3. `vercel.json` ya configura automáticamente el build (`npm run build`) y la carpeta de salida (`dist/yoshira-portfolio/browser`). Haz clic en **Deploy**.

### Opción 2: Netlify
1. Conecta el repositorio en [netlify.com](https://netlify.com).
2. `netlify.toml` ya incluye el comando de compilación y redirecciones SPA.

### Opción 3: GitHub Pages (Automático al hacer push a `main`)
1. En tu repositorio de GitHub ve a **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Cada `git push` a la rama `main` ejecutará `.github/workflows/deploy.yml` y publicará tu portafolio gratis.
=======
# yoshira_Portafolio
Portafolio profesional de Yoshira Barros: proyectos de desarrollo Backend, Full Stack, APIs REST y Docker.
>>>>>>> 3abbf04d52a0d59ea661322bfcdd368778785c6b
