const API_URL = 'http://localhost:3000';

const form = document.getElementById('pessoa-form');
const nomeInput = document.getElementById('nome');
const sobrenomeInput = document.getElementById('sobrenome');
const pessoasLista = document.getElementById('pessoas-lista');
const pessoaIdInput = document.getElementById('pessoa-id');
const cancelarEdicaoBtn = document.getElementById('cancelar-edicao');

// Listar pessoas
async function listarPessoas() {
    const res = await fetch(`${API_URL}/listar`);
    const pessoas = await res.json();

    pessoasLista.innerHTML = '';
    pessoas.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${p.nome} ${p.sobrenome}</h3>
            <p>ID: ${p.id}</p>
            <div class="card-buttons">
                <button class="edit" onclick="editarPessoa(${p.id}, '${p.nome}', '${p.sobrenome}')">Editar</button>
                <button class="delete" onclick="deletarPessoa(${p.id})">Deletar</button>
            </div>
        `;
        pessoasLista.appendChild(card);
    });
}

// Criar ou atualizar pessoa
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nome = nomeInput.value;
    const sobrenome = sobrenomeInput.value;
    const id = pessoaIdInput.value;

    if (id) {
        await fetch(`${API_URL}/atualizar/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ nome, sobrenome })
        });
        pessoaIdInput.value = '';
    } else {
        await fetch(`${API_URL}/criar`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ nome, sobrenome })
        });
    }

    form.reset();
    listarPessoas();
});

// Editar pessoa
function editarPessoa(id, nome, sobrenome) {
    pessoaIdInput.value = id;
    nomeInput.value = nome;
    sobrenomeInput.value = sobrenome;
}

// Cancelar edição
cancelarEdicaoBtn.addEventListener('click', () => {
    pessoaIdInput.value = '';
    form.reset();
});

// Deletar pessoa
async function deletarPessoa(id) {
    if (confirm('Tem certeza que deseja deletar essa pessoa?')) {
        await fetch(`${API_URL}/deletar/${id}`, { method: 'DELETE' });
        listarPessoas();
    }
}

// Inicializar lista
listarPessoas();
