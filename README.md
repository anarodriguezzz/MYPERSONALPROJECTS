# Ana Rodríguez Piqueras · Portfolio

Una web estática en HTML, CSS y JavaScript que puedes abrir y editar en Visual Studio Code. No necesita una base de datos, claves privadas ni instalar librerías para funcionar. Tiene cinco apartados principales, con contenido en español e inglés y un selector para cambiar entre ambos idiomas.

## Estructura de la web

| Apartado | Contenido | Archivo |
| --- | --- | --- |
| Inicio | Pantalla de entrada con una estrella interactiva; al bajar aparecen los ocho proyectos. | `index.html` |
| Proyectos | Los ocho trabajos en tarjetas más compactas, con acceso a sus fichas, imágenes y vídeos. | `proyectos.html` y `proyectos/` |
| Sobre mí | Biografía y álbum personal con nueve fotografías: «Soy la que siempre lleva algo rosa». | `sobre-mi.html` |
| Competencias | Cuatro áreas de trabajo, con Figma para interfaces y prototipos, y Java, C y HTML en programación. | `competencias.html` |
| Contacto | Formulario propio con nombre, correo, asunto y mensaje para escribir a anarodriguezpiqueras@gmail.com. | `contacto.html` |

El proyecto incluye **14 páginas HTML**: estos cinco apartados, ocho fichas de proyecto y `404.html`, la página que aparece cuando una dirección no existe.

Para empezar rápidamente, abre `EMPIEZA_AQUI.txt`. Debajo encontrarás las instrucciones completas de edición y publicación.

## Organización y diseño

La portada ocupa la primera pantalla y propone una interacción con la estrella. Al desplazarte hacia abajo llegas a los proyectos, sin pasar por bloques de presentación intermedios. También puedes abrir el apartado Proyectos desde el menú o con el enlace «Ir a mis proyectos». Una pequeña flecha aparece después de bajar por las páginas largas y permite volver arriba.

Las tarjetas de proyecto y los títulos son más compactos. Sobre mí, Competencias y Proyectos comparten márgenes y posiciones de encabezado para que la navegación mantenga una estructura estable. Se han reducido los bloques secundarios para concentrar la información.

Las galerías de **Mum, Friends, Modelado 3D y Videomapping** permiten elegir **1, 2 o 3 fotos por fila** mediante tres iconos que representan esas distribuciones. Los controles no muestran texto ni cifras; los iconos tienen contornos finos, una línea discreta marca la vista seleccionada y cada opción mantiene una etiqueta accesible. Mum empieza con una foto por fila; los otros tres proyectos, con tres. En ordenador, la galería de Mum y su barra comparten un ancho máximo de 1100 px para que las fotografías se vean un poco más pequeñas. El ancho de las fotos se adapta automáticamente al espacio disponible, sin controles de tamaño ni separación. La elección se respeta también en móvil y vuelve al valor inicial al abrir de nuevo la página. Al pulsar una foto puedes verla completa en el visor. Los vídeos quedan fuera de esta rejilla.

**Material Girl** organiza sus ocho imágenes en una composición de distintos tamaños: una imagen editorial, tres horizontales apiladas y cuatro verticales en paralelo, sin huecos internos en ordenador. **Animación 3D** presenta sus vídeos a todo el ancho, como Motion Graphics. Los vídeos de **Producción audiovisual** tienen un tamaño más compacto para facilitar la lectura del texto inferior. Videomapping vuelve a incluir la fotografía de la fachada que se había retirado, dentro de la misma galería que las otras imágenes.

En **Sobre mí**, las nueve fotos personales forman un álbum con marcos y detalles rosas, sin comentarios bajo las imágenes. Dos flechas sin recuadro permiten recorrerlas y pulsarlas abre el visor ampliado. El título es «Soy la que siempre lleva algo rosa». Respecto a la versión anterior, el orden es **1, 2, 4, 5, 6, 7, 8, 3, 9**: la antigua foto 3 pasa a la posición 8 y las intermedias avanzan un puesto.

