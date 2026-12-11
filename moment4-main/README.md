AUTOR
YERSON TOBAR
# moment4

Proyecto con Vite y Tailwind CSS.

## Desarrollo

Desde la carpeta del proyecto, instala las dependencias una vez:

```sh
npm install
```

Para ver las páginas fuente directamente desde el Explorador, abre `index.html` con doble clic. El archivo `styles.css` contiene los estilos locales compilados; si cambias clases o estilos, actualízalo con:

```sh
npm run build:styles
```

El archivo `layout.css` contiene la estructura común de las páginas: ancho máximo,
espaciado, filas principales, encabezado, contenido y pie de página. Las vistas
pueden cargarlo junto con `styles.css`.

También puedes compilar el sitio y abrir `dist/index.html`; los HTML de producción usan rutas relativas para funcionar desde archivos.

Para iniciar el servidor de desarrollo y abrir el sitio en el navegador:

```sh
npm run dev
```

Deja esa terminal abierta mientras uses el sitio. Vite mostrará la dirección local; normalmente es `http://localhost:5173/`. Usa los enlaces de Inicio para cambiar de pantalla.

`npm run build` actualiza los estilos y genera la compilación de producción.

## Tabla de equivalencias Tailwind/CSS 

| Clase Tailwind usada | Regla generada en `styles.css` |
| :--- | :--- |
| `.grid` | `display: grid` |
| `.grid-cols-7` | `grid-template-columns: repeat(7, minmax(0, 1fr))` |
| `.flex` | `display: flex` |
| `.flex-wrap` | `flex-wrap: wrap` |
| `.gap-2` | `gap: calc(var(--spacing) * 2)` |
| `.rounded-xl` | `border-radius: var(--radius-xl)` |
| `.border` | `border-width: 1px` y `border-style: var(--tw-border-style)` |
| `.bg-libre` | `background-color: var(--color-libre)` |
| `.bg-ocupada` | `background-color: var(--color-ocupada)` |
| `.px-3` | `padding-inline: calc(var(--spacing) * 3)` |

Las reglas anteriores se generan a partir de las clases usadas en los archivos HTML
y se encuentran compiladas en [styles.css](./styles.css). Para regenerar el archivo:

```sh
npm run build:styles
```