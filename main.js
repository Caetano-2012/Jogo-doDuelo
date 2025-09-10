function executarOpcao(escolha) {
    if(escolha === "ataque") {
        alert("Você atacou mas seu adversário revidou, você perdeu!");
    }
    else if(escolha === "defesa") {
        alert("Às vezes a defesa é o melhor ataque, você venceu!");
    }
    else {
        alert("Você fugiu mas seu adversário te alcançou, GAME OVER!");
    }
}