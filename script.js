const nomes = ["Ana", "Bruno", "Jose", "Lucas"];

function verificarNome(){
    let nomesDigitados = document.getElementById("nomeInput").value.trim();

    let resultado = document.getElementById("resultado");

    if(nomesDigitados === ""){
        resultado.innerHTML = "Digite um Nome";
    alert("Digite um nome")
}
    
    if(nomes.includes(nomesDigitados)){
        resultado.innerHTML = "Nome cadastrado"
    }
    else {
        resultado.innerHTML = "Nome não cadastrado"
    }

    document.getElementById("nomeInput").value = "";
}