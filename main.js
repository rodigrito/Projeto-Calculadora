//Referência para o campo da tela (display)

const tela = document.getElementById("tela")
//Adicionsa um número ou operadaor na tela
function adicionarValor(valor) {
    tela.value += valor
}
//Limpar toda a tela
function limparTela() {
    tela.value = ""
}

//Apagar o último caractere da tela

function apagarUltimo() {
    tela.value = tela.value.slice(0, -1)
}

//Calcular o resultado

function calcularResultado() {
    /*tentar executar um código*/
    try {
        tela.value = eval(tela.value)
    } catch (erro) {
        tela.value = "Error"
    }
}

document.addEventListener("keydown", function (evento) {
    const tecla = evento.key
    if("0123456789+-*/.".includes (tecla)){
    adicionarValor(tecla)
    }

    if(tecla === "Enter" || tecla === "="){
        calcularResultado();
    }

    if (tecla === "Escape"){
        limparTela();
    }

    if (tecla === "Backspace"){
        apagarUltimo();
    }

})
