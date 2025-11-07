class Tarifa {
  constructor(preco, minutos) {
    this.preco = preco;
    this.minutos = minutos;
  }
}

class Parquimetro {
  constructor(tarifas) {
    this.tarifas = tarifas;
  }

  calcular(valorPago) {
    const mensagem = document.getElementById("mensagem");
    const resultado = document.getElementById("resultado");

    if (isNaN(valorPago)) {
      mensagem.textContent = "Digite um valor.";
      resultado.textContent = "";
      return;
    }

    if (valorPago < 1.0) {
      mensagem.textContent = "Valor insuficiente";
      resultado.textContent = "";
      return;
    }

    let escolhida = null;
    for (const t of this.tarifas) {
      if (t.preco <= valorPago && (!escolhida || t.preco > escolhida.preco)) {
        escolhida = t;
      }
    }

    if (!escolhida) {
      mensagem.textContent = "Valor insuficiente";
      resultado.textContent = "";
      return;
    }

    const troco = Number((valorPago - escolhida.preco).toFixed(2));
    mensagem.textContent = "";

    const fmt = (n) =>
      n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    resultado.textContent = `Tempo: ${escolhida.minutos} min - Troco: ${fmt(
      troco
    )}`;
  }
}
const tarifas = [
  new Tarifa(1.0, 30),
  new Tarifa(1.75, 60),
  new Tarifa(3.0, 120),
];

window.parquimetro = new Parquimetro(tarifas);
