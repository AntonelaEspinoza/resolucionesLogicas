/**
 * Funcion 1: Devuelve un valot
 * Calcula la puntacion final al multiplicar el total valor 
 * @param {number} aciertos - El numero de respuestas correctas.
 * @param {number} valor_acierto - El valor de cada acierto.
 * @returns {number} - La puntuacion final.
 */
function calcularPuntuacionFinal(aciertos, valor_acierto) {
    let puntacion_final = aciertos * valor_acierto;
    return puntacion_final;
}
/**
 * Funcion 2: Realiza una accion (No devuelve un valor)
 * Muestraun mensaje en el documentp HTML
 * @param {string} nombre_usuario - El nombre de la persona a saludar.
 */
function mostrarSaludo(nombre_usuario) {
    // Busca un elemento en el HTML con el ID 'resultado_saludo'
    const elemento_saludo = document.getElementById('resultado_saludo')

    // Cambia el contenido de ese elemento
    elemento_saludo.textContent = "¡Hola," + nombre_usuario + "¡ es un placer saludarte!";

}
