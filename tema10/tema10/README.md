# Tarea 10 · Cafetería con patrones

**Autor:** [Tu nombre y apellidos] · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Cafetería organizada en cuatro módulos (MVC) con Factoría, Decorador, Singleton y Observador. Se prueba abriendo `index.html` con Live Server.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Al escribir `crearBebida("cafe")` en la consola sale `Uncaught ReferenceError: crearBebida is not defined`. La función existe, pero `bebidas.js` es un módulo: lo que declara no es global, ni siquiera lo exportado. Solo puede usarlo quien lo importa, y la consola no lo ha importado.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Mi bebida especial cuesta [precio] €: 1 € más 0,10 € por cada una de las [número] letras de mi nombre. Con mi extra, canela (+0,30 €), cuesta [precio con canela] €, porque el decorador suma 0,30 € al precio de la bebida que envuelve.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al pulsar ×, `quitar()` modifica el pedido y llama a `notificar()`, que avisa a los cuatro observadores: `pintarPedido` vuelve a pintar la lista y el total, `pintarContador` actualiza el número de bebidas, `anotar` añade una línea al registro y `firmar` actualiza la firma.

## Uso de IA

He usado Claude para comrregir mis flatas de ortografía (48 ni más ni menos, con razón no iba el index) del código y poder rredactar el README más rápido. Después, he comprobado de nuevo que todo me funcione correfctamente. Si le salta la ia es por a correción pero el ejercicio lo he hecho yo.