Las portadas principales y las imágenes al pasar el ratón de Material Girl, Mum, Friends, Modelado 3D y Animación 3D están intercambiadas. «Sigue explorando» muestra la portada completa en una miniatura más compacta. Las ocho fichas incluyen un enlace **Volver** sin recuadro. Las tarjetas conservan el cambio de imagen al pasar el ratón, sin el rótulo «Ver proyecto».

Los títulos **Modelado 3D**, **Animación 3D** y **Producción audiovisual** cambian a **3D Modeling**, **3D Animation** y **Audiovisual Production** al seleccionar inglés. Mum, Motion Graphics y Animación 3D indican **Universidad** junto a los datos del año y del contexto del proyecto.

La biografía de Sobre mí incorpora el interés por los productos interactivos y la experiencia de usuario (UX). El resumen personal dice «Experimentar, aprender y convertir ideas en productos interactivos» en castellano, con su equivalente en inglés.

Competencias incluye **Figma** para diseño de interfaces y prototipado, y **Java, C y HTML** en programación y diseño interactivo, conforme a la información añadida por Ana. Los títulos, las líneas y los bloques de herramientas comparten alineación.

## Ver la web en tu ordenador

### Abrir esta versión con Visual Studio Code y Live Server

1. **Descomprime el ZIP completo en una carpeta NUEVA.** Así conservas tu versión anterior y evitas mezclar archivos de las dos versiones.
2. En Visual Studio Code, selecciona **Archivo → Abrir carpeta** y elige la carpeta **`ana-portfolio`** que acabas de descomprimir. Dentro deben verse `index.html`, `assets` y `proyectos`.
3. Abre **Extensiones**, busca **Live Server**, de **Ritwick Dey**, e instálala si aún no la tienes.
4. Haz clic derecho en **`index.html` → Open with Live Server**.
5. Comprueba que la dirección del navegador empieza por **`http://127.0.0.1`** o **`http://localhost`**. Esta es la vista que debes usar para probar el formulario y los vídeos con conexión a Internet.
6. Edita y guarda los archivos en VS Code. Live Server actualizará la página.

Si sigues viendo la versión anterior, cierra su pestaña y vuelve a abrir `index.html` con Live Server **desde la carpeta nueva**. No abras solo el HTML dentro del ZIP ni muevas el HTML fuera de las carpetas `assets` y `proyectos`.

Hacer doble clic en `index.html` permite una vista básica, pero abre una dirección `file://` y **no sirve para probar envíos del formulario**. Contacto muestra un aviso en ese caso.

### Alternativa con Node.js

Si tienes instalada una versión de Node.js 18 o posterior, abre **Terminal → Nuevo terminal** en la carpeta del proyecto y ejecuta:

```sh
npm run dev
```

Abre `http://localhost:3000`. No hace falta ejecutar `npm install`: no hay dependencias. En esta opción debes recargar la página después de guardar los cambios. Para detener el servidor, pulsa **Ctrl+C**.

Si el puerto está ocupado:

```sh
npm run dev -- --port 3001
```

## Qué archivo editar

| Quieres cambiar… | Archivo o carpeta |
| --- | --- |
| Portada y presentación inicial | `index.html` |
| Selección de trabajos | `proyectos.html` |
| Biografía y álbum personal | `sobre-mi.html` |
| Competencias, herramientas y tecnologías | `competencias.html` |
| Página de contacto | `contacto.html` |
| Texto o galería de un proyecto | Su archivo en `proyectos/` |
| Colores, tipografía, tamaños y distribución | `assets/css/styles.css` |
| Ajustes de alineación, mosaico de Material Girl y tamaños de vídeos | `assets/css/refinements.css` |
| Interacciones de navegación y galerías | `assets/js/app.js` |
| Iconos para elegir fotos por fila | `assets/js/gallery-layout.js` y `assets/css/gallery-layout.css` |
| Aspecto y navegación del álbum personal | `assets/css/personal-photos.css` y `assets/js/personal-photos.js` |
| Giro, colores y reacción de la estrella | `assets/js/star.js` |
| Envío y mensajes del formulario | `assets/js/contact.js` |
| Aspecto de los campos de contacto | `assets/css/contact.css` |
| Destino del formulario y correo alternativo | `contacto.html`: `action`, `data-endpoint` y enlace `mailto:` |
| Fotografías e imágenes | `assets/images/` |
| Fuentes tipográficas locales | `assets/fonts/` |

