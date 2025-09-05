function isSubsequence(array1, array2) {
  let i = 0;
  for (const item of array1) {
    if (item === array2[i]) i++;
    if (i === array2.length) return true;
  }
  return i === array2.length;
}

function containsAll(array1, array2) {
  return array2.every(item => array1.includes(item));
}

function hasDuplicates(array) {
  return new Set(array).size !== array.length;
}

class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = brinquedosPessoa1.split(",").map(b => b.trim());
    const p2 = brinquedosPessoa2.split(",").map(b => b.trim());
    const ordem = ordemAnimais.split(",").map(a => a.trim());

    for (const animal of ordem) {
      if (!this.animais[animal]) return { erro: "Animal inválido" };
    }
    if (hasDuplicates(ordem)) return { erro: "Animal inválido" };

    const todosBrinquedos = new Set();
    for (const a in this.animais) {
      this.animais[a].brinquedos.forEach(b => todosBrinquedos.add(b));
    }
    if (hasDuplicates(p1) || hasDuplicates(p2)) return { erro: "Brinquedo inválido" };
    for (const b of [...p1, ...p2]) {
      if (!todosBrinquedos.has(b)) return { erro: "Brinquedo inválido" };
    }

    const resultado = [];
    let adotadosP1 = 0;
    let adotadosP2 = 0;

    for (const nome of ordem) {
      const animal = this.animais[nome];
      let adotouP1 = false;
      let adotouP2 = false;

      if (nome === "Loco") {
        adotouP1 = containsAll(p1, animal.brinquedos) && (adotadosP1 > 0);
        adotouP2 = containsAll(p2, animal.brinquedos) && (adotadosP2 > 0);
      } else if (animal.tipo === "gato") {
        adotouP1 = isSubsequence(p1, animal.brinquedos);
        adotouP2 = isSubsequence(p2, animal.brinquedos);
      } else {
        adotouP1 = isSubsequence(p1, animal.brinquedos);
        adotouP2 = isSubsequence(p2, animal.brinquedos);
      }

      if (adotadosP1 >= 3) adotouP1 = false;
      if (adotadosP2 >= 3) adotouP2 = false;

      let dono = "abrigo";
      if (adotouP1 && !adotouP2) {
        dono = "pessoa 1";
        adotadosP1++;
      } else if (adotouP2 && !adotouP1) {
        dono = "pessoa 2";
        adotadosP2++;
      } else if (adotouP1 && adotouP2) {
        dono = "abrigo";
      }

      resultado.push(`${nome} - ${dono}`);
    }

    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
