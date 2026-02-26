class Parquimetro {

    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        if (this.valor < 1) {
            return {
                mensagem: "Valor insuficiente",
                tempo: 0,
                troco: 0
            };
        }

        if (this.valor >= 3) {
            return {
                mensagem: "Tempo concedido:",
                tempo: 120,
                troco: (this.valor - 3).toFixed(2)
            };
        }

        if (this.valor >= 1.75) {
            return {
                mensagem: "Tempo concedido:",
                tempo: 60,
                troco: (this.valor - 1.75).toFixed(2)
            };
        }

        return {
            mensagem: "Tempo concedido:",
            tempo: 30,
            troco: (this.valor - 1).toFixed(2)
        };
    }
}


const form = document.getElementById("formParquimetro");
const resultadoDiv = document.getElementById("resultado");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const valorInput = parseFloat(document.getElementById("valor").value);

    const parquimetro = new Parquimetro(valorInput);
    const resultado = parquimetro.calcularTempo();

    if (resultado.tempo === 0) {
        resultadoDiv.innerHTML = resultado.mensagem;
    } else {
        resultadoDiv.innerHTML = `
            ${resultado.mensagem} ${resultado.tempo} minutos <br>
            Troco: R$ ${resultado.troco}
        `;
    }
});