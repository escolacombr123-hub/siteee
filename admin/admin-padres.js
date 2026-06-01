/**
 * Painel Admin - Gerenciamento de Padres
 * Paróquia Sagrada Família
 */

class PadresAdminPanel {
  constructor() {
    this.manager = typeof padresManager !== 'undefined' ? padresManager : new PadresManager();
    this.editandoId = null;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderPadres();
  }

  setupEventListeners() {
    // Novo padre
    const btnNovoPadre = document.getElementById('btnNovoPadre');
    if (btnNovoPadre) {
      btnNovoPadre.addEventListener('click', () => this.abrirModalNovoPadre());
    }

    // Modal
    const btnCancelarPadre = document.getElementById('btnCancelarPadre');
    const modalPadreClose = document.getElementById('modalPadreClose');
    const modalPadre = document.getElementById('modalPadre');

    if (btnCancelarPadre) btnCancelarPadre.addEventListener('click', () => this.fecharModal());
    if (modalPadreClose) modalPadreClose.addEventListener('click', () => this.fecharModal());
    if (modalPadre) {
      modalPadre.addEventListener('click', (e) => {
        if (e.target.id === 'modalPadre') this.fecharModal();
      });
    }

    // Form
    const formPadre = document.getElementById('formPadre');
    if (formPadre) {
      formPadre.addEventListener('submit', (e) => this.salvarPadre(e));
    }

    // Upload de imagem
    const fileInputPadre = document.getElementById('fileInputPadre');
    if (fileInputPadre) {
      fileInputPadre.addEventListener('change', (e) => this.processarArquivoImagem(e));
    }

    // Preview de imagem
    const padreImagem = document.getElementById('padreImagem');
    if (padreImagem) {
      padreImagem.addEventListener('change', () => this.atualizarPreview());
      padreImagem.addEventListener('input', () => this.atualizarPreview());
    }

    // Escutar mudanças
    this.manager.onChange((action, data) => {
      this.renderPadres();
      
      if (action === 'create') {
        this.showToast('Padre adicionado com sucesso!', 'success');
      } else if (action === 'update') {
        this.showToast('Padre atualizado com sucesso!', 'success');
      } else if (action === 'delete') {
        this.showToast('Padre removido com sucesso!', 'success');
      }
    });

    // Modal de confirmação
    const btnConfirmCancel = document.getElementById('btnConfirmCancel');
    const modalConfirm = document.getElementById('modalConfirm');
    
    if (btnConfirmCancel) btnConfirmCancel.addEventListener('click', () => this.fecharConfirm());
    if (modalConfirm) {
      modalConfirm.addEventListener('click', (e) => {
        if (e.target.id === 'modalConfirm') this.fecharConfirm();
      });
    }
  }

  abrirModalNovoPadre() {
    this.editandoId = null;
    const modalTitle = document.getElementById('modalPadreTitle');
    if (modalTitle) modalTitle.textContent = 'Novo Padre';
    
    const formPadre = document.getElementById('formPadre');
    if (formPadre) formPadre.reset();
    
    const previewImg = document.getElementById('previewPadre');
    if (previewImg) previewImg.innerHTML = '<span>Prévia da foto</span>';
    
    this.abrirModal();
  }

  abrirModalEdicao(id) {
    const padre = this.manager.getById(id);
    if (!padre) return;

    this.editandoId = id;
    const modalTitle = document.getElementById('modalPadreTitle');
    if (modalTitle) modalTitle.textContent = 'Editar Padre';

    document.getElementById('padreNome').value = padre.nome;
    document.getElementById('padreCargo').value = padre.cargo;
    document.getElementById('padreNaturalidade').value = padre.naturalidade;
    document.getElementById('padreImagem').value = padre.imagem || '';
    document.getElementById('padreEParoco').value = padre.eParoco || 'false';

    // Atualizar preview
    if (padre.imagem) {
      this.atualizarPreview();
    } else {
      document.getElementById('previewPadre').innerHTML = '<span>Prévia da foto</span>';
    }

    this.abrirModal();
  }

  abrirModal() {
    const modal = document.getElementById('modalPadre');
    if (modal) {
      modal.classList.add('active');
    }
  }

  fecharModal() {
    const modal = document.getElementById('modalPadre');
    if (modal) {
      modal.classList.remove('active');
      this.editandoId = null;
    }
  }

  abrirSeletorArquivoPadre() {
    document.getElementById('fileInputPadre').click();
  }

  processarArquivoImagem(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
      this.showToast('Por favor, selecione um arquivo de imagem', 'error');
      return;
    }

