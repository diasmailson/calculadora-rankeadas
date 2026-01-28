class partidasRankeadas {
  constructor(qtdVitorias, qtdDerrotas) {
    this.qtdVitorias = qtdVitorias;
    this.qtdDerrotas = qtdDerrotas;
  }

  calcularSaldo() {
    return this.qtdVitorias - this.qtdDerrotas;
  }

  calcularNivel() {
    const saldo = this.calcularSaldo();

    if (saldo <= 10) {
      return "Ferro";
    } else if (saldo >= 11 && saldo <= 20) {
      return "Bronze";
    } else if (saldo >= 21 && saldo <= 50) {
      return "Prata";
    } else if (saldo >= 51 && saldo <= 80) {
      return "Ouro";
    } else if (saldo >= 81 && saldo <= 90) {
      return "Diamante";
    } else if (saldo >= 91 && saldo <= 100) {
      return "Lendario";
    } else {
      return "Imortal";
    }
  }

  exibirSaudacao() {
    const saldo = this.calcularSaldo();
    const nivel = this.calcularNivel();

    console.log(`O Herói tem saldo de ${saldo} está no nível de ${nivel}
`);
  }
}

let userOne = new partidasRankeadas(100, 5);
userOne.exibirSaudacao();
