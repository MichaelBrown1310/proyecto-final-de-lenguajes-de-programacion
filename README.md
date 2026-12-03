# TRIVIA GO

Aplicación web local de trivia sobre cultura general con 10 preguntas, puntaje sobre 100 y clasificación de las cinco mejores partidas.

## Integrantes y aportes

- **Valeria Gonzalez Espinosa**: creación y limpieza del proyecto Vue, modelos iniciales de `Pregunta` y `Partida`, banco de 10 preguntas, validación de alias, servicio de clasificación top 5, servidor Node con Express, persistencia en JSON, proxy de Vite, cliente HTTP y estilos base.
- **Michael Moreno Cortes**: componentes de inicio, pregunta, resultado y tabla de clasificación, integración en `HomeView`, pruebas unitarias con Vitest, navegación con teclado, adaptación a ventanas estrechas, pruebas manuales y documentación final.

## Tema, lenguaje y repositorio

- Tema: cultura general y curiosidades.
- Lenguaje: JavaScript con Vue 3 en la interfaz, Node.js con Express en el servidor local y Vitest para pruebas unitarias.
- Repositorio: https://github.com/MichaelBrown1310/proyecto-final-de-lenguajes-de-programacion

## Instalación y ejecución

Requiere Node.js 22.18 o superior. Si PowerShell bloquea `npm`, ejecuta los comandos con `npm.cmd`.

Instalar dependencias una sola vez:

```sh
cd server
npm install
cd ../trivia-go
npm install
```

Iniciar la aplicación en dos terminales desde la raíz del proyecto:

```sh
cd server
npm start
```

```sh
cd trivia-go
npm run dev
```

La interfaz abre en `http://localhost:5173` y consulta al servidor local en `http://localhost:3001`.

## Pruebas unitarias

Las pruebas verifican la lógica de juego sin abrir navegador ni interfaz gráfica desde `trivia-go/src/__tests__/partida.spec.js`.

```sh
cd trivia-go
npm run test:unit -- --run
```

Casos cubiertos:

- **U1**: una respuesta correcta aumenta los aciertos en 1 y el puntaje en 10.
- **U2**: una respuesta incorrecta no aumenta aciertos ni puntaje.
- **U3**: responder dos veces la misma pregunta mantiene 1 acierto y 10 puntos.
- Casos adicionales: partida completa con 0 puntos, partida completa con 100 puntos, validación de alias y ordenamiento top 5 con desempate.

Resultado obtenido: 1 archivo y 7 pruebas aprobadas.

## Ubicación y manejo de datos

El historial se guarda en `server/data/resultados.json`. Cada partida terminada agrega un único registro con `numero`, `alias`, `aciertos` y `puntaje`.

Si el archivo no existe, la aplicación inicia con el historial vacío y lo crea al guardar la primera partida. Si el archivo falla o tiene formato inválido, muestra un mensaje de error en pantalla sin anunciar guardado exitoso ni sobrescribir el contenido existente.

## Resultados de pruebas manuales

| ID | Prueba | Resultado obtenido | Estado |
| :--- | :--- | :--- | :--- |
| P1 | Iniciar con alias vacío o solo espacios | La partida no inicia y pide un alias válido | Aprobada |
| P2 | Confirmar sin opción y repetir clic al acertar | Exige selección previa y suma solo 10 puntos | Aprobada |
| P3 | Terminar con 7 aciertos y 3 errores | Muestra 7 aciertos, 3 errores, 70 puntos y 1 registro | Aprobada |
| P4 | Volver a jugar y responder todo mal | Reinicia en cero, termina con 0 y conserva el historial | Aprobada |
| P5 | Historial con 50, 90, 90, 20, 80 y 100 al reiniciar | Muestra top 5 en orden y deja primero el 90 anterior | Aprobada |
| P6 | Iniciar copia sin archivo de historial previo | Abre sin error y guarda la primera partida al terminar | Aprobada |
| P7 | Provocar fallo de lectura o escritura en datos | Muestra error claro, no anuncia éxito ni vacía el archivo | Aprobada |

## Uso con teclado y prueba con un compañero

Toda la partida se recorre con teclado: el campo de alias recibe el foco al iniciar, `Enter` comienza la partida, las teclas `1` a `4` o `Tab` permiten elegir una opción, `Confirmar` evalúa la respuesta y `Enter` avanza hasta el cierre y el reinicio.

Al probar el flujo completo con teclado y en pantalla estrecha de 375 px, se detectó que tras confirmar una respuesta había que pulsar `Tab` varias veces para avanzar a la siguiente pregunta y que alias largos podían ensanchar la tabla. Se agregó selección directa con teclas `1` a `4`, foco automático en el botón de avance tras confirmar y contenedor desplazable para la tabla.

## Paradigma y estructuras de datos

Se combinó programación orientada a objetos en `Pregunta` y `Partida` para encapsular estado y reglas del juego, junto con programación dirigida por eventos en Vue para responder a formularios, clics y teclado.

El código se organiza en tres capas: interfaz en `trivia-go/src/components` y `views`, lógica en `models`, `data` y `services/clasificacion.js`, y datos en `server/almacenamiento.js` e `index.js`. Para los datos se usan arreglos en el banco de preguntas y el ordenamiento del top 5, un objeto diccionario `respuestas` indexado por `id` de pregunta dentro de `Partida` para impedir respuestas duplicadas, y un archivo JSON para persistencia local.
