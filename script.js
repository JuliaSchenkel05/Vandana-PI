
// Selecionar o formulário e a mensagem de status
const formulario = document.getElementById("formulario-orcamento");
const statusRascunho = document.getElementById("status-rascunho");

// Chave utilizada para guardar os dados no navegador
const chave = "rascunhoOrcamentoVandana";

// SALVAR OS DADOS
function salvarRascunho() {

    const dados = {};
// querySelectorAll seleciona todos os campos que possuem o atributo name
    const campos = formulario.querySelectorAll(
        "input[name], textarea[name], select[name]"
    );

// forEach percorre cada campo do formulário.
    campos.forEach(campo => {

        if (campo.type === "checkbox") {
            dados[campo.name] = campo.checked;
        } else {
            dados[campo.name] = campo.value;
        }

    });
// JSON.stringify transforma o objeto em texto para armazenar.
    localStorage.setItem(chave, JSON.stringify(dados));

    statusRascunho.textContent =
        "Rascunho salvo automaticamente!";
}

// RECUPERAR OS DADOS
function recuperarRascunho() {

    const dadosSalvos = localStorage.getItem(chave);

    if (!dadosSalvos) return;

    // try tenta executar a recuperação dos dados.
    // catch trata possíveis erros durante esse processo.
    try {

        const dados = JSON.parse(dadosSalvos);

        Object.keys(dados).forEach(nome => {

            const campo = formulario.querySelector(
                `[name="${nome}"]`
            );

            if (!campo) return;

            if (campo.type === "checkbox") {
                campo.checked = dados[nome];
            } else {
                campo.value = dados[nome];
            }

        });

        statusRascunho.textContent =
            "Encontramos seu orçamento anterior e recuperamos os dados!";

    } catch (erro) {

        statusRascunho.textContent =
            "Não foi possível recuperar o rascunho.";

    }
}

// DETECTAR ALTERAÇÕES NOS CAMPOS
formulario.addEventListener("input", salvarRascunho);

formulario.addEventListener("change", salvarRascunho);

// VALIDAR O ENVIO DO FORMULÁRIO
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    statusRascunho.textContent =
        "Formulário preenchido corretamente! " +
        "A solicitação ainda precisa ser conectada ao sistema de envio.";

});

// RECUPERAR OS DADOS AO ABRIR A PÁGINA
recuperarRascunho();


// INICIALIZAR O CARROSSEL SWIPER
const swiper = new Swiper(".carrossel-marcas", {

    loop: true,

    slidesPerView: 2,

    spaceBetween: 24,

    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true
    },

    // Ajustes para diferentes tamanhos de tela
    breakpoints: {
        600: {
            slidesPerView: 3
        },

        900: {
            slidesPerView: 5
        }
    }

});

