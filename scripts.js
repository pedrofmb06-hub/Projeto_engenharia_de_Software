// scripts.js (Versão Final, Completa e Corrigida - Integração Total)

// -----------------------------------------------------------
// 1. FUNÇÕES DE BASE (Leitura e Escrita no localStorage)
// -----------------------------------------------------------

function getDados(key, defaultValue = []) {
    const data = localStorage.getItem(key);
    try {
        if (data === null) {
            // Estoque é um objeto, o restante são arrays
            return key === 'estoque' ? {} : defaultValue; 
        }
        return JSON.parse(data);
    } catch (e) {
        console.error(`Erro ao ler ou parsear ${key} do localStorage:`, e);
        return defaultValue;
    }
}

function setDados(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error(`Erro ao salvar ${key} no localStorage:`, e);
    }
}

// -----------------------------------------------------------
// 2. FUNÇÕES ESPECÍFICAS DE ACESSO
// -----------------------------------------------------------

const getEstoque = () => getDados('estoque', {});
const setEstoque = (dados) => setDados('estoque', dados);
const getOrdensServico = () => getDados('ordensServico');
const setOrdensServico = (dados) => setDados('ordensServico', dados);
const getSolicitacoes = () => getDados('solicitacoes');
const setSolicitacoes = (dados) => setDados('solicitacoes', dados);
const getMovimentacoes = () => getDados('movimentacoes');
const setMovimentacoes = (dados) => setDados('movimentacoes', dados);

// Função de suporte para Login/Cadastro (Lógica de senha real)
function getUsuariosCadastrados() {
    const users = localStorage.getItem('usuariosCadastrados');
    const defaultUsers = {
        'admin@autoassis.com': { name: 'Pedro', password: 'admin123', isGerente: true }
    };
    
    let parsedUsers = users ? JSON.parse(users) : {};
    
    // Garante que o usuário Admin está sempre presente
    if (!parsedUsers.hasOwnProperty('admin@autoassis.com')) {
         parsedUsers = { ...parsedUsers, ...defaultUsers };
    }
    
    return parsedUsers;
}

// NOVO: Função auxiliar para salvar usuários
function setUsuariosCadastrados(users) {
    localStorage.setItem('usuariosCadastrados', JSON.stringify(users));
}


// -----------------------------------------------------------
// 3. INICIALIZAÇÕES (Dados de Teste)
// -----------------------------------------------------------

function inicializarEstoque() {
    if (!localStorage.getItem('estoque')) {
        const dadosIniciais = {
            'PEC-001': { id:'PEC-001', nome: 'Filtro de Óleo', categoria: 'Fluidos', quantidade: 5, min: 10, preco: 85.50, localizacao: 'Prateleira A1' },
            'PEC-002': { id:'PEC-002', nome: 'Lâmpada H4', categoria: 'Elétrica', quantidade: 15, min: 5, preco: 35.00, localizacao: 'Prateleira B2' },
            'PEC-003': { id:'PEC-003', nome: 'Amortecedor Traseiro', categoria: 'Suspensão', quantidade: 4, min: 3, preco: 280.00, localizacao: 'Prateleira D3' },
            'PEC-004': { id:'PEC-004', nome: 'Disco de Freio', categoria: 'Freios', quantidade: 8, min: 5, preco: 342.00, localizacao: 'Prateleira F1' },
            'PEC-005': { id:'PEC-005', nome: 'Pastilha de Freio', categoria: 'Freios', quantidade: 12, min: 10, preco: 180.00, localizacao: 'Prateleira F1' },
        };
        setDados('estoque', dadosIniciais);
        localStorage.setItem('lastPecaId', 5);
        console.log("Estoque inicial criado.");
    }
}

function inicializarOrdensServico() {
    if (!localStorage.getItem('ordensServico')) {
        const ordensIniciais = [
            { numero: "OS-001", status: "Concluído", cliente: "Maria Souza", emailCliente: "maria.souza@teste.com", veiculo: "Onix 2020", descricao: "Troca de óleo, filtros e revisão básica.", responsavel: "João", dataInicio: "2025-10-20", dataConclusao: "2025-10-21", custoTotal: 450.00 },
            { numero: "OS-002", status: "Em Andamento", cliente: "João Silva", emailCliente: "joao.silva@teste.com", veiculo: "Fiat Uno 2010", descricao: "Reparo no sistema de freios traseiro.", responsavel: "Pedro", dataInicio: "2025-10-22", dataConclusao: "2025-10-24", custoTotal: 684.00 },
            { numero: "OS-003", status: "Aguardando", cliente: "Carlos Pereira", emailCliente: "carlos.pereira@teste.com", veiculo: "Gol 2015", descricao: "Diagnóstico de falha elétrica.", responsavel: "Ana", dataInicio: "2025-10-24", dataConclusao: "2025-10-25", custoTotal: 700.00 },
            // OS de teste para Histórico do Cliente (TESTE@client.com)
            { numero: "OS-004", status: "Concluído", cliente: "Cliente Teste", emailCliente: "TESTE@client.com", veiculo: "Honda Civic", descricao: "Troca de amortecedores e alinhamento.", responsavel: "Pedro", dataInicio: "2025-10-01", dataConclusao: "2025-10-02", custoTotal: 1250.00 },
        ];
        setDados('ordensServico', ordensIniciais);
        localStorage.setItem('lastOS', 4);
        console.log("Ordens de Serviço iniciais criadas.");
    }
}

function inicializarSolicitacoes() {
    if (!localStorage.getItem('solicitacoes')) {
        const EMAIL_TESTE_INICIAL = "TESTE@client.com"; 

        const solicitacoesIniciais = [
            { id: 1, nomeCliente: "João Silva", emailCliente: "joao.silva@teste.com", telefone: "(99) 99999-9999", veiculo: "Fiat Uno", ano: "2010", placa: "AAA-0001", problema: "Barulho estranho no motor ao acelerar em marchas baixas.", urgencia: "Alta", status: "Aprovado", dataCriacao: new Date(Date.now() - 86400000 * 2).toLocaleDateString('pt-BR'), osNumero: 'OS-001' }, 
            { id: 2, nomeCliente: "Maria Souza", emailCliente: "maria.souza@teste.com", telefone: "(88) 88888-8888", veiculo: "Chevrolet Onix", ano: "2020", placa: "BBB-0002", problema: "Luz de injeção acesa no painel.", urgencia: "Média", status: "Em Análise", dataCriacao: new Date(Date.now() - 86400000).toLocaleDateString('pt-BR'), osNumero: 'OS-002' },
            { id: 3, nomeCliente: "Carlos Pereira", emailCliente: "carlos.pereira@teste.com", veiculo: "Volkswagen Gol", ano: "2015", placa: "CCC-0003", problema: "Troca de óleo e filtros de rotina.", urgencia: "Baixa", status: "Pendente", dataCriacao: new Date().toLocaleDateString('pt-BR'), osNumero: null },
            // Solicitação de teste para Orçamento (Aprovada, sem OS, com custo sugerido)
            { id: 4, nomeCliente: "Cliente Teste", emailCliente: EMAIL_TESTE_INICIAL, telefone: "(99) 99999-9999", veiculo: "Toyota Corolla", ano: "2020", placa: "YYY-9999", problema: "Ajuste na suspensão dianteira. Aguardando orçamento.", urgencia: "Média", status: "Aprovado", dataCriacao: new Date().toLocaleDateString('pt-BR'), osNumero: null, custoSugerido: 750.00 },
            // Solicitação de teste para Histórico (ligada à OS-004 Concluída)
            { id: 5, nomeCliente: "Cliente Teste", emailCliente: EMAIL_TESTE_INICIAL, telefone: "(99) 99999-9999", veiculo: "Honda Civic", descricao: "Troca de amortecedores e alinhamento.", urgencia: "Baixa", status: "Aprovado", dataCriacao: new Date(Date.now() - 86400000 * 5).toLocaleDateString('pt-BR'), osNumero: 'OS-004' },
        ];
        setDados('solicitacoes', solicitacoesIniciais);
        localStorage.setItem('lastSolicitacaoId', 5); 
        console.log("Solicitações iniciais criadas.");
    }
}

