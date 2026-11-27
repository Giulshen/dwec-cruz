# Tarea 8 · Formulario de inscripción

**Autor:** Giulshen Hueso Cruz · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

El formulario de las Jornadas de Desarrollo Web 2026 está maquetado con Bootstrap y se valida en el navegador con HTML5 y JavaScript. `index.html` contiene el formulario y el resumen; `recibido.html` muestra los datos recibidos por GET. Para probarlo, abre esta carpeta en VS Code y pulsa **Go Live**. Mantén la consola abierta (F12) para ver los mensajes de los scripts.

## Capturas


### a) La página recién cargada

![El formulario vacío con mi nombre en la navbar](Capturas/a-pagina.png)

Debe verse el formulario completo con sus dos `fieldset` y tu nombre en la navbar.

### b) Ejercicio 2: el mensaje del navegador

![Mensaje del navegador sobre un campo](Capturas/b-ej2-navegador.png)

Prueba el formulario antes de añadir `novalidate` (puedes quitarlo temporalmente para esta evidencia) e intenta enviar un campo obligatorio vacío o con un valor que no cumpla el patrón. Después, con F12, quita `required`, deja ese campo vacío y envía: el navegador permite el envío porque su validación de cliente se puede modificar. Un servidor debe volver a validar los datos porque recibe peticiones fuera de esta página y no puede confiar en el HTML o JavaScript del navegador.

### c) Ejercicio 3: lo que llega por GET

![recibido.html con los datos en la URL y en una tabla](Capturas/c-ej3-recibido.png)

Muestra la barra de direcciones y la tabla de `recibido.html`. Por GET viajan los valores de los controles que tienen `name` y están habilitados; «Repite el correo» no llega porque deliberadamente no tiene `name`. Una contraseña no debe enviarse por GET: queda expuesta en la URL, historial, registros y enlaces compartidos.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](Capturas/d-ej4-errores.png)

Incluye al menos cuatro errores distintos visibles junto a sus campos (por ejemplo, nombre vacío, correo con formato incorrecto, fecha fuera del rango y condiciones sin marcar).

### e) Ejercicios 5 y 6: eventos y resumen

![El contador, el nivel, los correos que no coinciden y el resumen](Capturas/e-ej5-ej6.png)

Enseña el contador y el nivel tras escribir/cambiar el rango, los dos correos diferentes y el resumen creado con `FormData`.

## Reflexión

Validar con JavaScript nos permite colocar cada mensaje junto al campo y actualizarlo cuando la persona corrige el dato. 
También permite reglas entre campos, como comprobar que los dos correos coinciden. 
La validación HTML5 ofrece una primera comprobación sencilla, pero el usuario puede cambiarla desde el navegador o enviar una petición propia. JavaScript tampoco protege al servidor ya que el código cliente se puede omitir o modificar. Por eso el servidor debe validar de nuevo todos los datos antes de usarlos. En una función flecha, `this` no se vincula al formulario, pero se conserva el contexto exterior. En el callback de `submit` se usa `e.target` para referirse al formulario que hizo el evento.

## Fuentes

- [MDN: Validación de formularios](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN: FormData](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Bootstrap 5.3: Formularios](https://getbootstrap.com/docs/5.3/forms/overview/)

## Uso de IA

He usado ChatGPT para ayudarme a interpretar el enunciado, completar una primera versión del HTML y JavaScript y redactar este README. También para el ejercicio 6 que no venía en el enunciado del PDF. Después debo revisar el código, probar cada caso en mi navegador, entenderlo y poder explicarlo o modificarlo en la defensa de clase.
