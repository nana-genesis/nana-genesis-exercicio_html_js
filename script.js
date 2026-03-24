document.getElementById('meuFormulario').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o envio padrão do formulário
    
    // Obtém os valores dos campos
    const campoA = parseFloat(document.getElementById('campoA').value);
    const campoB = parseFloat(document.getElementById('campoB').value);
    
    const mensagemDiv = document.getElementById('mensagem');
    
    // Valida se os campos são números válidos
    if (isNaN(campoA) || isNaN(campoB)) {
        exibirMensagem('Por favor, preencha ambos os campos com números válidos!', 'error');
        return;
    }
    
    // Verifica se o número B é maior que o número A
    if (campoB > campoA) {
        exibirMensagem(`✅ Sucesso! O número ${campoB} é maior que ${campoA}. Formulário válido!`, 'success');
    } else {
        exibirMensagem(`❌ Erro! O número ${campoB} não é maior que ${campoA}. Formulário inválido!`, 'error');
    }
});

function exibirMensagem(mensagem, tipo) {
    const mensagemDiv = document.getElementById('mensagem');
    mensagemDiv.textContent = mensagem;
    mensagemDiv.className = `message ${tipo}`;
    mensagemDiv.style.display = 'block';
    
    // Opcional: rolar suavemente até a mensagem
    mensagemDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}