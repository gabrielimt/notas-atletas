let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function processaAtletas(objAtletas) {
  for (let i = 0; i < objAtletas.length; i++) {
    const atleta = objAtletas[i];
    const notasOriginais = atleta.notas;
    
    let notasOrdenadas = notasOriginais.slice(); 
    
    notasOrdenadas.sort((a, b) => a - b);
    
    let notasValidas = notasOrdenadas.slice(1, 4);
    
    let somaNotasValidas = 0;
    
    notasValidas.forEach(nota => {
      somaNotasValidas += nota;
    });
    
    const mediaValida = somaNotasValidas / notasValidas.length;
    
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${notasOriginais.join(',')}`); 
    console.log(`Média Válida: ${mediaValida}`);
    console.log(""); 
  }
}

processaAtletas(atletas);