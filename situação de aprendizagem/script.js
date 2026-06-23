// Elementos
let botao = document.querySelector("#cadastrar");
let mensagem = document.querySelector("#mensagem");

let nome = document.querySelector("#nome");
let email = document.querySelector("#email");
let senha = document.querySelector("#senha");
let endereco = document.querySelector("#endereco");
let toggleSenha = document.querySelector("#toggleSenha");


// Mostrar / ocultar senha
toggleSenha.onclick = () => {
    let visivel = senha.type === "password";
    senha.type = visivel ? "text" : "password";
    toggleSenha.src = visivel ? "olho-fechado.png" : "olho-aberto.png";
};


// Função de validação genérica
function validar(input, condicao, msgErro, msgOk = "") {
    let erro = input.parentElement.classList.contains("senha-box")
        ? input.parentElement.nextElementSibling
        : input.nextElementSibling;

    if (!condicao) {
        erro.textContent = msgErro;
        erro.style.color = "red";
        input.className = "erro";
    } else {
        erro.textContent = msgOk;
        erro.style.color = msgOk ? "green" : "";
        input.className = "sucesso";
    }
}


//  Validações em tempo real
nome.oninput = () => validar(nome, nome.value.length >= 3, "Nome inválido");
email.oninput = () => validar(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value), "Email inválido");
senha.oninput = () => validar(senha, senha.value.length >= 6, "Senha fraca", "Senha valida", "  ");
endereco.oninput = () => validar(endereco, endereco.value.length >= 5, "Endereço incorreto");


//  Máscara de telefone
function mascara(input) {
    input.oninput = () => {
        let v = input.value.replace(/\D/g, "").slice(0, 11);

        if (v.length > 6) input.value = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
        else if (v.length > 2) input.value = `(${v.slice(0,2)}) ${v.slice(2)}`;
        else input.value = v ? `(${v}` : "";
    };
}

// aplicar nos existentes
document.querySelectorAll(".telefone").forEach(mascara);


// Adicionar telefone
document.querySelector("#addTelefone").onclick = () => {
    let div = document.createElement("div");
    div.className = "campo";

    div.innerHTML = `
        <input type="text" class="telefone" placeholder="Telefone">
        <button type="button" onclick="this.parentElement.remove()">X</button>
    `;

    document.querySelector("#telefones").appendChild(div);
    mascara(div.querySelector("input"));
};


// Cadastro
botao.onclick = () => {
    let valido = [nome, email, senha, endereco].every(i => i.className === "sucesso");

    mensagem.textContent = valido
        ? "Cadastrado com sucesso!"
        : "Preencha corretamente os campos!";

    mensagem.style.color = valido ? "green" : "red";
};