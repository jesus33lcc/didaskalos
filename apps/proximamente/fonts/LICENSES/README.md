# Licencias de las fuentes

Las cuatro familias que usa esta página son software libre bajo la **SIL Open Font License 1.1**. El texto completo de la licencia acompaña a cada una en este mismo directorio, como exige la propia OFL.

| Familia | Papel en el diseño | Copyright |
|---|---|---|
| [GFS Didot](GFS-Didot.txt) | el griego | Takis Katsoulidis y George D. Matthiopoulos |
| [Gentium Plus](Gentium-Plus.txt) | prosa editorial | SIL International |
| [Hanken Grotesk](Hanken-Grotesk.txt) | interfaz | The Hanken Grotesk Project Authors |
| [Spline Sans Mono](Spline-Sans-Mono.txt) | notación (citas, transliteración) | The Spline Sans Mono Project Authors |

Los datos de copyright están tomados de los propios ficheros, de la tabla `name` de cada fuente, no transcritos de memoria.


## De dónde salen los binarios

Los `.woff2` del directorio de arriba son los subconjuntos por alfabeto que publica Google Fonts (`greek`, `greek-ext`, `latin`, `latin-ext`), copiados **sin modificar** y servidos desde este mismo dominio en lugar de desde `fonts.gstatic.com`: así la página no delata ante un tercero a quien la visita.

Cada `@font-face` de `../../fonts.css` declara el `unicode-range` que le corresponde, de modo que el navegador solo descarga el alfabeto que de verdad tiene que pintar.
