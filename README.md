# Growth Canvas

Aplicación web construida con Next.js que analiza el modelo de negocio de una web y genera un plan accionable para mejorar monetización, retención y crecimiento. Introduce la información clave de tu proyecto digital y recibe recomendaciones tácticas, roadmap priorizado, KPIs y un canvas de negocio adaptado.

## Características

- 📊 Diagnóstico automático del nivel de madurez del modelo.
- 🚀 Quick wins, palancas estratégicas, experimentos y rutas de monetización.
- 🧭 Roadmap de 24 semanas con iniciativas priorizadas por impacto/esfuerzo.
- 🧱 Business Model Canvas enriquecido según sector y modelo actual.
- 🔁 Modo "Actualizar automáticamente" para recalcular sobre la marcha.

## Requisitos previos

- Node.js 18 o superior
- npm (incluido con Node.js)

## Scripts disponibles

```bash
npm install       # instala dependencias
npm run dev       # inicia el servidor de desarrollo en http://localhost:3000
npm run lint      # ejecuta ESLint
npm run build     # genera el build de producción
npm start         # sirve el build de producción
```

## Flujo de trabajo sugerido

1. Ejecuta `npm install` si aún no lo hiciste.
2. Lanza `npm run dev` y abre `http://localhost:3000`.
3. Completa el formulario con los datos de tu web y presiona "Generar plan".
4. Itera activando "Actualizar automáticamente" para refinar el resultado.
5. Mide los avances usando los KPIs sugeridos y sigue el roadmap.

## Despliegue en Vercel

Compila el proyecto y despliega:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-8f467b18
```

Tras unos segundos, verifica la URL de producción:

```bash
curl https://agentic-8f467b18.vercel.app
```

## Licencia

MIT.
