function registrarUsuario(){
    event.preventDefault
    const nome=
    document.getElementById("name").value
    const email=
    document.getElementById("emailzera").value;
    const mensagem=
    document.getElementById("msg");
    if(nome === "" || email === "") {
        mensagem.textContent= "por favor, preencha os campos" ;
        return;
    }
    mensagem.textContent= "Ola!" + nome   + " seu nome e email " +  email  + "  foram registrados com sucesso!"

}

const botao= 
document.getElementById("btao");
botao.addEventListener("click", registrarUsuario);