    // Validar tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.showToast('O arquivo é muito grande. Máximo 5MB', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      document.getElementById('padreImagem').value = dataUrl;
      this.atualizarPreview();
      this.showToast('Imagem carregada com sucesso!', 'success');
    };
    reader.onerror = () => {
      this.showToast('Erro ao ler o arquivo', 'error');
    };
    reader.readAsDataURL(file);
  }

  atualizarPreview() {
    const imagemUrl = document.getElementById('padreImagem').value.trim();
    const preview = document.getElementById('previewPadre');

    if (!imagemUrl) {
      preview.innerHTML = '<span>Prévia da foto</span>';
      return;
    }

    const img = new Image();
    img.onload = () => {
      preview.style.backgroundImage = `url('${imagemUrl}')`;
      preview.style.backgroundSize = 'cover';
      preview.style.backgroundPosition = 'center';
      preview.innerHTML = '';
    };
    img.onerror = () => {
      preview.innerHTML = '<span style="color: #999;">Erro ao carregar imagem</span>';
      preview.style.backgroundColor = '#f0f0f0';
    };
    img.src = imagemUrl;
  }

  salvarPadre(e) {
    e.preventDefault();

    const nome = document.getElementById('padreNome').value.trim();
    const cargo = document.getElementById('padreCargo').value;
    const naturalidade = document.getElementById('padreNaturalidade').value.trim();
    const imagem = document.getElementById('padreImagem').value.trim();
    const eParoco = document.getElementById('padreEParoco').value === 'true';

    if (!nome || !cargo || !naturalidade || !imagem) {
      this.showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }

    const padreData = {
      nome,
      cargo,
      naturalidade,
      imagem,
      eParoco
    };

    try {
      if (this.editandoId) {
        this.manager.atualizar(this.editandoId, padreData);
      } else {
        this.manager.criar(padreData);
      }

      this.fecharModal();
    } catch (error) {
      this.showToast('Erro ao salvar padre: ' + error.message, 'error');
    }
  }

  editarPadre(id) {
    this.abrirModalEdicao(id);
  }

  deletarPadre(id) {
    const padre = this.manager.getById(id);
    if (!padre) return;

    this.confirmarDelecao(id, padre.nome);
  }

  confirmarDelecao(id, nome) {
    document.getElementById('confirmMessage').textContent = 
      `Deseja realmente deletar o padre "${nome}"? Esta ação não pode ser desfeita.`;
    
    const btnOk = document.getElementById('btnConfirmOk');
    btnOk.onclick = () => {
      try {
        this.manager.deletar(id);
        this.fecharConfirm();
      } catch (error) {
        this.showToast('Erro ao deletar: ' + error.message, 'error');
      }
    };

    this.abrirConfirm();
  }

  abrirConfirm() {
    const modal = document.getElementById('modalConfirm');
    if (modal) modal.classList.add('active');
  }

  fecharConfirm() {
    const modal = document.getElementById('modalConfirm');
    if (modal) modal.classList.remove('active');
  }

  renderPadres() {
    const padres = this.manager.getAll();
    const container = document.getElementById('padresList');

    if (!container) return;

    if (padres.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1;">
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <h3>Nenhum padre cadastrado</h3>
            <p>Adicione os padres da paróquia</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = padres.map(padre => this.renderPadre(padre)).join('');

    // Adicionar event listeners
    padres.forEach(padre => {
      const btnEdit = document.querySelector(`[data-padre="${padre.id}"][data-action="edit"]`);
      const btnDelete = document.querySelector(`[data-padre="${padre.id}"][data-action="delete"]`);

      if (btnEdit) {
        btnEdit.addEventListener('click', () => this.editarPadre(padre.id));
      }

      if (btnDelete) {
        btnDelete.addEventListener('click', () => this.deletarPadre(padre.id));
      }
    });
  }

  renderPadre(padre) {
    const badgeParoco = padre.eParoco ? '<span class="padre-badge-paroco">PÁROCO</span>' : '';

    return `
      <div class="padre-card">
        <div class="padre-imagem">
          <img src="${this.escapeHtml(padre.imagem)}" alt="${this.escapeHtml(padre.nome)}">
        </div>
        <div class="padre-content">
          <div class="padre-header">
            <div>
              <h3 class="padre-nome">${this.escapeHtml(padre.nome)}</h3>
              <p class="padre-cargo">${padre.cargo}</p>
            </div>
            ${badgeParoco}
          </div>
          <p class="padre-naturalidade">${this.escapeHtml(padre.naturalidade)}</p>
          <div class="padre-actions">
            <button data-padre="${padre.id}" data-action="edit" class="btn-icon" title="Editar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button data-padre="${padre.id}" data-action="delete" class="btn-icon delete" title="Deletar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                <line x1="10" y1="11" x2="10" y2="17"/>
                <line x1="14" y1="11" x2="14" y2="17"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>',
      error: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>',
      warning: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>'
    };

    toast.innerHTML = `${icons[type]}<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('remove');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

