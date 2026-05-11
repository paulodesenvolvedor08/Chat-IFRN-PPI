const usuarios = [
    {
        usuario: "mimmarcelo",
        senha: "Teste123"
    },

    {
        usuario: "joao",
        senha: "123"
    },

    {
        usuario: "maria",
        senha: "456"
    },

    {
        usuario: "lucas",
        senha: "789"
    },

    {
        usuario: "ana",
        senha: "1010"
    }
];

let chatAtual = "turma";

function fazerLogin() {

    const usuario =
    document.getElementById("usuario").value;

    const senha =
    document.getElementById("senha").value;

    const usuarioValido =
    usuarios.find(function(user) {

        return user.usuario === usuario &&
               user.senha === senha;
    });

    if(usuarioValido) {

        document.getElementById("login-area")
        .style.display = "none";

        document.getElementById("chat-area")
        .style.display = "flex";

    } else {

        document.getElementById("mensagem")
        .innerText = "Usuário ou senha inválidos!";
    }
}

function abrirChat(chat) {

    chatAtual = chat;

    document.getElementById("turma")
    .style.display = "none";

    document.getElementById("jogos")
    .style.display = "none";

    document.getElementById(chat)
    .style.display = "flex";
}

function enviarMensagem() {

    const input =
    document.getElementById("mensagemInput");

    const texto = input.value;

    if(texto.trim() === "") {
        return;
    }

    const mensagem =
    document.createElement("div");

    mensagem.classList.add(
        "message",
        "sent"
    );

    mensagem.innerHTML =
    "<strong>Você:</strong> " + texto;

    document.getElementById(chatAtual)
    .appendChild(mensagem);

    input.value = "";
}

function sair() {

    document.getElementById("chat-area")
    .style.display = "none";

    document.getElementById("login-area")
    .style.display = "block";
}