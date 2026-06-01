/**
 * Sistema de Gerenciamento de Avisos - Paróquia Sagrada Família
 * Gerencia avisos com localStorage e atualização em tempo real
 */

class AvisosManager {
  constructor(storageKey = 'paroquia_avisos') {
    this.storageKey = storageKey;
    this.initializeStorage();
    this.listeners = [];
  }

  /**
   * Inicializa o storage com dados padrão se vazio
   */
  initializeStorage() {
    if (!localStorage.getItem(this.storageKey)) {
      const avisosPadrao = [
        {
          id: this.generateId(),
          titulo: 'Bem-vindo ao Painel de Avisos',
          descricao: 'Este é um aviso de exemplo. Você pode editar, deletar ou criar novos avisos através do painel admin.',
          categoria: 'Geral',
          data: new Date().toISOString(),
          ativo: true
        }
      ];
      localStorage.setItem(this.storageKey, JSON.stringify(avisosPadrao));
    }
  }

  /**
   * Gera um ID único
   */
  generateId() {
    return `aviso_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Obtém todos os avisos
   */
  getAll() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Obtém apenas avisos ativos
   */
  getAtivos() {
    return this.getAll().filter(aviso => aviso.ativo).sort((a, b) => 
      new Date(b.data) - new Date(a.data)
    );
  }

  /**
   * Obtém um aviso pelo ID
   */
  getById(id) {
    return this.getAll().find(aviso => aviso.id === id);
  }

  /**
   * Cria um novo aviso
   */
  create(titulo, descricao, categoria = 'Geral', imagem = '') {
    const novoAviso = {
      id: this.generateId(),
      titulo,
      descricao,
      categoria,
      imagem,
      data: new Date().toISOString(),
      ativo: true
    };

    const avisos = this.getAll();
    avisos.unshift(novoAviso);
    localStorage.setItem(this.storageKey, JSON.stringify(avisos));

    this.notifyListeners('create', novoAviso);
    return novoAviso;
  }

  /**
   * Atualiza um aviso existente
   */
  update(id, dados) {
    const avisos = this.getAll();
    const index = avisos.findIndex(aviso => aviso.id === id);

    if (index === -1) {
      throw new Error(`Aviso com ID ${id} não encontrado`);
    }

    avisos[index] = {
      ...avisos[index],
      ...dados,
      id: avisos[index].id,
      data: avisos[index].data
    };

    localStorage.setItem(this.storageKey, JSON.stringify(avisos));
    this.notifyListeners('update', avisos[index]);

    return avisos[index];
  }

  /**
   * Deleta um aviso
   */
  delete(id) {
    const avisos = this.getAll();
    const avisoParaDeletar = avisos.find(aviso => aviso.id === id);

    if (!avisoParaDeletar) {
      throw new Error(`Aviso com ID ${id} não encontrado`);
    }

    const novaLista = avisos.filter(aviso => aviso.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(novaLista));

    this.notifyListeners('delete', avisoParaDeletar);
  }

  /**
   * Ativa/desativa um aviso
   */
  toggleAtivo(id) {
    const avisos = this.getAll();
    const aviso = avisos.find(a => a.id === id);

    if (!aviso) {
      throw new Error(`Aviso com ID ${id} não encontrado`);
    }

    aviso.ativo = !aviso.ativo;
    localStorage.setItem(this.storageKey, JSON.stringify(avisos));
    this.notifyListeners('toggle', aviso);

    return aviso;
  }

  /**
   * Registra um listener para mudanças
   */
  onChange(callback) {
    this.listeners.push(callback);
  }

  /**
   * Remove um listener
   */
  offChange(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  /**
   * Notifica todos os listeners sobre mudanças
   */
  notifyListeners(action, data) {
    this.listeners.forEach(callback => {
      try {
        callback(action, data);
      } catch (e) {
        console.error('Erro ao chamar listener:', e);
      }
    });
  }

  /**
   * Exporta avisos como JSON
   */
  export() {
    return JSON.stringify(this.getAll(), null, 2);
  }

  /**
   * Importa avisos de um JSON
   */
  import(jsonData) {
    try {
      const avisos = JSON.parse(jsonData);
      if (!Array.isArray(avisos)) {
        throw new Error('Dados inválidos: deve ser um array');
      }
      localStorage.setItem(this.storageKey, JSON.stringify(avisos));
      this.notifyListeners('import', null);
      return true;
    } catch (e) {
      console.error('Erro ao importar:', e);
      return false;
    }
  }

  /**
   * Limpa todos os avisos
   */
  clear() {
    localStorage.removeItem(this.storageKey);
    this.initializeStorage();
    this.notifyListeners('clear', null);
  }

  /**
   * Faz backup dos avisos
   */
  backup() {
    const backup = {
      timestamp: new Date().toISOString(),
      avisos: this.getAll()
    };
    return JSON.stringify(backup);
  }

  /**
   * Restaura avisos a partir de um backup
   */
  restore(backupData) {
    try {
      const backup = JSON.parse(backupData);
      if (backup.avisos && Array.isArray(backup.avisos)) {
        localStorage.setItem(this.storageKey, JSON.stringify(backup.avisos));
        this.notifyListeners('restore', null);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Erro ao restaurar backup:', e);
      return false;
    }
  }
}

// Exporta para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AvisosManager;
}
