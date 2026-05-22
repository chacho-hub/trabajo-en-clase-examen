# Bitacora Semana 11 - Manejo de archivos y datos simples

## Nombre del estudiante

Escribe tu nombre aqui.

## 1. Preparacion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri la carpeta en VS Code |Ejecute node -v y npm -v
Node.js y npm instalados correctamente
| Ejecute `node -v` y `npm -v` |Las dependencias se instalaron correctamente
| Ejecute `npm install` |Se Instalaron las librerias 
| Ejecute `npm run setup:libs` |Se copiaron las librerias a vendor
| Ejecute `npm run start` |El servidor inicio correctamente en localhost:5500
La estructura del proyecto cargo correctamente

## 2. Revision de librerias

| Libreria | ¿Cargo correctamente? | Evidencia o error encontrado |
|---|---|---|
| PapaParse |Si
El CSV se cargo correctamente
| Chart.js |Si
El grafico aparecio en pantalla
| SweetAlert2 |Si
Las alertas funcionaron correctamente
| Font Awesome |Si
Los iconos se visualizaron correctamente
| jsPDF |Si
El PDF se genero correctamente

## 3. Revision del archivo CSV

Archivo revisado: `data/produccion_base.csv`

| Registro | Problema encontrado       | Tipo de problema | Correccion propuesta 
|Papa,,12  |Campo vacio                |Dato incompleto   |Completar el dato faltante

## 4. Revision del archivo JSON

Archivo revisado: `data/inventario_base.json`

| Item | Problema encontrado | Tipo de problema | Correccion propuesta |
|cantidad: -5
Cantidad negativa
Valor invalido
Cambiar a valor positivo

## 5. Modificaciones realizadas en codigo

| Archivo | TODO o seccion modificada | Cambio realizado | Resultado obtenido |
|---|---|---|---|
| js/validators.js |Validaciones TODO-ESTUDIANTE
Se agregaron validaciones para campos vacios, negativos y texto invalido
Los errores fueron detectados correctamente
| js/reports.js |Exportacion PDF
Se completo la generacion del PDF con jsPDF
El PDF se descargo correctamente

## 6. Conclusiones

Escribe una conclusion de 8 a 12 lineas sobre la importancia de manejar archivos, datos simples e integridad de informacion.

Concluciones:
Durante esta actividad aprendi la importancia de validar datos antes de utilizarlos en una aplicacion web. Tambien entendi como funcionan los archivos CSV y JSON para almacenar informacion. Las validaciones permiten detectar errores como datos vacios, numeros negativos o tipos incorrectos. El uso de librerias como PapaParse y jsPDF facilita el manejo de archivos y reportes. Ademas, aprendi a ejecutar proyectos con Node.js y npm desde Visual Studio Code. Fue importante revisar la consola del navegador para identificar errores. El manejo correcto de la integridad de datos ayuda a evitar problemas en los sistemas. Tambien comprendi la importancia de generar evidencias y documentar el proceso realizado. Finalmente, esta practica permitio fortalecer conocimientos sobre desarrollo web y control de informacion.