function inicializarMovimentacoes() {
    if (!localStorage.getItem('movimentacoes')) {
        const dataBase = new Date();
        const movimentacoesIniciais = [];
        
        for (let i = 0; i < 7; i++) {
            const dataMov = new Date(dataBase);
            dataMov.setDate(dataBase.getDate() - i);
            const dataString = dataMov.toLocaleDateString('pt-BR');
            
            if (i % 2 === 0) {
                 movimentacoesIniciais.push({ id: movimentacoesIniciais.length + 1, tipo: 'entrada', pecaId: 'PEC-001', quantidade: 5 + i, data: dataString + ' 10:00:00', obs: 'Compra teste' });
                 movimentacoesIniciais.push({ id: movimentacoesIniciais.length + 2, tipo: 'saida', pecaId: 'PEC-004', quantidade: 2 + i, data: dataString + ' 11:30:00', obs: 'Uso em OS-00X' });
            } else {
                 movimentacoesIniciais.push({ id: movimentacoesIniciais.length + 3, tipo: 'entrada', pecaId: 'PEC-002', quantidade: 3 + i, data: dataString + ' 14:00:00', obs: 'Compra teste' });
            }
        }
        
        setDados('movimentacoes', movimentacoesIniciais);
        console.log("Movimentações iniciais criadas.");
    }
}


// -----------------------------------------------------------
// 4. FUNÇÕES DE LÓGICA DE NEGÓCIO (CRUD)
// -----------------------------------------------------------

function adicionarOrdemServico(novaOS) {
    const ordens = getOrdensServico();
    const indexExistente = ordens.findIndex(os => os.numero === novaOS.numero);
    
    if (indexExistente !== -1) {
        ordens[indexExistente] = novaOS;
    } else {
        ordens.push(novaOS);
    }
    setOrdensServico(ordens);
    console.log(`✅ Ordem de Serviço ${novaOS.numero} salva com sucesso!`);
}

/**
 * Atualiza o status de uma OS (usada pelo Gerente).
 */
function atualizarStatusOS(numeroOS, novoStatus) {
    let ordens = getOrdensServico();
    const index = ordens.findIndex(os => os.numero === numeroOS);

    if (index !== -1) {
        ordens[index].status = novoStatus;
        setOrdensServico(ordens);
        console.log(`Status da OS ${numeroOS} atualizado para: ${novoStatus}`);
        return true;
    }
    return false;
}

/**
 * Remove todas as Ordens de Serviço com status 'Concluído' do sistema.
 */
function limparOrdensConcluidas() {
    if (!confirm("Tem certeza que deseja remover TODAS as Ordens de Serviço CONCLUÍDAS do sistema? Esta ação é irreversível.")) {
        return;
    }
    
    let ordens = getOrdensServico();
    
    // Filtra e mantém apenas as ordens que NÃO estão concluídas
    const ordensAtivas = ordens.filter(os => os.status !== 'Concluído');
    
    const concluidasRemovidas = ordens.length - ordensAtivas.length;

    if (concluidasRemovidas === 0) {
        alert("Nenhuma Ordem de Serviço concluída para limpar.");
        return;
    }

    setOrdensServico(ordensAtivas);
    
    // Tenta chamar a atualização da UI, se estiver disponível
    if (typeof window.atualizarOrdens === 'function') {
         window.atualizarOrdens(); 
    }

    alert(`✅ ${concluidasRemovidas} Ordens de Serviço Concluídas foram removidas com sucesso!`);
    console.log(`✅ Limpeza de OSs concluída: ${concluidasRemovidas} removidas.`);
}


function adicionarPeca(peca) {
    const estoque = getEstoque();
    const id = peca.id;
    
    // Salva/Atualiza a peça
    estoque[id] = peca;
    
    setEstoque(estoque);
    console.log(`✅ Peça ${id} salva/atualizada com sucesso!`);
}

function deletarPeca(pecaId) {
    let estoque = getEstoque();
    if (estoque[pecaId]) {
        delete estoque[pecaId];
        setEstoque(estoque);
        console.log(`✅ Peça ${pecaId} deletada.`);
        return true;
    }
    return false;
}

function atualizarStatusSolicitacao(id, novoStatus, osNumero = null) { 
    let solicitacoes = getSolicitacoes();
    const idNum = parseInt(id, 10);
    const index = solicitacoes.findIndex(s => s.id === idNum);

    if (index !== -1) {
        solicitacoes[index].status = novoStatus;
        if (osNumero) {
            solicitacoes[index].osNumero = osNumero; 
        }
        setSolicitacoes(solicitacoes);
        console.log(`Status da solicitação ${idNum} atualizado para: ${novoStatus}`);
        return true;
    }
    return false;
}

/**
 * Adiciona uma nova Solicitação (inicializa osNumero).
 */
function adicionarSolicitacao(soliData) {
    const solicitacoes = getSolicitacoes();
    
    // CORREÇÃO DE ID: Garante que o ID é sempre o maior + 1
    const nextId = solicitacoes.length > 0 ? solicitacoes.reduce((max, soli) => Math.max(max, soli.id), 0) + 1 : 1;
    localStorage.setItem('lastSolicitacaoId', nextId);

    soliData.id = nextId;
    soliData.osNumero = null; 
    solicitacoes.push(soliData);
    setSolicitacoes(solicitacoes);
    console.log(`✅ Solicitação #${nextId} salva com sucesso!`);
}

/**
 * Atualiza o status da solicitação para APROVADO e adiciona um custo sugerido (orçamento).
 */
