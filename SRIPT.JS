// Seleciona o botão e o corpo (body) da página
const botao = document.getElementById('botao-interativo');
const corpoPagina = document.body;

// Lista de cores aleatórias para o fundo
const cores = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8'];

// Função que muda a cor de fundo
botao.addEventListener('click', () => {
    // Escolhe uma cor aleatória da lista
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    
    // Aplica a cor ao background do body
    corpoPagina.style.backgroundColor = corAleatoria;
});
