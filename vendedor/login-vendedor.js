
const usuarioCorreto = "VENDEDORES";
const senhaCorreta = "531";

const formulario = document.getElementById("form-login-vendedor");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;

    if (usuario === usuarioCorreto && senha === senhaCorreta) {

        window.location.href = "painel-vendedor.html";

    } else {

        alert("Usuário ou senha incorretos!");

    }
});
