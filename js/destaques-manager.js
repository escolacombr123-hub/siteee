/**
 * Gerenciador de Destaques - Paróquia Sagrada Família
 * Sistema de persistência e CRUD para destaques da paróquia
 * Utiliza localStorage para armazenamento local
 */

class DestaquesManager {
  constructor() {
    this.storageKey = 'paroquia_destaques';
    this.listeners = [];
    this.initDefaultData();
  }

  /**
   * Inicializa dados padrão se não existirem
   */
  initDefaultData() {
    const destaquesPadrao = [
      {
        id: 1,
        titulo: 'Celebrações da Semana Santa 2026',
        descricao: 'Confira a programação completa da Semana Santa em nossa paróquia, com horários especiais de todas as celebrações, incluindo Domingo de Ramos, Triduum Sacro e Páscoa.',
        categoria: 'Liturgia',
        imagem: 'assets/hero.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: true,
        data: new Date().toISOString()
      },
      {
        id: 2,
        titulo: 'Inscrições Abertas para Catequese 2026',
        descricao: 'As inscrições para a catequese estão abertas! Vagas para crianças, adolescentes e adultos. Procure a secretaria paroquial ou ligue para mais informações.',
        categoria: 'Formação',
        imagem: 'assets/g1.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: true,
        data: new Date().toISOString()
      },
      {
        id: 3,
        titulo: 'Adoração ao Santíssimo Sacramento',
        descricao: 'Toda primeira sexta-feira do mês realizamos momento especial de adoração ao Santíssimo Sacramento após a missa das 19h30. Uma oportunidade de encontro profundo com Cristo.',
        categoria: 'Espiritualidade',
        imagem: 'assets/g2.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: true,
        data: new Date().toISOString()
      },
      {
        id: 4,
        titulo: 'Festa de São Judas Tadeu',
        descricao: 'Celebramos com devoção o dia de nosso Padroeiro. Missas solenes, procissão e confraternização comunitária. Todos são convidados a participar desta festa especial.',
        categoria: 'Comunidade',
        imagem: 'assets/g3.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: false,
        data: new Date().toISOString()
      },
      {
        id: 5,
        titulo: 'Campanha de Alimentos',
        descricao: 'Arrecadamos alimentos para distribuir às famílias carentes da região. Sua doação faz toda a diferença. Aceitamos alimentos não perecíveis e água destilada.',
        categoria: 'Pastoral Social',
        imagem: 'assets/g4.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: false,
        data: new Date().toISOString()
      },
      {
        id: 6,
        titulo: 'Alteração nos Horários de Missa',
        descricao: 'A partir de abril, as missas de quinta-feira terão início às 19h. Atualizamos nossos horários para melhor atender a comunidade. Confira em nossa página de horários.',
        categoria: 'Avisos',
        imagem: 'assets/hero.jpg',
        link: '#',
        ativo: true,
        destacacadoHome: false,
        data: new Date().toISOString()
      }
    ];

    let destaques = this.getAll();
    
    // Se não há destaques, inicializa com os padrões
    if (destaques.length === 0) {
      localStorage.setItem(this.storageKey, JSON.stringify(destaquesPadrao));
      return;
    }

    // Garantir que todos os destaques têm o campo destacacadoHome
    let precisaAtualizar = false;
    destaques = destaques.map(destaque => {
      if (typeof destaque.destacacadoHome === 'undefined') {
        precisaAtualizar = true;
        // Se não tem o campo, verificar se é um dos 3 principais (id 1, 2, 3)
        return {
          ...destaque,
          destacacadoHome: [1, 2, 3].includes(destaque.id)
        };
      }
      return destaque;
    });

    // Se há destaques, garante que os 3 principais existem (id 1, 2, 3)
    const faltamPrincipais = destaquesPadrao.slice(0, 3).some(padrao => 
      !destaques.some(d => d.id === padrao.id)
    );

    if (faltamPrincipais) {
      precisaAtualizar = true;
      destaquesPadrao.forEach(padrao => {
        const index = destaques.findIndex(d => d.id === padrao.id);
        if (index >= 0) {
          destaques[index] = { ...destaques[index], ...padrao };
        } else {
          destaques.push(padrao);
        }
      });
    }

    if (precisaAtualizar) {
      localStorage.setItem(this.storageKey, JSON.stringify(destaques));
    }
  }

