
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('accessGuardian', {

    // ==========================================
    // COMUNICAÇÃO COM O ARDUINO
    // ==========================================

    onAcesso: (callback) => {
        ipcRenderer.on('acesso-rfid', (_event, dados) => callback(dados));
    },

    listarRegistrosDia: () => ipcRenderer.invoke('listar-registros-dia'),

    decidirAcesso: (decisao) =>
        ipcRenderer.invoke('decidir-acesso-manual', decisao),

    // ==========================================
    // RECUPERAÇÃO DE SENHA
    // ==========================================

    verificarEmailGestorSeguranca: (dados) =>
        ipcRenderer.invoke('verificarEmailGestorSeguranca', dados),

    solicitarCodigoRecuperacao: (dados) =>
        ipcRenderer.invoke('verificarEmailGestorSeguranca', dados),

    validarCodigoRecuperacao: (dados) =>
        ipcRenderer.invoke('validarCodigoRecuperacao', dados),

    atualizarSenhaRecuperacao: (dados) =>
        ipcRenderer.invoke('atualizarSenhaRecuperacao', dados),

    // ==========================================
    // LOGIN
    // ==========================================

    loginUser: (email, senha) => {
        return ipcRenderer.invoke('loginUser', {
            email,
            senha
        });
    },

    // ==========================================
    // CADASTRO
    // ==========================================

    cadastroUser: (email, cpf, telefone, senha, tipoUser) =>
    ipcRenderer.invoke(
        'cadastroUser',
        email,
        cpf,
        telefone,
        senha,
        tipoUser
    ),

    // ==========================================
    // SISTEMA DE RECLAMAÇÕES
    // ==========================================

    obterSessaoAtual: () =>
        ipcRenderer.invoke('obterSessaoAtual'),

    enviarReclamacao: (reclamacao) =>
        ipcRenderer.invoke('enviarReclamacao', reclamacao)

});