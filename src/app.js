document.addEventListener('DOMContentLoaded', () => {
    carregarFrutiferas();
    document.getElementById('formFrutifera').addEventListener('submit', salvarFrutifera);
});

function salvarFrutifera(event) {
    event.preventDefault();

    const novaFrutifera = {
        id: Date.now(),
        nomePopular: document.getElementById('nomePopular').value,
        nomeCientifico: document.getElementById('nomeCientifico').value,
        producao: document.getElementById('producao').value,
        dataPlantio: document.getElementById('dataPlantio').value
    };

    let frutiferas = JSON.parse(localStorage.getItem('frutiferas')) || [];
    frutiferas.push(novaFrutifera);
    localStorage.setItem('frutiferas', JSON.stringify(frutiferas));

    document.getElementById('formFrutifera').reset();
    bootstrap.Modal.getInstance(document.getElementById('modalCadastro')).hide();
    
    carregarFrutiferas();
}

function carregarFrutiferas() {
    const container = document.getElementById('containerCards');
    container.innerHTML = '';
    
    const frutiferas = JSON.parse(localStorage.getItem('frutiferas')) || [];

    if (frutiferas.length === 0) {
        container.innerHTML = '<p class="text-muted">Nenhuma frutífera cadastrada.</p>';
        return;
    }

    frutiferas.forEach(planta => {
        const idadeMeses = calcularIdadeEmMeses(planta.dataPlantio);
        const dataFormatada = planta.dataPlantio.split('-').reverse().join('/');

        const card = `
            <div class="col-md-4 mb-4">
                <div class="card shadow-sm border-success h-100">
                    <div class="card-header bg-success text-white fw-bold">${planta.nomePopular}</div>
                    <div class="card-body">
                        <p class="mb-1"><strong>Científico:</strong> <em>${planta.nomeCientifico}</em></p>
                        <p class="mb-1"><strong>Produção:</strong> ${planta.producao} Kg/safra</p>
                        <p class="mb-1"><strong>Plantio:</strong> ${dataFormatada}</p>
                        <p class="mb-1"><strong>Idade:</strong> ${idadeMeses} meses</p>
                        <hr><small class="text-muted">ID: ${planta.id}</small>
                    </div>
                </div>
            </div>`;
        container.innerHTML += card;
    });
}

function calcularIdadeEmMeses(data) {
    const plantio = new Date(data);
    const hoje = new Date();
    let meses = (hoje.getFullYear() - plantio.getFullYear()) * 12;
    meses -= plantio.getMonth();
    meses += hoje.getMonth();
    return meses <= 0 ? 0 : meses;
}