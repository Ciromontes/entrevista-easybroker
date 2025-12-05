# Ejemplo: Signup limpio y testeable

Descripción corta:
Proyecto mínimo que muestra un formulario de registro (`SignupForm`) con tipos compartidos y un cliente API abstraído (`apiClient`). Es un buen ejemplo porque muestra:

- Tipado explícito con TypeScript para evitar `any`.
- Separación de responsabilidades: UI, tipos y lógica HTTP en archivos distintos.
- Manejo de estados y errores en la UI de forma clara.
- Código pequeño y fácil de leer, ideal para pegar como Gist.

Qué enviar (respuesta corta para la aplicación):
- Un enlace al Gist que contenga estos archivos: `README.md`, `src/SignupForm.tsx`, `src/apiClient.ts`, `src/types/user.ts`.

Mensaje breve para acompañar el enlace (texto listo para pegar):
"Adjunto un ejemplo corto que escribí mostrando buenas prácticas en TypeScript + React: separación de responsabilidades, tipado fuerte y manejo de errores. El Gist incluye README y los archivos principales (SignupForm, apiClient, tipos)."

Instrucciones rápidas para ejecutar localmente:
1. Crear un proyecto Vite React TypeScript (si no tienes uno):
   npm create vite@latest my-app -- --template react-ts
2. Copiar los archivos dentro de `src/` y el `README.md` desde el Gist.
3. Instalar dependencias y ejecutar:
   npm install
   npm run dev

Por qué es un buen ejemplo (breve):
- Fácil de leer y testear.
- Archivos pequeños con responsabilidad única.
- Evita `any` y maneja errores explícitamente.


