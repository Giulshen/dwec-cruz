# Tarea 9 · Laboratorio de eventos

**Autor:** Giulshen Hueso Cruz · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la práctica del tema 9 sobre eventos en JavaScript. Para probarla hay que abrir el proyecto con Visual Studio Code y ejecutarlo con **Live Server** (Go Live). También es recomendable abrir las herramientas del navegador (F12) para comprobar el funcionamiento de los eventos y de las cookies.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Al cargar la página aparece mi nombre en la barra superior y las seis tarjetas correspondientes a cada ejercicio. Como todavía no hay ninguna preferencia guardada, el ejercicio 6 muestra los valores por defecto y no se ha aplicado ningún tema.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado*

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

En el registro se puede ver el resultado de pulsar los cuatro botones y también el botón **"Solo una vez"**, que únicamente funciona en la primera pulsación gracias a la opción `once`. Con `.onclick` solo se puede asignar un manejador al mismo evento, por eso aparece una única línea. En cambio, con `addEventListener()` se pueden añadir varios manejadores y todos se ejecutan. `e.key` devuelve la tecla que realmente se ha pulsado, mientras que `e.code` indica la posición física de esa tecla en el teclado. `preventDefault()` evita que se escriban caracteres que no sean cifras en el campo correspondiente.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar sobre el elemento interior primero se ejecutan los eventos de captura desde el elemento más externo hacia el más interno. Después se ejecuta el evento del elemento pulsado y finalmente comienza la fase de burbujeo hacia los elementos superiores, salvo que se detenga con `stopPropagation()`. `target` hace referencia al elemento donde se produjo el clic, mientras que `currentTarget` es el elemento cuyo manejador se está ejecutando. Las nuevas ideas también responden al hacer clic porque el evento está delegado en el elemento padre y no hace falta añadir un manejador a cada elemento nuevo.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

En la captura se ven varios campos validados con expresiones regulares, donde algunos son correctos y otros no cumplen el formato esperado. Los incorrectos fallan porque no respetan el patrón definido, ya sea por longitud, caracteres permitidos o formato. Los símbolos `^` y `$` indican el inicio y el final de la cadena para obligar a que todo el texto coincida con la expresión. Si se elimina la bandera `g` al ocultar los teléfonos, únicamente se sustituye la primera coincidencia encontrada y el resto permanecen visibles.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Después de guardar mi nombre y seleccionar el tema oscuro, al recargar la página las preferencias siguen apareciendo porque se han almacenado en cookies. En `document.cookie` se muestran las cookies guardadas en formato nombre=valor. Además, cada cookie puede tener atributos como `expires` o `max-age`, que indican cuánto tiempo dura, `path`, que limita dónde es válida, y `SameSite`, que ayuda a mejorar la seguridad. Para borrar una cookie basta con crear otra con el mismo nombre indicando una fecha de expiración pasada.

## Reflexión

Con el burbujeo es posible utilizar la delegación de eventos, ya que un elemento padre puede controlar los clics que se producen en todos sus hijos. Esto hace que el código sea más sencillo y evita tener que crear un manejador para cada elemento, especialmente cuando se añaden nuevos de forma dinámica. Aun así, comprobar un formato con expresiones regulares en el navegador no es suficiente porque cualquier usuario puede modificar el código o enviar datos directamente al servidor. Por eso también es necesario validar la información en el servidor. En una cookie guardaría preferencias como el tema de la página o el nombre del usuario, pero nunca almacenaría contraseñas, datos bancarios o cualquier información sensible.

## Fuentes
Son las mismas que siemore suele mirar en acada tarea.
- https://developer.mozilla.org/
- https://javascript.info/
- Apuntes en general que tenía de Desarrollo Web en Entorno Cliente.

## Uso de IA

He usado Claude para que me corrigiera la tarea porque suelo cometer bastantes faltas de ortografía. También me ha servido para revisar algunas explicaciones, aunque luego he mirado que todo funcionara bien antes de entregarlo. Vamos, que funciona, y parte del Readme lon ha hecho chatgpt.