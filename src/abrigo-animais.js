// ===========================
// Funções auxiliares (topo do arquivo)
// ===========================

// Verifica se array1 contém todos os elementos de array2 na mesma ordem
function isSubsequence(array1, array2) {
  let i = 0;
  for (const item of array1) {
    if (item === array2[i]) i++;
    if (i === array2.length) return true;
  }
  return i === array2.length;
}

// Verifica se array1 contém todos os elementos de array2, sem se importar com ordem
function containsAll(array1, array2) {
  return array2.every(item => array1.includes(item));
}

// Verifica se há duplicados em um array
function hasDuplicates(array) {
  return new Set(array).size !== array.length;
}

// ===========================
// Classe AbrigoAnimais
// ===========================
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
    // 1️⃣ Transformar entradas em arrays
    const p1 = brinquedosPessoa1.split(",").map(b => b.trim());
    const p2 = brinquedosPessoa2.split(",").map(b => b.trim());
    const ordem = ordemAnimais.split(",").map(a => a.trim());

    // 2️⃣ Validações iniciais

    // Verifica animais duplicados ou inválidos
    for (const animal of ordem) {
      if (!this.animais[animal]) return { erro: "Animal inválido" };
    }
    if (hasDuplicates(ordem)) return { erro: "Animal inválido" };

    // Verifica brinquedos duplicados ou inválidos
    const todosBrinquedos = new Set();
    for (const a in this.animais) {
      this.animais[a].brinquedos.forEach(b => todosBrinquedos.add(b));
    }
    if (hasDuplicates(p1) || hasDuplicates(p2)) return { erro: "Brinquedo inválido" };
    for (const b of [...p1, ...p2]) {
      if (!todosBrinquedos.has(b)) return { erro: "Brinquedo inválido" };
    }

    // 3️⃣ Variáveis de controle
    const resultado = [];
    let adotadosP1 = 0;
    let adotadosP2 = 0;

    // 4️⃣ Processar cada animal
    for (const nome of ordem) {
      const animal = this.animais[nome];
      let adotouP1 = false;
      let adotouP2 = false;

      // Lógica para Loco (não se importa com ordem, precisa de companhia)
      if (nome === "Loco") {
        adotouP1 = containsAll(p1, animal.brinquedos) && (adotadosP1 > 0);
        adotouP2 = containsAll(p2, animal.brinquedos) && (adotadosP2 > 0);
      } else if (animal.tipo === "gato") {
        // Gatos só podem ir se a pessoa cumprir 100% da sequência
        adotouP1 = isSubsequence(p1, animal.brinquedos);
        adotouP2 = isSubsequence(p2, animal.brinquedos);
      } else {
        // Cães e outros animais
        adotouP1 = isSubsequence(p1, animal.brinquedos);
        adotouP2 = isSubsequence(p2, animal.brinquedos);
      }

      // Limite máximo de 3 animais por pessoa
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
        dono = "abrigo"; // ambos aptos → abrigo
      }

      resultado.push(`${nome} - ${dono}`);
    }

    // 5️⃣ Retornar lista ordenada alfabeticamente
    return { lista: resultado.sort() };
  }
}

// Export necessário para os testes funcionarem
export { AbrigoAnimais as AbrigoAnimais };
