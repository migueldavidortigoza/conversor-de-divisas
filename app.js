
// Función principal asincrónica
async function convertir() {
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const origen = document.getElementById("monedaOrigen").value;
    const destino = document.getElementById("monedaDestino").value;
    const resultadoElem = document.getElementById("resultado");
    
    // Validación de entrada
    if (isNaN(cantidad) || cantidad <= 0) {
        resultadoElem.textContent = "⚠️ ingresa una cantidad valida.";
        return;
    }

    try {
        // Solicitud a la API Exchangerate.hot
        const res = await fetch(`https://api.exchangerate.host/convert?from=${origen}&to=${destino}&amount=${cantidad}&access_key=187511ac21007abffd2252b5d6a4b68a`);
        const data = await res.json();

        console.log("RESPUESTA API:", data);
        

        // Validar si hay resultado
        if (!data.result) {
            resultadoElem.textContent = "❌ no se pudo obtener el valor de conversión.";
            return;
        } 

        // Mostrar resultado con formato de dos decimales
        resultadoElem.textContent = `💰 ${cantidad} ${origen} = ${data.result.toFixed(2)} ${destino}`;
    } catch (error) {
        // Captura de errores de red o de la API
        resultadoElem.textContent = "❌ Error al obtener los datos de conversión.";
        console.error("Error en la converción:", error);
    }
}