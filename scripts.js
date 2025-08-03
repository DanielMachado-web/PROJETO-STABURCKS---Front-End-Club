let imagem = document.querySelector(".starbucks")
let circulo = document.querySelector(".circulo")
let botoesMenu = document.querySelectorAll(".botao-menu")

function trocaImagem(endereco) {
    imagem.src = endereco
}

function trocaCor(cor) {
    circulo.style.background = cor
    document.documentElement.style.setProperty('--bg-color', cor + '50')
}

botoesMenu.forEach(botao => {
    botao.addEventListener('mouseenter', () => {
        document.documentElement.style.setProperty('--current-hover-color', botao.dataset.hoverColor)
    })
})

botoesMenu.forEach(botao => {
    botao.addEventListener('mouseleave', () => {
        document.documentElement.style.setProperty('--current-hover-color', 'transparent')
    })
})

let botaoMenu = document.querySelector(".botao-menu")
let menu = document.querySelector(".menu")

botaoMenu.addEventListener('click', () => {
    menu.classList.toggle('active')
})