function enviarOrcamento(id, custo) {
    let solicitacoes = getSolicitacoes();
    const idNum = parseInt(id, 10);
    const index = solicitacoes.findIndex(s => s.id === idNum);

    if (index !== -1) {
        // Altera o status para Aprovado e adiciona o custo sugerido (o orçamento)
        solicitacoes[index].status = 'Aprovado';
        solicitacoes[index].custoSugerido = parseFloat(custo); 
        setSolicitacoes(solicitacoes);
        console.log(`Orçamento (R$ ${custo}) enviado para a solicitação ${idNum}.`);
        return true;
    }
    return false;
}

/**
 * Obtém o próximo ID sequencial para Movimentações.
 * @param {Array} movimentacoes - A lista atual de movimentações.
 */
function getNextMovimentacaoId(movimentacoes) {
    if (movimentacoes.length === 0) return 1;
    // Encontra o ID mais alto e incrementa
    return movimentacoes.reduce((max, mov) => Math.max(max, mov.id), 0) + 1;
}

/**
 * Registra uma nova movimentação.
 */
function registrarMovimentacao(dadosMov) {
    let movimentacoes = getMovimentacoes();
    const nextId = getNextMovimentacaoId(movimentacoes);
    
    // Adiciona o ID e a data/hora exata
    const dataHora = new Date().toLocaleDateString("pt-BR") + ' ' + new Date().toLocaleTimeString("pt-BR");
    
    movimentacoes.push({
        id: nextId, 
        tipo: dadosMov.tipo,
        pecaId: dadosMov.pecaId,
        quantidade: dadosMov.quantidade,
        data: dataHora,
        obs: dadosMov.obs
    });
    
    setMovimentacoes(movimentacoes);
    console.log(`✅ Movimentação #${nextId} registrada.`);
    return true;
}


// -----------------------------------------------------------
// 5. FUNÇÕES DE ATUALIZAÇÃO DE UI (RENDERIZAÇÃO)
// -----------------------------------------------------------

function renderizarMovimentacoesDashboard() {
    const listContainer = document.querySelector('.bottom .panel:nth-child(1)');
    if (!listContainer) return;
    
    const movimentacoes = getMovimentacoes();
    const estoque = getEstoque(); 

    if (movimentacoes.length === 0) {
        const movHojeCard = document.querySelector('.summary .card:nth-child(3) .value');
        if (movHojeCard) movHojeCard.textContent = 0;
        const movHojeSub = document.querySelector('.summary .card:nth-child(3) .sub');
        if (movHojeSub) movHojeSub.textContent = '0 entradas, 0 saídas';

        listContainer.innerHTML = '<h2>Movimentações Recentes <span>🕒</span></h2><p>Nenhuma movimentação registrada</p>';
        return;
    }

    let html = '<h2>Movimentações Recentes <span>🕒</span></h2>';
    const hoje = new Date().toLocaleDateString('pt-BR');
    let entradasHoje = 0;
    let saidasHoje = 0;
    
    // Usamos slice().reverse() para pegar os mais recentes
    movimentacoes.slice().reverse().slice(0, 5).forEach(mov => {
        const dataMov = mov.data.split(' ')[0]; 

        if (dataMov === hoje) {
            if (mov.tipo === 'entrada') entradasHoje++;
            else saidasHoje++;
        }
        
        const peca = estoque[mov.pecaId] || { nome: 'Peça Removida' };
        const isEntrada = mov.tipo === 'entrada';
        const cor = isEntrada ? 'var(--success)' : 'var(--danger)';
        const simbolo = isEntrada ? '⬆' : '⬇';
        

        html += `
            <div style="font-size: 13px; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center;">
                <strong style="color: ${cor};">${simbolo} ${mov.quantidade}x ${peca.nome}</strong>
                <span style="color: var(--muted);">${dataMov}</span>
            </div>
        `;
    });
    
    listContainer.innerHTML = html;
    
    const movHojeCard = document.querySelector('.summary .card:nth-child(3) .value');
    if (movHojeCard) movHojeCard.textContent = entradasHoje + saidasHoje;
    const movHojeSub = document.querySelector('.summary .card:nth-child(3) .sub');
    if (movHojeSub) movHojeSub.textContent = `${entradasHoje} entradas, ${saidasHoje} saídas`;
}

/**
 * Funçao principal que aplica os filtros e chama a renderização do estoque.
 */
function aplicarFiltrosEstoque() {
    const estoque = getEstoque();
    let pecasArray = Object.keys(estoque).map(id => ({ ...estoque[id], id })).sort((a, b) => a.id.localeCompare(b.id));

    const termoBusca = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const categoriaFiltro = document.getElementById('categoriaFilter')?.value || 'todas';
    
    // Filtro por Busca
    if (termoBusca) {
        pecasArray = pecasArray.filter(peca => 
            peca.nome.toLowerCase().includes(termoBusca) || 
            peca.id.toLowerCase().includes(termoBusca)
        );
    }
    
    // Filtro por Categoria
    if (categoriaFiltro !== 'todas') {
        pecasArray = pecasArray.filter(peca => peca.categoria === categoriaFiltro);
    }

    renderizarCardsEstoque(pecasArray);
}


/**
 * Renderiza os cards de estoque com base na lista de peças fornecida.
 */
function renderizarCardsEstoque(pecasParaRenderizar = []) {
    const cardsContainer = document.getElementById('pecasContainer'); 
    if (!cardsContainer) return;
    
    const estoque = getEstoque();
    cardsContainer.innerHTML = '';
    
    // Se a função for chamada sem argumentos no onload inicial, usa a lista completa
    if (pecasParaRenderizar.length === 0 && Object.keys(estoque).length > 0 && (!document.getElementById('searchInput')?.value || document.getElementById('searchInput')?.value === '') && document.getElementById('categoriaFilter')?.value === 'todas') {
        pecasParaRenderizar = Object.keys(estoque).map(id => ({ ...estoque[id], id })).sort((a, b) => a.id.localeCompare(b.id));
    }


    if (pecasParaRenderizar.length === 0) {
        cardsContainer.innerHTML = `<p style="text-align:center; color:var(--muted); padding:30px; grid-column: 1 / -1;">Nenhuma peça encontrada com os filtros atuais.</p>`;
        return;
    }

    pecasParaRenderizar.forEach(peca => {
        const isLow = peca.quantidade <= peca.min;
        const quantityClass = isLow ? 'low' : 'ok';
        const precoFormatado = peca.preco.toFixed(2).replace('.', ',');

        const cardHTML = `
            <div class="card" data-id="${peca.id}">
                <h3>${peca.nome} <span>${peca.id}</span></h3>
                <p>Categoria: ${peca.categoria}</p>
                <p>Quantidade: <span class="quantity ${quantityClass}">${peca.quantidade}</span> (Min:${peca.min})</p>
                <p>Preço Unit.: R$ ${precoFormatado}</p>
                <p>Localização: ${peca.localizacao}</p>
                <button class="edit-btn" data-id="${peca.id}">Editar</button>
                <button class="delete delete-btn" data-id="${peca.id}">Deletar</button>
            </div>
        `;
        cardsContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

    cardsContainer.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            localStorage.setItem('pecaEditandoId', id);
            window.location.href = 'criarpeca.html';
        });
    });

    cardsContainer.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            if (confirm(`Tem certeza que deseja deletar a peça ${id} (${estoque[id].nome})? Esta ação é irreversível.`)) {
                if (deletarPeca(id)) {
                    aplicarFiltrosEstoque(); // Chama o filtro para recarregar a lista
                    atualizarDashboardEstoque(); 
                } else {
                    alert('Erro ao deletar peça.');
                }
            }
        });
    });
}

