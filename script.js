console.log("Saídas de Teste: \n")


// Imagens aparecendos aos poucos
const imagens = document.querySelectorAll('.hidden');

// Saber quande ele aparece na tela
const observador = new IntersectionObserver((entries) => {
    entries.forEach((logo) => {
        if(logo.isIntersecting) {
            logo.target.classList.add('show');
        } 
    });
});

// Delay pra ir aparecendo aca aos poucos
imagens.forEach((logo, i) => { logo.style.transitionDelay =  `${i * 0.2}s`; });
imagens.forEach((logo) => { observador.observe(logo); });

// Efeito de Digitação
const texto = document.querySelectorAll('.texto')
console.log(texto)

function digitar(frase) {
    frase.forEach((element) => {
    const newFrase = element.innerHTML.split('')
    element.innerHTML = ""

    newFrase.forEach((item, i) => {
        setTimeout(() => element.innerHTML += item, i * 60) // Tempo baseado na posição da letra
    }) 
    // Ver a frase separada
    console.log(newFrase)
    })
}
digitar(texto)

// Idade atualizando automaticamente
let hoje = new Date()
const aniversario = new Date(2009, 5, 26)
let diferencaMs = hoje - aniversario
let idade = (diferencaMs / (1000*60*60*24*360)).toFixed(0)
console.log(idade)

document.querySelector('#idade').textContent = idade;


// ===================================================================
// VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO
// ===================================================================

// Referências aos elementos usados na validação e no modal
const formContato = document.querySelector('#formContato');
const modalOverlay = document.querySelector('#modalOverlay');
const modalBox = document.querySelector('#modalBox');
const modalMensagem = document.querySelector('#modalMensagem');
const modalFechar = document.querySelector('#modalFechar');

// Expressão regular simples para validar o formato "usuario@dominio.com"
// - [^\s@]+  -> um ou mais caracteres que não sejam espaço nem "@" (parte antes do @)
// - @        -> exige o "@" literal
// - [^\s@]+  -> domínio (ex: gmail)
// - \.       -> exige o ponto literal
// - [^\s@]+  -> extensão do domínio (ex: com)
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mostra o modal com uma mensagem e um estilo (sucesso ou erro)
function exibirModal(mensagem, tipo) {
    modalMensagem.textContent = mensagem;

    // Remove classes de estilo anteriores para não acumular sucesso+erro juntos
    modalBox.classList.remove('sucesso', 'erro');
    modalBox.classList.add(tipo);

    // Exibe o modal (a classe "show" é quem controla display:flex no CSS)
    modalOverlay.classList.add('show');
}

// Esconde o modal
function fecharModal() {
    modalOverlay.classList.remove('show');
}

// Fecha o modal ao clicar no botão "OK"
modalFechar.addEventListener('click', fecharModal);

// Fecha o modal também se o usuário clicar fora da caixa (na área escurecida)
modalOverlay.addEventListener('click', (evento) => {
    if (evento.target === modalOverlay) {
        fecharModal();
    }
});

// Permite fechar o modal com a tecla ESC, por acessibilidade
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') fecharModal();
});

if (formContato) {
    formContato.addEventListener('submit', (evento) => {
        // Impede o comportamento padrão do formulário (recarregar/navegar a página),
        // já que aqui o envio é apenas SIMULADO no front-end.
        evento.preventDefault();

        // Captura os campos obrigatórios do formulário
        const campoNome = formContato.querySelector('#nome');
        const campoEmail = formContato.querySelector('#email');
        const campoMensagem = formContato.querySelector('#mensagem');

        // .trim() remove espaços em branco no início/fim, evitando que
        // o usuário "engane" a validação digitando só espaços
        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();
        const mensagem = campoMensagem.value.trim();

        // 1) Verifica se todos os campos obrigatórios foram preenchidos
        if (nome === "" || email === "" || mensagem === "") {
            exibirModal("⚠️ Preencha todos os campos antes de enviar.", "erro");
            return; // interrompe aqui, não segue para o envio
        }

        // 2) Verifica se o e-mail está em um formato válido
        if (!regexEmail.test(email)) {
            exibirModal("⚠️ Informe um e-mail válido (ex: usuario@dominio.com).", "erro");
            return;
        }

        // 3) Simulação do envio: aqui, em um cenário real, entraria uma
        // chamada a uma API (fetch/AJAX). Por enquanto só registramos no console.
        console.log("Formulário validado — envio simulado com sucesso:", { nome, email, mensagem });

        // 4) Limpa todos os campos do formulário após o "envio"
        formContato.reset();

        // 5) Informa o usuário de que a mensagem foi enviada com sucesso
        exibirModal("✅ Mensagem enviada com sucesso!", "sucesso");
    });
}

