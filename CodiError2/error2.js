let expresion = /^\s*([+-]?\d+(\.\d+)?)\s*([+\-*/%])\s*([+-]?\d+(\.\d+)?)\s*$/;

try {
    let operacion = prompt("Introdueix una operació:");

    if (operacion === null) {
        throw new Error("Has cancel·lat l'operació");
    }

    let datos = operacion.match(expresion);

    if (!datos) {
        throw new Error("L'expressió no és vàlida");
    }

    let a = Number(datos[1]);
    let op = datos[3];
    let b = Number(datos[4]);
    let resultado;

    switch (op) {
        case "+":
            resultado = a + b;
            break;

        case "-":
            resultado = a - b;
            break;

        case "*":
            resultado = a * b;
            break;

        case "/":
            if (b === 0) {
                throw new Error("No es pot dividir entre zero");
            }
            resultado = a / b;
            break;

        case "%":
            if (b === 0) {
                throw new Error("No es pot calcular el mòdul entre zero");
            }
            resultado = a % b;
            break;
    }

    console.log("Resultat: " + resultado);
    document.body.textContent = "Resultat: " + resultado;

} catch (error) {
    console.error("Error: " + error.message);
    document.body.textContent = "Error: " + error.message;
}
