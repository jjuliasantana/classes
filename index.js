class heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }
  atacar() {
    let ataque;
    switch (this.tipo) {
      case "mago":
        ataque = "usou magia";
        break;
      case "guerreiro":
        ataque = "usou espada";
        break;
      case "monge":
        ataque = "usou artes mariciais";
        break;
      case "ninja":
        ataque = "usou shuriken";
        break;
      default:
        ataque = "deu um tapinha";
    }
    console.log(`o ${this.tipo} ${ataque}.`);
  }
}
let mago = new heroi("Gandalf", 300, "mago");
let guerreiro = new heroi("Aragorn", 87, "guerreiro");
let monge = new heroi("Liu Kang", 25, "monge");
let ninja = new heroi("Naruto", 16, "ninja");
let fada = new heroi("Tinkerbell", 20, "fada");

mago.atacar();
guerreiro.atacar();
monge.atacar();
ninja.atacar();
fada.atacar();
