const alunos = [
    {
        nome: "Ana",
        nota1: 8,
        nota2: 7
    },
    {
        nome: "Bruno",
        nota1: 6,
        nota2: 5
    },
    {
        nome: "Carlos",
        nota1: 9,
        nota2: 8
    },
    {
        nome: "Daniela",
        nota1: 10,
        nota2: 11
    }
];

//MEDIA
function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

//NOTA
function notaValida(nota) {
 return typeof nota === "number" && nota >= 0 && nota <= 10;
}

// REPETIÇÃO
for (let i = 0; i < alunos.length; i++) {

    // Guarda os dados do aluno atual
    let aluno = alunos[i];

    console.log("Nome: " + aluno.nome);

    // NOTAS VÁLIDAS
    if (notaValida(aluno.nota1) && notaValida(aluno.nota2)) {

        
        let media = calcularMedia(aluno.nota1, aluno.nota2);

        console.log("Média: " + media);

        
        if (media >= 7) {
            console.log("Situação: Aprovado");
        } else {
            console.log("Situação: Reprovado");
        }

    } else {
        console.log("Situação: Notas inválidas.");
    }

    console.log("----------------------");
}

