// CAPA DE LOGICA DE NEGOCIO


// Función que coordina y asigna los valores para la operación de una simple suma
function sumar() {//3.-🗣️FLUJO DE EJECUCION: Se ejecuta sumar()
    
    
    // Primeramente se capturan los dos valores que se asignan en la capa de presentación (index.html)
    // Obtiene el valor del input num1 y lo convierte a número
    let a = parseInt(document.getElementById("num1").value);//4.-🗣️FLUJO DE EJECUCION: captura los valores()

    
    // Obtiene el valor del input num2 y lo convierte a número
    let b = parseInt(document.getElementById("num2").value);//4.-🗣️FLUJO DE EJECUCION: captura los valores()
    
    
    // Seguido de eso llama a la capa de datos (archivo datos.js)
    // Envía estos dos valores a la función dentro de datos.js "obtenerResultado()""
    let resultado = obtenerResultado(a, b);//5.-🗣️FLUJO DE EJECUCION: sumar() llama a la función obtenerResultado() desde datos.js
    
    // Al final actualiza la capa de presentación con el resultado.
    // Muestra el resultado en el elemento <p id="resultado">
    document.getElementById("resultado").innerText = "Resultado: " + resultado;//6.-🗣️FLUJO DE EJECUCION: Se actualizan los valores y muestra el resultado()
}