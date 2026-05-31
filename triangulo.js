function calcularArea() {
    let valor1 = parseFloat(document.getElementById('inputBase').value);
    let valor2 = parseFloat(document.getElementById('inputAltura').value);

    // Fórmula correta da área do triângulo
    let area = (valor1 * valor2) / 2;

    // Remove resultado anterior se existir
    let resultadoAntigo = document.getElementById("divResultado");
    if (resultadoAntigo) {
        resultadoAntigo.parentNode.removeChild(resultadoAntigo);
    }

    // Cria novo container de resultado
    let divCalculo = document.getElementById("divCalculo");
    let divResultado = document.createElement("div");
    divResultado.setAttribute("id", "divResultado");
    divCalculo.appendChild(divResultado);

    // Label
    let labelResultado = document.createElement("label");
    labelResultado.setAttribute("id", "labelResultado");
    labelResultado.innerHTML = "Resultado:";
    divResultado.appendChild(labelResultado);

    // Input com resultado
    let inputResultado = document.createElement("input");
    inputResultado.setAttribute("id", "inputResultado");
    inputResultado.setAttribute("disabled", true);
    inputResultado.setAttribute("value", area);
    divResultado.appendChild(inputResultado);
}

function verificarValor() {
    let valor1 = parseFloat(document.getElementById('inputBase').value);
    let valor2 = parseFloat(document.getElementById('inputAltura').value);

    if (valor1 === 0 || isNaN(valor1)) {
        document.getElementById('inputBase').value = "";
    }
    if (valor2 === 0 || isNaN(valor2)) {
        document.getElementById('inputAltura').value = "";
    }

    if (valor1 && valor2) {
        calcularArea();
    }
}
