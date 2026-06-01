/**
 * Gerenciador de Padres - Paróquia Sagrada Família
 * Armazena e gerencia informações dos sacerdotes
 */

class PadresManager {
  constructor() {
    this.storageKey = 'padres_data';
    this.changeListeners = [];
    this.initializarDadosPadrao();
  }

  initializarDadosPadrao() {
    if (!this.getDados()) {
      const padresPadrao = [
        {
          id: 1,
          nome: 'Padre Sidney',
          cargo: 'PÁROCO',
          naturalidade: 'Natural de São Paulo SP',
          imagem: 'https://yt3.googleusercontent.com/MdTXSRvq3csszELcCwDDUOC2ukJQdKZiiVz-baInbwItk3z4yDU9cFDMkMrvZq3xfw1e-Ajy=s900-c-k-c0x00ffffff-no-rj',
          eParoco: true
        },
        {
          id: 2,
          nome: 'Padre Danilo Cordeiro',
          cargo: 'VIGÁRIO',
          naturalidade: 'Natural de Minas Gerais MG',
          imagem: 'https://yt3.googleusercontent.com/MdTXSRvq3csszELcCwDDUOC2ukJQdKZiiVz-baInbwItk3z4yDU9cFDMkMrvZq3xfw1e-Ajy=s900-c-k-c0x00ffffff-no-rj',
          eParoco: false
        }
      ];
      this.guardarDados(padresPadrao);
    }
  }

  getDados() {
    const dados = localStorage.getItem(this.storageKey);
    return dados ? JSON.parse(dados) : null;
  }

  guardarDados(padres) {
    localStorage.setItem(this.storageKey, JSON.stringify(padres));
    this.notifyListeners('updated', padres);
  }

  getAll() {
    return this.getDados() || [];
  }

  getById(id) {
    const padres = this.getAll();
    return padres.find(p => p.id === parseInt(id));
  }

  criar(padre) {
    const padres = this.getAll();
    const newId = Math.max(...padres.map(p => p.id), 0) + 1;
    
    const novoPadre = {
      id: newId,
      nome: padre.nome,
      cargo: padre.cargo,
      naturalidade: padre.naturalidade,
      imagem: padre.imagem || '',
      eParoco: padre.eParoco || false
    };

    padres.push(novoPadre);
    this.guardarDados(padres);
    this.notifyListeners('create', novoPadre);
    return novoPadre;
  }

  atualizar(id, padre) {
    const padres = this.getAll();
    const index = padres.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) return null;

    padres[index] = {
      ...padres[index],
      nome: padre.nome,
      cargo: padre.cargo,
      naturalidade: padre.naturalidade,
      imagem: padre.imagem || padres[index].imagem,
      eParoco: padre.eParoco !== undefined ? padre.eParoco : padres[index].eParoco
    };

    this.guardarDados(padres);
    this.notifyListeners('update', padres[index]);
    return padres[index];
  }

  deletar(id) {
    const padres = this.getAll();
    const index = padres.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) return false;

    padres.splice(index, 1);
    this.guardarDados(padres);
    this.notifyListeners('delete', { id: parseInt(id) });
    return true;
  }

  onChange(callback) {
    this.changeListeners.push(callback);
  }

  notifyListeners(action, data) {
    this.changeListeners.forEach(callback => {
      try {
        callback(action, data);
      } catch (e) {
        console.error('Erro ao notificar listeners:', e);
      }
    });
  }
}

// Criar instância global
const padresManager = new PadresManager();
