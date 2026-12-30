# Estado operativo del portafolio

**Proyecto:** cv-hugo-canaval
**Última actualización:** 2026-12-30
**Estado:** Producción

Este archivo resume la versión activa, el despliegue y las verificaciones necesarias para operar el portafolio público.

## Ajustes visuales del 30 de diciembre de 2026

La foto de perfil permanece a color y la flecha de cursos usa un icono SVG para evitar que iPhone la muestre como emoji. La comprobación visual en iPhone sigue pendiente.

## Actualización del portafolio

La versión preparada actualiza el año mostrado a 2027, mejora la lectura de algunos textos y conserva las rutas principales. Las direcciones inexistentes reciben una página 404 bilingüe. La validación de publicación se confirma tras el despliegue.

## Rediseño aprobado del 24 de diciembre de 2026

Hugo aprobó el rediseño local y autorizó su publicación. La versión desplegada sigue siendo la referencia de contenido en ambos idiomas. El cuarto caso conserva la medición pública de producción. La validación offline de los archivos de contenido corresponde a otra medición.

[VERIFIED] En Chromium local se probaron inicio, idiomas, menú, anclas, capacidades, cursos y los dos contactos. Las pruebas incluyeron 1280 × 720 con ratón y 390 × 844 con entrada táctil emulada y movimiento reducido. Se verificaron los destinos del CV y los cuatro canales sin iniciar conversaciones, además de copia, teclado, Escape, retorno del foco y cierre exterior. Se comprobó el ajuste de palabras en 37 anchos entre 320 y 1920 px en ambos idiomas. La lámpara de lava mantuvo su proporción y separación del contenido en 14 tamaños de ventana. Falta la revisión en un iPhone físico.

## Producción activa

| Campo | Valor |
|-------|-------|
| Repositorio público | `Hacanaval/cv-hugo-canaval` |
| Rama | `main` |
| Hosting | Vercel |
| URL | <https://cv-hugo-canaval.vercel.app/> |
| Runtime | Node.js `22.x` |
| Build | Vite `8.4.6` |
| Router | React Router DOM `7.18.8` |
| Checkpoint anterior | `pre-expediente-producto-2026-08-27` |

## Contenido activo

- Identidad pública `Product Management · Data Science · AI Builder` en el orden aprobado.
- Selector inicial de español e inglés.
- Perfil profesional explicado mediante capacidades y evidencia.
- Cuatro casos profesionales sanitizados.
- Formación, cursos, dirección profesional y contacto.
- Órbitas de contacto en el hero y la sección final.
- Favicon alineado con la paleta y la geometría del sistema visual.
- PDF históricos del CV conservados por compatibilidad.

## Relación con la marca

**Expediente de producto** es la implementación web de la marca Hugo. La paleta, el tono y los principios editoriales son globales; la órbita de contacto, la señal líquida, el stack React y las decisiones responsive pertenecen a este sitio.

El repositorio público contiene únicamente contexto operativo y de implementación. Las fuentes privadas de identidad, trayectoria y evidencia permanecen en el macroproyecto.

## Verificación de la entrega

[VERIFIED] Antes de publicar se completaron estas comprobaciones con Node.js 22.15:

- `npm ci`: instalación limpia.
- `npm audit`: cero vulnerabilidades.
- `npm run lint`: cero errores y 15 advertencias heredadas de Fast Refresh.
- `npm run build`: Vite 8.2.2, 1.725 módulos transformados.
- Landing bilingüe, `/home` directo y recarga de la SPA.
- Menú móvil y cambio de idioma.
- Órbitas independientes en `Contactar` y `Hablemos`.
- Selector inferior de Capacidades visible en 390 por 844 píxeles y oculto desde 1024 píxeles.
- Consola sin errores durante las pruebas funcionales.

## Despliegue

Vercel instala con `npm ci`, ejecuta `npm run build` y publica `dist`. La reescritura de `/home` permite abrir y recargar la aplicación. Las rutas no reconocidas reciben `404.html`. Los archivos bajo `/assets/` usan caché inmutable.

El despliegue se activa automáticamente al hacer push a `main`. La publicación no depende de GitHub Pages ni de un comando local de Vercel.

## Recuperación

Ante una regresión, se debe revertir el commit de producción mediante un nuevo commit y hacer push. No se reescribe el historial remoto. El tag `pre-expediente-producto-2026-08-27` conserva la versión anterior.

## Pendientes

- Revisión visual final de Hugo desde escritorio e iPhone.
- Ajustes visuales menores que surjan de esa revisión.
- Sustitución futura de los PDF históricos cuando se actualice el CV.
- Alineación de CV, LinkedIn y GitHub con la identidad aplicada en la web.