  /**
   * Obtém todos os destaques
   * @returns {Array} Lista de destaques
   */
  getAll() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Erro ao recuperar destaques:', e);
      return [];
    }
  }

  /**
   * Obtém apenas destaques ativos
   * @returns {Array} Lista de destaques ativos
   */
  getAtivos() {
    return this.getAll().filter(d => d.ativo);
  }

  /**
   * Obtém apenas destaques marcados para a home
   * @returns {Array} Lista de destaques para a home
   */
  getDestacadosHome() {
    return this.getAll().filter(d => d.ativo && d.destacacadoHome);
  }

  /**
   * Obtém um destaque por ID
   * @param {number} id - ID do destaque
   * @returns {Object|null} Destaque encontrado ou null
   */
  getById(id) {
    return this.getAll().find(d => d.id === id) || null;
  }

  /**
   * Cria um novo destaque
   * @param {Object} destaque - Dados do destaque
   * @returns {Object} Destaque criado com ID gerado
   */
  create(destaque) {
    const destaques = this.getAll();
    const novoId = Math.max(0, ...destaques.map(d => d.id)) + 1;

    const novoDestaque = {
      id: novoId,
      titulo: destaque.titulo,
      descricao: destaque.descricao,
      categoria: destaque.categoria,
      imagem: destaque.imagem || 'assets/hero.jpg',
      link: destaque.link || '#',
      ativo: destaque.ativo !== false,
      destacacadoHome: destaque.destacacadoHome || false,
      data: new Date().toISOString()
    };

    destaques.push(novoDestaque);
    this._save(destaques);
    this.notifyListeners();

    return novoDestaque;
  }

  /**
   * Atualiza um destaque existente
   * @param {number} id - ID do destaque
   * @param {Object} updates - Atualizações
   * @returns {Object|null} Destaque atualizado ou null
   */
  update(id, updates) {
    const destaques = this.getAll();
    const destaque = destaques.find(d => d.id === id);

    if (!destaque) return null;

    Object.assign(destaque, updates);
    this._save(destaques);
    this.notifyListeners();

    return destaque;
  }

  /**
   * Deleta um destaque
   * @param {number} id - ID do destaque
   * @returns {boolean} True se deletado, false caso contrário
   */
  delete(id) {
    const destaques = this.getAll().filter(d => d.id !== id);
    this._save(destaques);
    this.notifyListeners();
    return true;
  }

  /**
   * Alterna o status ativo/inativo de um destaque
   * @param {number} id - ID do destaque
   * @returns {Object|null} Destaque atualizado ou null
   */
  toggleAtivo(id) {
    const destaque = this.getById(id);
    if (!destaque) return null;

    return this.update(id, { ativo: !destaque.ativo });
  }

  /**
   * Registra um listener para mudanças
   * @param {Function} callback - Função a chamar quando dados mudam
   */
  onChange(callback) {
    if (typeof callback === 'function') {
      this.listeners.push(callback);
    }
  }

  /**
   * Notifica todos os listeners de mudanças
   * @private
   */
  notifyListeners() {
    this.listeners.forEach(callback => {
      try {
        callback();
      } catch (e) {
        console.error('Erro ao executar listener:', e);
      }
    });
  }

  /**
   * Salva dados no localStorage
   * @private
   */
  _save(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  /**
   * Faz backup dos dados
   * @returns {string} JSON com os dados
   */
  backup() {
    return JSON.stringify(this.getAll(), null, 2);
  }

  /**
   * Restaura dados a partir de um backup
   * @param {string} jsonData - Dados em JSON
   * @returns {boolean} True se restaurado com sucesso
   */
  restore(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      if (Array.isArray(data)) {
        this._save(data);
        this.notifyListeners();
        return true;
      }
    } catch (e) {
      console.error('Erro ao restaurar:', e);
    }
    return false;
  }

  /**
   * Exporta dados como JSON
   * @returns {string} Dados em formato JSON
   */
  export() {
    return JSON.stringify(this.getAll(), null, 2);
  }

  /**
   * Limpa todos os destaques
   */
  clear() {
    localStorage.removeItem(this.storageKey);
    this.notifyListeners();
  }
}

// Instancia global do gerenciador
const destaquesManager = new DestaquesManager();
