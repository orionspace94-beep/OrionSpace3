// CONTROLADOR DO MODAL DE DETALHES DE NOVIDADES/FOGUETES
const modal = document.getElementById('detailsModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function verDetalhes(titulo, descricao) {
    modalTitle.innerText = titulo;
    modalBody.innerText = descricao;
    modal.style.display = 'flex';
}

function fecharModal() {
    modal.style.display = 'none';
}

// Fechar se o usuário clicar fora do card do modal
window.onclick = function(event) {
    if (event.target == modal) {
        fecharModal();
    }
}

// PROCESSAMENTO DO FORMULÁRIO (VIA AJAX PARA O GITHUB PAGES)
document.getElementById('orionContactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede a página de dar reload e quebrar no GitHub Pages

    const form = e.target;
    const statusBox = document.getElementById('formStatus');
    const btnText = document.getElementById('btnText');
    
    // Atualiza estado do botão para o usuário saber que está processando
    btnText.innerText = "Enviando Relatório...";
    statusBox.style.display = "block";
    statusBox.style.backgroundColor = "rgba(157, 78, 221, 0.1)";
    statusBox.style.color = "#9d4edd";
    statusBox.innerText = "Conectando aos servidores de e-mail da OrionSpace...";

    const formData = new FormData(form);

    // Envia os dados assincronamente para a API gateway do Formspree
    fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            // Sucesso absoluto
            statusBox.style.backgroundColor = "rgba(0, 240, 170, 0.15)";
            statusBox.style.color = "#00f0aa";
            statusBox.innerText = "Sucesso! Seu comentário foi enviado diretamente para orionspace94@gmail.com";
            form.reset(); // Limpa as caixas de texto
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    statusBox.innerText = data.errors.map(error => error.message).join(", ");
                } else {
                    statusBox.innerText = "Erro ao enviar. Verifique se o ID do formulário está correto.";
                }
                statusBox.style.backgroundColor = "rgba(255, 77, 109, 0.15)";
                statusBox.style.color = "#ff4d6d";
            });
        }
    }).catch(error => {
        statusBox.style.backgroundColor = "rgba(255, 77, 109, 0.15)";
        statusBox.style.color = "#ff4d6d";
        statusBox.innerText = "Erro de rede. Verifique sua conexão com a internet.";
    }).finally(() => {
        btnText.innerText = "Enviar Mensagem";
    });
});