Los bloques identificados con `data-lang="es"` y `data-lang="en"` corresponden a los dos idiomas. Al cambiar un texto, actualiza ambas versiones. Conserva los atributos y etiquetas que rodean el texto para que el selector de idioma continúe funcionando.

La carpeta `content/` conserva el inventario del material original y las traducciones como referencia. La web carga los textos desde el HTML: editar esos JSON no modifica automáticamente las páginas.

Las páginas comparten estilos e interacciones, pero son archivos HTML independientes. Si cambias un enlace del menú, actualízalo en todas las páginas. Las rutas de las fichas de proyecto empiezan por `../` porque están dentro de la carpeta `proyectos`.

### Cambiar el número inicial de fotos por fila

Abre el HTML del proyecto y busca `data-default-columns`. Escribe `1`, `2` o `3` como valor. En los tres botones anteriores a la galería, deja `aria-pressed="true"` únicamente en el que tenga ese mismo número en `data-gallery-columns`; los otros dos deben tener `aria-pressed="false"`. El tamaño de las fotos se calcula solo: no necesitas cambiar anchos ni separación en CSS.

## Proyectos y contenido conservado

Se han incorporado los ocho proyectos del portfolio de referencia:

- Material Girl (2022).
- MUM (2025).
- Friends (2024).
- Modelado 3D / 3D Modeling (2024).
- Videomapping (2025).
- Motion Graphics (2025).
- Animación 3D / 3D Animation (2025).
- Producción audiovisual / Audiovisual Production (2026).

Las fichas muestran **78 imágenes de los proyectos**, incluida de nuevo la fotografía de la fachada `snake-02.webp` en Videomapping. Las fotografías, portadas e imágenes alternativas están incluidas como archivos locales optimizados, junto a las **nueve fotos personales** de Sobre mí. Los **16 vídeos** conservan los reproductores de Adobe de la web original y se cargan por Internet. No son copias de los archivos de vídeo: si eliminas los vídeos de Adobe, también dejarán de estar disponibles aquí. Para independizarlos más adelante, necesitarás tus archivos originales o enlaces permanentes de otro alojamiento y sustituir cada reproductor correspondiente.

`content/source-inventory.json` conserva el inventario original como referencia. Los cambios de esta revisión están en `content/revision-notes.json`, y las fotos personales, en `content/personal-photos.json`. Estos archivos no generan las páginas automáticamente.

Las tipografías **DM Sans** y **Space Grotesk** también se incluyen localmente en formato WOFF2 variable, con los caracteres necesarios para español e inglés. El navegador no necesita pedirlas a Google. Sus licencias SIL Open Font License se conservan en `assets/fonts/` junto a los archivos.