function atualizarDashboardEstoque() {
    const summaryCard = document.querySelector('.summary');
    if (!summaryCard) return;

    const estoque = getEstoque();
    const ordens = getOrdensServico();
    const pecasArray = Object.keys(estoque).map(id => ({ ...estoque[id], id }));
    let totalPecas = pecasArray.length;
    let pecasEmAlerta = 0;
    let valorTotalEstoque = 0;
    let servicosAtivos = ordens.filter(os => os.status === 'Em Andamento' || os.status === 'Aguardando').length;
    
    const categorias = {};

    pecasArray.forEach(peca => {
        if (peca.quantidade <= peca.min) {
            pecasEmAlerta++;
        }
        const valorPeca = peca.quantidade * peca.preco;
        valorTotalEstoque += valorPeca;

        const categoriaNome = peca.categoria || 'Outros'; 
        if (!categorias[categoriaNome]) {
            categorias[categoriaNome] = { total: 0, valor: 0 };
        }
        categorias[categoriaNome].total++;
        categorias[categoriaNome].valor += valorPeca;
    });

    document.querySelector('.summary .card:nth-child(1) .value').textContent = totalPecas;
    document.querySelector('.summary .card:nth-child(1) .sub').textContent = `${pecasEmAlerta} em alerta`;
    document.querySelector('.summary .card:nth-child(2) .value').textContent = `R$ ${valorTotalEstoque.toFixed(2).replace('.', ',')}`;
    document.querySelector('.summary .card:nth-child(4) .value').textContent = servicosAtivos;


    const alertasContainer = document.querySelector('.alertas h2 + div'); 
    const alertasDiv = document.querySelector('.alertas');
    if(alertasContainer) {
        alertasContainer.innerHTML = '';
        const alertas = pecasArray.filter(p => p.quantidade <= p.min).sort((a,b) => a.quantidade - b.quantidade);
        
        if (alertas.length === 0) {
             if (alertasDiv) alertasDiv.style.display = 'none';
        } else {
             if (alertasDiv) alertasDiv.style.display = 'block';
             alertas.forEach(p => {
                 const alertaHTML = `
                    <div class="alerta-item">
                        <div><strong>${p.nome}</strong> <span>${p.id}</span></div>
                        <div><span>${p.quantidade}</span> <small>Min: ${p.min}</small></div>
                    </div>
                 `;
                 alertasContainer.insertAdjacentHTML('beforeend', alertaHTML);
             });
        }
    }

    const categoriasContainer = document.querySelector('.bottom .panel:nth-child(2)');
    if (categoriasContainer) {
        let categoriasHTML = '<h2>Categorias de Estoque</h2>';
        const totalValue = valorTotalEstoque > 0 ? valorTotalEstoque : 1; 
        
        for (const cat in categorias) {
            const { total, valor } = categorias[cat];
            const percent = ((valor / totalValue) * 100).toFixed(0);
            const valorFormatado = valor.toFixed(2).replace('.', ',');

            categoriasHTML += `
                <div class="categoria">
                    <h4>${cat} <span>${total} item${total > 1 ? 's' : ''} — R$ ${valorFormatado}</span></h4>
                    <div class="barra"><div class="barra-inner" style="width:${percent}%"></div></div>
                </div>
            `;
        }
        categoriasContainer.innerHTML = categoriasHTML;
    }
    
    renderizarMovimentacoesDashboard();
}

