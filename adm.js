const CHAVE = 'usuariosODS';

function obter() { 
    return JSON.parse(localStorage.getItem(CHAVE)) || []; 
}

function salvar(lista) { 
    localStorage.setItem(CHAVE, JSON.stringify(lista)); 
}

function renderizar(filtro = '') {
    const listaElemento = document.getElementById('listaUsuarios');
    listaElemento.innerHTML = '';
    
    const itensMapeados = obter().map((u, indexOriginal) => ({ ...u, indexOriginal }));
    
    const itensFiltrados = itensMapeados.filter(u => 
        u.nome.toLowerCase().includes(filtro.toLowerCase()) || 
        u.email.toLowerCase().includes(filtro.toLowerCase())
    );

    itensFiltrados.forEach((u) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${u.data}</strong><br>${u.nome} - ${u.email} <button class="btn-excluir" data-id="${u.indexOriginal}">Excluir</button>`;
        listaElemento.appendChild(li);
    });

    document.querySelectorAll('.btn-excluir').forEach(btn => {
        btn.onclick = () => {
            if (confirm('Deseja excluir este registro?')) {
                const listaAtual = obter(); 
                const idParaExcluir = parseInt(btn.dataset.id, 10);
                listaAtual.splice(idParaExcluir, 1); 
                salvar(listaAtual); 
                renderizar(document.getElementById('pesquisa').value);
            }
        };
    });
}

document.getElementById('cadastrar').onclick = () => {
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    
    if (!nome || !email) { 
        alert('Preencha os campos.'); 
        return; 
    }
    
    const lista = obter();
    lista.push({ nome, email, data: new Date().toLocaleString('pt-BR') });
    salvar(lista); 
    renderizar(document.getElementById('pesquisa').value);
    
    nomeInput.value = ''; 
    emailInput.value = '';
};

document.getElementById('limpar').onclick = () => {
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
};

document.getElementById('apagarTudo').onclick = () => {
    if (confirm('Excluir todos os registros?')) {
        localStorage.removeItem(CHAVE);
        renderizar();
    }
};

document.getElementById('pesquisa').addEventListener('input', e => renderizar(e.target.value));

renderizar();