La biografía y los proyectos parten de [tu portfolio de referencia](https://anarodriguezpiqu.myportfolio.com/). La versión inglesa conserva su contenido y la versión española lo traduce. No se han añadido empleos, clientes o titulaciones que no aparecían en la fuente.

## Contacto: cómo hacer que lleguen los mensajes

El formulario está preparado para entregar los mensajes en **anarodriguezpiqueras@gmail.com** a través de [FormSubmit](https://formsubmit.co/). **Necesitas confirmar una vez el correo de activación.** El código no contiene contraseñas ni claves de Gmail.

### Al publicar la web

1. Abre **Contacto desde la dirección publicada en Vercel**.
2. Rellena nombre, correo, asunto y mensaje. Puedes escribir un mensaje corto de prueba. Pulsa **Enviar mensaje**.
3. Entra en **anarodriguezpiqueras@gmail.com** y busca el correo de **FormSubmit**. Revisa también **Spam**.
4. Abre ese correo y pulsa **Activate Form**.
5. Vuelve a Contacto y envía **una segunda prueba**. Comprueba que recibes en Gmail el nombre, correo, asunto y mensaje.

La [ayuda oficial de FormSubmit](https://formsubmit.co/help) explica que los mensajes quedan pendientes hasta activar el formulario. Si cambias el correo de destino, necesitarás confirmarlo de nuevo. Cuando cambies de dirección web, comprueba otra vez el envío y cualquier solicitud de activación.

### Si no se envía

- **Aparece un aviso de archivo del ordenador:** abre el proyecto con Live Server siguiendo los pasos anteriores. No pruebes el envío abriendo `contacto.html` con doble clic.
- **Aparece “Falta confirmar el formulario”:** revisa el correo de FormSubmit y confirma con **Activate Form**. Después realiza una segunda prueba.
- **Aparece “Continuar el envío”:** pulsa ese botón para abrir FormSubmit con los datos que ya has escrito y completar la comprobación que muestre. El mensaje se conserva; no tienes que rellenarlo otra vez. No se reenvía automáticamente.
- **Prefieres escribir directamente:** la dirección de correo está siempre visible debajo del formulario. Puedes pulsarla o copiarla en Gmail.

El formulario comprueba los campos obligatorios y el formato del email. Si falla la conexión o no se confirma el envío, conserva lo que has escrito. Una confirmación en pantalla acredita que el servicio ha aceptado el mensaje; **la recepción real en Gmail se comprueba con la segunda prueba**. Durante la preparación de esta versión no se han enviado mensajes reales ni se ha activado el servicio desde tu correo.

Si ya has publicado y activado el formulario y sigue fallando, anota **la dirección de la página y el mensaje exacto que aparece**: hacen falta para revisar ese caso concreto.

Para cambiar el destinatario, sustituye el correo en `action`, en `data-endpoint` y en el enlace `mailto:` de `contacto.html`. Conserva el resto de cada URL y activa el nuevo correo. Documentación: [envío desde la propia página](https://formsubmit.co/ajax-documentation) y [campos de formulario](https://formsubmit.co/documentation).

## Publicar en Vercel

La configuración está preparada en `vercel.json`. **Todavía no se ha publicado la web ni se ha conectado ninguna cuenta.**

### Con un repositorio de Git

1. Sube la carpeta del proyecto a un repositorio de GitHub, GitLab o Bitbucket. Incluye HTML, `assets`, `proyectos`, `scripts`, `package.json` y `vercel.json`.
2. En Vercel, entra en **Add New → Project** e importa ese repositorio.
3. Si el proyecto está en una subcarpeta del repositorio, selecciónala como **Root Directory**.
4. Comprueba los ajustes de compilación:

| Ajuste | Valor |
| --- | --- |
| Framework Preset | **Other** |
| Build Command | `npm run build` |
| Output Directory | `dist` |

5. Pulsa **Deploy**. Vercel te dará una dirección desde la que podrás comprobar la web publicada. Las publicaciones posteriores podrán hacerse al actualizar el repositorio.

### Desde el terminal, sin conectar un repositorio

Desde la carpeta del proyecto:

```sh
npx vercel
```

Sigue las indicaciones de Vercel para iniciar sesión y crear o vincular el proyecto. Ese comando permite obtener una publicación de prueba. Para publicar en producción cuando la hayas revisado:

```sh
npx vercel --prod
```

La primera ejecución puede descargar la herramienta de Vercel. Esta opción sí necesita conexión a Internet y una cuenta de Vercel.

### Comprobar la carpeta publicable

```sh
npm run build
```

Este comando regenera `dist/` con los HTML, proyectos y recursos. Los cambios deben hacerse en los archivos originales, **fuera de `dist/`**, porque la carpeta se sustituye cada vez que vuelves a compilar. El resultado conserva las rutas `.html`, por lo que la misma estructura funciona en local y en Vercel.

Documentación oficial: [publicaciones](https://vercel.com/docs/deployments), [configuración de proyectos](https://vercel.com/docs/project-configuration) y [CLI de Vercel](https://vercel.com/docs/cli).

## Antes de compartir la dirección

Recorre los ocho proyectos y prueba los vídeos con conexión a Internet. Activa el formulario de contacto y verifica la recepción en Gmail. Cambia entre español e inglés y revisa el resultado en tu móvil. Tu logo y los recursos visuales se incluyen en el proyecto; las imágenes pertenecen a sus titulares originales.