function atualizarOrdens() {
    const listContainer = document.getElementById('osListContainer');
    if (!listContainer) return;
    
    // Ordena por status: Aguardando (1), Em Andamento (2), Concluído (3)
    const ordens = getOrdensServico().sort((a, b) => {
        const statusOrder = { 'Aguardando': 1, 'Em Andamento': 2, 'Concluído': 3 };
        return statusOrder[a.status] - statusOrder[b.status];
    });
    
    listContainer.innerHTML = '';

    if (ordens.length === 0) {
        listContainer.innerHTML = `<p style="text-align:center; color:var(--muted); padding:20px;">Nenhuma Ordem de Serviço registrada.</p>`;
        return;
    }

    ordens.forEach(os => {
        const statusClass = 'status-' + os.status.replace(/\s/g, '-');
        const custoFormatado = os.custoTotal.toFixed(2).replace('.', ',');
        
        let actionButtons = '';
        
        if (os.status === 'Aguardando') {
             // De Aguardando -> Em Andamento
             actionButtons = `
                <button class="status-btn" data-os="${os.numero}" data-status="Em Andamento" style="background: var(--accent); color: var(--white);">Marcar Em Andamento</button>
             `;
        } else if (os.status === 'Em Andamento') {
             // De Em Andamento -> Concluído
             actionButtons = `
                <button class="status-btn" data-os="${os.numero}" data-status="Concluído" style="background: var(--success); color: var(--bg);">Marcar Concluído</button>
             `;
        }


        const osHTML = `
            <div class="os-item" data-os="${os.numero}">
                <div class="os-info">
                    <h3>${os.numero} - ${os.veiculo}</h3>
                    <p>Cliente: ${os.cliente} | Início: ${os.dataInicio} | Custo: R$ ${custoFormatado}</p>
                    <p>Status: <span class="os-status ${statusClass}">${os.status}</span></p>
                </div>
                <div class="os-actions" style="display:flex; align-items:center; gap:10px;">
                    ${actionButtons}
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', osHTML);
    });
    
    // Adicionar listener para os botões de status
    listContainer.querySelectorAll('.status-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const numeroOS = e.target.dataset.os;
            const novoStatus = e.target.dataset.status;
            
            if (confirm(`Tem certeza que deseja mudar o status da OS ${numeroOS} para "${novoStatus}"?`)) {
                if (window.atualizarStatusOS(numeroOS, novoStatus)) {
                    atualizarOrdens(); // Recarrega a lista
                } else {
                    alert('Erro ao atualizar status da OS.');
                }
            }
        });
    });
}

function atualizarSolicitacoesGerente() {
    const listContainer = document.getElementById('solicitacoesListContainer');
    if (!listContainer) return;

    const statusOrder = { 'Pendente': 1, 'Em Análise': 2, 'Aprovado': 3, 'Rejeitado': 4 };
    const solicitacoes = getSolicitacoes().sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || b.id - a.id);
    
    listContainer.innerHTML = '';

    if (solicitacoes.length === 0) {
        listContainer.innerHTML = `<p style="text-align:center; color:var(--muted); padding:20px;">🎉 Nenhuma nova solicitação no momento.</p>`;
        return;
    }

    solicitacoes.forEach(soli => {
        const statusMap = {
            'Pendente': 'status-pending',
            'Em Análise': 'status-analysis',
            'Aprovado': 'status-success',
            'Rejeitado': 'status-danger'
        };
        const statusClass = statusMap[soli.status] || 'status-default';

        let actionsHTML = '';
        
        if (soli.status === 'Pendente') {
            actionsHTML += `<button class="action-btn" data-action="Em Análise">Colocar em Análise 🔍</button>`;
        
        } else if (soli.status === 'Em Análise') {
            // Cenário 2: Em Análise (Aprovado pelo Cliente) - PRONTO PARA CRIAR OS
            if (soli.custoSugerido) {
                const custo = soli.custoSugerido.toFixed(2).replace('.', ',');
                
                actionsHTML = `
                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <span style="color:var(--success); font-weight:bold; font-size:1em;">✅ APROVADO PELO CLIENTE: R$ ${custo}</span>
                        <a href="novaos.html?soliId=${soli.id}" class="action-btn primary-btn" style="text-align:center;">Criar OS e Iniciar</a>
                    </div>
                `;
            } else {
                 // Cenário 1: Em Análise inicial (Gerente ainda não enviou orçamento)
                 actionsHTML = `
                    <div style="display:flex; gap:5px; align-items:center;">
                        <input type="number" step="0.01" min="0" placeholder="R$ 0.00" id="custo-${soli.id}" style="width:100px; padding:6px; border-radius:4px; border:1px solid rgba(255,255,255,0.1); background:#1e1e1e; color:var(--white);">
                        <button class="action-btn success-btn" data-action="EnviarOrcamento" data-soli-id="${soli.id}">Enviar Orçamento 💸</button>
                        <button class="action-btn danger-btn" data-action="Rejeitado">Rejeitar</button>
                    </div>
                 `;
            }

        } else if (soli.status === 'Aprovado') {
             // Status "Aprovado" AGORA é usado para: Gerente enviou orçamento, mas o Cliente ainda não respondeu.
            const custo = soli.custoSugerido ? `R$ ${soli.custoSugerido.toFixed(2).replace('.', ',')}` : 'Aguardando Orçamento';

            if (soli.osNumero) {
                // Já virou OS, apenas mostra
                 actionsHTML += `<button class="action-btn default-btn" disabled>OS Criada (${soli.osNumero})</button>`;
            } else {
                 // Aguardando cliente aprovar o orçamento
                 actionsHTML += `<button class="action-btn default-btn" disabled>Aguardando Cliente (${custo})</button>`;
            }

        } else if (soli.status === 'Rejeitado') {
            actionsHTML += `<button class="action-btn danger-btn" disabled>Rejeitada</button>`;
        }

        const soliHTML = `
            <div class="soli-item" data-id="${soli.id}" data-status="${soli.status}">
                <div class="soli-info">
                    <h3>Solicitação #${soli.id} - ${soli.veiculo} (${soli.placa})</h3>
                    <p>Cliente: ${soli.nomeCliente} | Urgência: ${soli.urgencia} | Criada em: ${soli.dataCriacao}</p>
                    <p class="problema">Problema: ${soli.problema}</p>
                </div>
                <div class="soli-actions">
                    <span class="soli-status ${statusClass}">${soli.status}</span>
                    <div class="actions-group" data-soli-id="${soli.id}">
                        ${actionsHTML}
                    </div>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', soliHTML);
    });

    listContainer.querySelectorAll('.actions-group').forEach(group => {
        group.addEventListener('click', (e) => {
            const button = e.target.closest('.action-btn');
            if (!button || button.disabled || button.tagName === 'A') return;
            
            const soliId = group.dataset.soliId;
            const action = button.dataset.action;
            
            if (action === 'EnviarOrcamento') {
                const custoEl = document.getElementById(`custo-${soliId}`);
                const custo = parseFloat(custoEl.value);

                if (isNaN(custo) || custo <= 0) {
                    alert('Por favor, insira um valor de orçamento válido e positivo.');
                    return;
                }

                if (confirm(`Tem certeza que deseja enviar o orçamento de R$ ${custo.toFixed(2).replace('.', ',')} para a Solicitação #${soliId}?`)) {
                    // O Gerente envia o orçamento, o status muda para APROVADO (aguardando cliente)
                    if (window.enviarOrcamento(soliId, custo)) {
                        atualizarSolicitacoesGerente(); // Recarrega a lista
                    }
                }
                return;
            }

            // Lógica para PENDENTE -> EM ANÁLISE e REJEITADO
            if (confirm(`Tem certeza que deseja mudar o status da Solicitação #${soliId} para "${action}"?`)) {
                if (window.atualizarStatusSolicitacao(soliId, action)) {
                    atualizarSolicitacoesGerente();
                }
            }
        });
    });
}

function getClientFilteredData() {
    const emailClienteLogado = localStorage.getItem('emailUsuario');
    const todasSolicitacoes = getSolicitacoes();
    const todasOrdensServico = getOrdensServico();
    
    // 1. Filtra solicitações do cliente (incluindo o de teste para garantir os dados iniciais)
    const solicitacoesDoCliente = todasSolicitacoes.filter(soli => 
        soli.emailCliente === emailClienteLogado || soli.emailCliente === "TESTE@client.com"
    );

    // 2. Filtra as OSs do cliente logado (verificando o campo emailCliente na OS)
    const ordensDoCliente = todasOrdensServico.filter(os => 
        os.emailCliente === emailClienteLogado || os.emailCliente === "TESTE@client.com"
    );
    
    const data = {
        solicitacoes: solicitacoesDoCliente,
        ordens: ordensDoCliente
    };

    return data;
}

/**
 * Renderiza todos os dados "passados" (Histórico Concluído, Orçamentos Aprovados/Rejeitados)
 */
function renderizarPassadoCliente() {
    const { solicitacoes, ordens } = getClientFilteredData();
    const container = document.getElementById('passadoListContainer');
    if (!container) return;
    
    // 1. Coleta Ordens de Serviço Concluídas (o Histórico)
    const historicoOS = ordens.filter(os => 
        os.status === 'Concluído'
    );
    
    // 2. Coleta Solicitações "passadas" que não viraram OS ou estão paradas
    const orcamentosErejeitados = solicitacoes.filter(soli => 
        (soli.status === 'Aprovado' && !soli.osNumero && soli.custoSugerido) || // Orçamento pendente
        soli.status === 'Em Análise' && soli.custoSugerido || // Cliente Aprovou -> Em Análise
        soli.status === 'Rejeitado' // Rejeitado
    );

    // Junta tudo (mistura OSs e Orçamentos na mesma lista)
    const dadosPassados = [...historicoOS, ...orcamentosErejeitados].sort((a, b) => {
        // Ordenação: Histórico (OS) por data de conclusão, Orçamentos/Rejeitados por ID
        // Coloca OSs no topo, se possível
        const isAOS = !!a.numero;
        const isBOS = !!b.numero;

        if (isAOS && !isBOS) return -1;
        if (!isAOS && isBOS) return 1;

        // Ordena por ID decrescente para os mais recentes aparecerem primeiro
        const idA = a.id || (a.numero ? parseInt(a.numero.split('-')[1]) + 1000 : 0); 
        const idB = b.id || (b.numero ? parseInt(b.numero.split('-')[1]) + 1000 : 0);
        
        return idB - idA;
    });

    container.innerHTML = '';

    if (dadosPassados.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:var(--muted); padding:20px;">Seu histórico e orçamentos estão vazios.</p>`;
        return;
    }

    dadosPassados.forEach(item => {
        let cardHTML;

        // Se o item tem 'numero', é uma OS CONCLUÍDA (Histórico)
        if (item.numero) { 
            const os = item; // Para clareza
            const custoFormatado = os.custoTotal.toFixed(2).replace('.', ',');
            
            cardHTML = `
                <div class="soli-card approved">
                    <div class="header-soli">
                        <h3>Serviço Concluído #${os.numero}</h3>
                        <span class="soli-status" style="background:var(--success); color:var(--bg);">Concluído</span>
                    </div>
                    <p>Veículo: ${os.veiculo}</p>
                    <p>Serviço: ${os.descricao}</p>
                    <p>Conclusão: ${os.dataConclusao || 'Data não registrada'}</p>
                    <p style="font-size: 1.1em; font-weight: bold; color: var(--success);">Custo Final: R$ ${custoFormatado}</p>
                </div>
            `;
        } else { 
            // Senão, é uma Solicitação Aprovada (Orçamento) ou Rejeitada
            const soli = item; // Para clareza
            let statusBadge = '';
            let valorInfo = '';
            let cardClass = '';

            if (soli.status === 'Aprovado') {
                 // Orçamento Pendente (Gerente enviou, Cliente ainda não respondeu)
                const custoFormatado = soli.custoSugerido.toFixed(2).replace('.', ',');
                statusBadge = `<span class="soli-status" style="background:var(--analysis); color:var(--white);">ORÇAMENTO ENVIADO</span>`;
                valorInfo = `<p style="font-size: 1.2em; font-weight: bold; color: var(--accent);">Valor Estimado: R$ ${custoFormatado}</p>
                             <div style="display:flex; gap:10px; margin-top:10px;">
                                 <button class="aprovar-orcamento-btn" data-soli-id="${soli.id}" style="background: var(--success); color: var(--bg); padding: 8px 15px; border: none; border-radius: 8px; cursor: pointer;">Aprovar e Agendar</button>
                                 <button class="reject-orcamento-btn" data-soli-id="${soli.id}" style="background: var(--danger); color: var(--white); padding: 8px 15px; border: none; border-radius: 8px; cursor: pointer;">Rejeitar</button>
                             </div>`;
                cardClass = 'analysis'; // Usa análise para orçamento enviado (aguardando aprovação)
                
            } else if (soli.status === 'Em Análise') {
                 // Orçamento APROVADO pelo cliente (aguardando Gerente criar OS)
                const custoFormatado = soli.custoSugerido.toFixed(2).replace('.', ',');
                statusBadge = `<span class="soli-status" style="background:var(--success); color:var(--bg);">AGUARDANDO INÍCIO DO SERVIÇO</span>`;
                valorInfo = `<p style="font-size: 1.2em; font-weight: bold; color: var(--success);">ORÇAMENTO APROVADO: R$ ${custoFormatado}</p>`;
                cardClass = 'approved';

            } else if (soli.status === 'Rejeitado') {
                 // Rejeitado
                statusBadge = `<span class="soli-status" style="background:var(--danger); color:var(--white);">REJEITADO</span>`;
                valorInfo = `<p style="font-size: 1.2em; font-weight: bold; color: var(--danger);">Serviço Não Realizado.</p>`;
                cardClass = 'rejected';
            }
            
            cardHTML = `
                <div class="soli-card ${cardClass}" data-soli-id="${soli.id}">
                    <div class="header-soli">
                        <h3>Solicitação #${soli.id}</h3>
                        ${statusBadge}
                    </div>
                    <p>Veículo: ${soli.veiculo} (${soli.placa})</p>
                    <p>Problema: ${soli.problema}</p>
                    ${valorInfo}
                </div>
            `;
        }
        
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
    
    // Adiciona o listener para o botão Rejeitar Orçamento
    container.querySelectorAll('.reject-orcamento-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.soliId;
            if (confirm('Tem certeza que deseja REJEITAR este orçamento? Esta solicitação será marcada como Rejeitada.')) {
                if (window.atualizarStatusSolicitacao(id, 'Rejeitado')) {
                    renderizarPassadoCliente(); // Recarrega a lista
                    atualizarDashboardCliente(); // Atualiza a contagem no dashboard
                } else {
                    alert('Erro ao rejeitar orçamento.');
                }
            }
        });
    });

    // Adiciona o listener para o botão Aprovar Orçamento
    container.querySelectorAll('.aprovar-orcamento-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.soliId;
            if (confirm('Tem certeza que deseja APROVAR este orçamento? O agendamento será confirmado e o serviço será iniciado em breve.')) {
                // O status 'Em Análise' é usado para notificar o Gerente na tela 'Serviços'
                if (window.atualizarStatusSolicitacao(id, 'Em Análise')) { 
                    alert('Orçamento APROVADO! O seu pedido foi enviado para o Gerente para agendamento e criação da Ordem de Serviço.');
                    renderizarPassadoCliente(); // Recarrega a lista
                    atualizarDashboardCliente(); // Atualiza a contagem no dashboard
                } else {
                    alert('Erro ao aprovar orçamento.');
                }
            }
        });
    });
}

function atualizarDashboardCliente() {
    const nomeUsuario = localStorage.getItem('nomeUsuario');
    if (nomeUsuario) {
        const nomeUsuarioEl = document.getElementById('nomeUsuario');
        if (nomeUsuarioEl) nomeUsuarioEl.textContent = nomeUsuario;
        const avatarEl = document.querySelector('.avatar');
        if (avatarEl) avatarEl.textContent = nomeUsuario.charAt(0).toUpperCase();
    }
    
    const { solicitacoes, ordens } = getClientFilteredData();

    const counts = { 'Pendente': 0, 'Em Análise': 0, 'Aprovado': 0, 'Rejeitado': 0, 'Em Andamento': 0, 'Concluído': 0, 'Aguardando': 0 };
    solicitacoes.forEach(soli => {
        let statusParaContagem = soli.status;

        if (soli.osNumero) {
            const os = ordens.find(o => o.numero === soli.osNumero);
            if (os) {
                statusParaContagem = os.status;
            } else {
                // Se a OS foi deletada (limpar concluídas)
                statusParaContagem = 'Concluído'; 
            }
        }
        
        if (counts.hasOwnProperty(statusParaContagem)) {
            counts[statusParaContagem]++;
        } 
    });

    const pendingEl = document.querySelector('.pending');
    // Pendente + Rejeitado (status final que não virou OS)
    if (pendingEl) pendingEl.textContent = counts['Pendente'] + counts['Rejeitado']; 
    const analysisEl = document.querySelector('.analysis');
    // Em Análise (Aguardando orçamento) + Em Andamento + Aguardando (virou OS)
    if (analysisEl) analysisEl.textContent = counts['Em Análise'] + counts['Em Andamento'] + counts['Aguardando']; 
    const approvedEl = document.querySelector('.approved');
    // Aprovado (Orçamento Enviado) + Concluído
    if (approvedEl) approvedEl.textContent = counts['Aprovado'] + counts['Concluído'];


    const container = document.getElementById('solicitacoesListContainer');
    const emptyState = document.querySelector('.empty');
    
    if (solicitacoes.length === 0) {
        if (emptyState) emptyState.style.display = 'flex';
        if (container) container.style.display = 'none';
        return;
    } else {
        if (emptyState) emptyState.style.display = 'none';
        // Garante que o container só aparece se for a aba de "Solicitações Ativas"
        // e se a lista não estiver vazia
        const solicitacoesTab = document.getElementById('solicitacoesTab');
        if (container && solicitacoesTab && solicitacoesTab.style.display !== 'none') {
             container.style.display = 'grid'; 
        }
    }
    
    container.innerHTML = '';
    solicitacoes.sort((a, b) => b.id - a.id); 
    
    solicitacoes.forEach(soli => {
        let statusText = soli.status;
        let osDetails = '';
        
        if (soli.osNumero) {
            const os = ordens.find(o => o.numero === soli.osNumero);
            if (os) {
                statusText = os.status; 
                osDetails = `<small style="font-weight:bold;">OS #${os.numero}</small>`;
            }
        }
        
        let statusClass = statusText.toLowerCase().replace(/\s/g, '-'); 
        
        // Mapeamento de cor/classe para melhor visualização na tela do cliente
        if (statusClass === 'em-análise' && soli.custoSugerido) statusClass = 'approved'; 
        if (statusClass === 'em-andamento' || statusClass === 'aguardando') statusClass = 'analysis'; 
        if (statusClass === 'concluído') statusClass = 'approved'; 
        if (statusClass === 'rejeitado') statusClass = 'pending'; // Rejeitado é tratado como pendente (encerrado)
        
        const cardHTML = `
            <div class="soli-card ${statusClass}">
                <div class="header-soli">
                    <h3>Solicitação #${soli.id}</h3>
                    <span class="soli-status">${statusText}</span>
                </div>
                <p>Veículo: ${soli.veiculo} (${soli.placa})</p>
                <p>Problema: ${soli.problema}</p>
                <p class="date">Criada em: ${soli.dataCriacao} ${osDetails}</p>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });

    if (document.title.includes("Minhas Solicitações")) {
        // A aba "Histórico e Orçamentos" será carregada via função separada (renderizarPassadoCliente)
    }
}

/**
 * Funçao para extrair a lógica de renderização dos cards de stats
 * para que possa ser chamada separadamente.
 */
function renderizarMovimentacoesStats() {
     const movimentacoes = getMovimentacoes();
     let totalEntradas = 0;
     let unidadesEntradas = 0;
     let totalSaidas = 0;
     let unidadesSaidas = 0;
     
     movimentacoes.forEach(mov => {
         if (mov.tipo === 'entrada') {
             totalEntradas++;
             unidadesEntradas += mov.quantidade;
         } else {
             totalSaidas++;
             unidadesSaidas += mov.quantidade;
         }
     });

     // Seletores verificados no movimentacao.html
     const totalEl = document.querySelector('.stat-card.total .value');
     const entEl = document.querySelector('.stat-card.entrada .value');
     const entSubEl = document.querySelector('.stat-card.entrada .sub');
     const saiEl = document.querySelector('.stat-card.saida .value');
     const saiSubEl = document.querySelector('.stat-card.saida .sub');
     
     if (totalEl) totalEl.textContent = movimentacoes.length;
     if (entEl) entEl.textContent = totalEntradas;
     if (entSubEl) entSubEl.textContent = `${unidadesEntradas} unidades`;
     if (saiEl) saiEl.textContent = totalSaidas;
     if (saiSubEl) saiSubEl.textContent = `${unidadesSaidas} unidades`;
}


/**
 * Renderiza a lista de movimentações, aplicando um filtro por tipo.
 */
function renderizarMovimentacoesFiltradas(filtro = 'todos') {
    const listContainer = document.getElementById('movimentacoes-list');
    if (!listContainer) return;

    const todasMovimentacoes = getMovimentacoes();
    const estoque = getEstoque();

    // Aplica o filtro
    const movimentacoes = todasMovimentacoes.filter(mov => {
        if (filtro === 'todos') return true;
        return mov.tipo === filtro;
    });

    listContainer.innerHTML = '';
    
    if (movimentacoes.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i>📦</i>
                Nenhuma movimentação do tipo '${filtro}' registrada.
            </div>
        `;
        // Não atualiza os stats para evitar confusão no display total
        return;
    }
    
    // Lógica de renderização da lista
    movimentacoes.slice().reverse().forEach(mov => {
        // Garante que a peça existe, se não, usa 'Peça Deletada'
        const peca = estoque[mov.pecaId] || { nome: 'Peça Deletada' }; 
        const isEntrada = mov.tipo === 'entrada';
        const typeClass = isEntrada ? 'entrada' : 'saida';
        const typeSymbol = isEntrada ? '⬆' : '⬇';
        
        const movHTML = `
            <div class="mov-item ${typeClass}" style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.05);">
                <div style="font-size:14px;">
                    <strong style="color:var(--white);">${peca.nome} (${mov.pecaId})</strong>
                    <p style="color:var(--muted); font-size:12px; margin-top:2px;">${mov.obs || 'Nenhuma observação'}</p>
                </div>
                <div style="text-align:right;">
                    <strong style="color:var(--${isEntrada ? 'success' : 'danger'});">${typeSymbol} ${mov.quantidade} Unidades</strong>
                    <p style="color:var(--muted); font-size:12px; margin-top:2px;">${mov.data}</p>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', movHTML);
    });
    
    window.renderizarMovimentacoesStats();
}


function renderizarRelatorios() {
    const totalMovEl = document.getElementById('totalMov');
    const entradasDiaEl = document.getElementById('entradasDia');
    const saidasDiaEl = document.getElementById('saidasDia');
    const entradasDiaSubEl = document.getElementById('entradasDiaSub');
    const saidasDiaSubEl = document.getElementById('saidasDiaSub');
    const chartContainer = document.getElementById('movimentacoesChart');
    const dataInput = document.getElementById('data');

    if (!totalMovEl || !chartContainer) return; 

    const movimentacoes = getMovimentacoes();
    const hojeBR = new Date().toLocaleDateString('pt-BR');
    
    const statsPorDia = {};
    let totalEntradasHoje = 0;
    let totalSaidasHoje = 0;
    let unidadesEntradasHoje = 0;
    let unidadesSaidasHoje = 0;

    movimentacoes.forEach(mov => {
        const data = mov.data.split(' ')[0]; 
        if (!statsPorDia[data]) {
            statsPorDia[data] = { entradas: 0, saidas: 0, unidadesEntrada: 0, unidadesSaida: 0 };
        }

        if (mov.tipo === 'entrada') {
            statsPorDia[data].entradas++;
            statsPorDia[data].unidadesEntrada += mov.quantidade;
            if (data === hojeBR) {
                totalEntradasHoje++;
                unidadesEntradasHoje += mov.quantidade;
            }
        } else {
            statsPorDia[data].saidas++;
            statsPorDia[data].unidadesSaida += mov.quantidade;
            if (data === hojeBR) {
                totalSaidasHoje++;
                unidadesSaidasHoje += mov.quantidade;
            }
        }
    });
    
    totalMovEl.textContent = movimentacoes.length;
    entradasDiaEl.textContent = totalEntradasHoje;
    saidasDiaEl.textContent = totalSaidasHoje;
    entradasDiaSubEl.textContent = `${unidadesEntradasHoje} unidades`;
    saidasDiaSubEl.textContent = `${unidadesSaidasHoje} unidades`;
    
    let chartHTML = '<h2>Movimentações dos Últimos 7 Dias</h2>';
    chartContainer.innerHTML = chartHTML; 

    const datas = [];
    const hoje = new Date();
    
    for (let i = 0; i < 7; i++) {
        const d = new Date(hoje);
        d.setDate(hoje.getDate() - i);
        datas.push(d.toLocaleDateString('pt-BR'));
    }
    datas.reverse(); 

    datas.forEach(data => {
        const stats = statsPorDia[data] || { entradas: 0, saidas: 0, unidadesEntrada: 0, unidadesSaida: 0 };
        const total = stats.entradas + stats.saidas;
        const maxEntradaSaida = Math.max(stats.unidadesEntrada, stats.unidadesSaida, 1); 
        
        let percentEntrada = (stats.unidadesEntrada / maxEntradaSaida) * 100;
        let percentSaida = (stats.unidadesSaida / maxEntradaSaida) * 100;
        
        let percentBarra = 0;
        if (stats.unidadesEntrada > stats.unidadesSaida) {
            percentBarra = 100;
        } else if (total > 0) {
            percentBarra = Math.max(percentEntrada, percentSaida);
        }

        const barInnerStyle = total > 0 
            ? `width:${percentBarra}%; background: ${stats.unidadesEntrada > stats.unidadesSaida ? 'var(--success)' : 'var(--danger)'};`
            : `width:0%;`;

        const dayHTML = `
            <div class="day">
                <h4>${data} <span>Total: ${total}</span></h4>
                <p><span style="color:var(--success);">Entradas:</span> ${stats.unidadesEntrada} <span style="color:var(--danger);">Saídas:</span> ${stats.unidadesSaida}</p>
                <div class="bar"><div class="bar-inner" style="${barInnerStyle}"></div></div>
            </div>
        `;
        chartContainer.insertAdjacentHTML('beforeend', dayHTML);
    });

}

// -----------------------------------------------------------
// 6. FUNÇÃO DE INICIALIZAÇÃO GERAL (window.onload)
// -----------------------------------------------------------

window.onload = function() {
    // 1. Inicializa os dados (se for a primeira vez)
    inicializarEstoque();
    inicializarOrdensServico();
    inicializarSolicitacoes();
    inicializarMovimentacoes();

    console.log("✅ scripts.js carregado com sucesso!");
    
    // 2. ATUALIZA OS DADOS DEPENDENDO DA PÁGINA
    const pageTitle = document.title;
    
    if (pageTitle.includes("Dashboard")) {
        atualizarDashboardEstoque(); 
        document.querySelectorAll('.barra-inner').forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => bar.style.width = width, 300);
        });
    }
    
    if (pageTitle.includes("Estoque") && !pageTitle.includes("Criar/Editar")) {
        aplicarFiltrosEstoque(); // Aplica o filtro na inicialização
    }
    
    if (pageTitle.includes("Movimentações") && !pageTitle.includes("Nova")) {
        window.renderizarMovimentacoesStats(); // Mostra os totais no topo
        window.renderizarMovimentacoesFiltradas('todos'); // Mostra a lista completa por padrão
    }

    if (pageTitle.includes("Serviços")) {
        atualizarOrdens();
        atualizarSolicitacoesGerente();
    }

    if (pageTitle.includes("Minhas Solicitações")) {
        atualizarDashboardCliente();
    }

    if (pageTitle.includes("Relatórios")) {
        renderizarRelatorios();
    }
    
    // 3. Exporta funções para acesso global em outros arquivos HTML
    window.getEstoque = getEstoque; 
    window.setEstoque = setEstoque;
    window.getMovimentacoes = getMovimentacoes;
    window.setMovimentacoes = setMovimentacoes;
    window.getSolicitacoes = getSolicitacoes;
    window.setSolicitacoes = setSolicitacoes;
	window.getOrdensServico = getOrdensServico;
    window.setOrdensServico = setOrdensServico;
    window.setUsuariosCadastrados = setUsuariosCadastrados; // NOVO: Exportado para Cadastro de Funcionario
	
    window.adicionarPeca = adicionarPeca; 
    window.deletarPeca = deletarPeca; 
    window.adicionarOrdemServico = adicionarOrdemServico;
    window.atualizarStatusOS = atualizarStatusOS; 
    window.limparOrdensConcluidas = limparOrdensConcluidas; 
    window.atualizarStatusSolicitacao = atualizarStatusSolicitacao;
    window.adicionarSolicitacao = adicionarSolicitacao; 
    window.enviarOrcamento = enviarOrcamento; 
    
    window.renderizarRelatorios = renderizarRelatorios;
    window.renderizarPassadoCliente = renderizarPassadoCliente;
    window.renderizarMovimentacoesFiltradas = renderizarMovimentacoesFiltradas;
    window.renderizarMovimentacoesStats = renderizarMovimentacoesStats;
    window.aplicarFiltrosEstoque = aplicarFiltrosEstoque;
    window.getDados = getDados;
    window.registrarMovimentacao = registrarMovimentacao; 
};