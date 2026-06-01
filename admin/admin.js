/**
 * Painel Admin - Gerenciamento de Avisos
 * Paróquia Sagrada Família
 */

// ============================================================
// MENU MOBILE - HAMBURGER
// ============================================================

function initializeMobileMenu() {
  const sidebar = document.getElementById('adminSidebar');
  const toggle = document.getElementById('adminMenuToggle');
  const overlay = document.getElementById('sidebarOverlay');

  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    toggle.classList.toggle('active');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    toggle.classList.remove('active');
    overlay.classList.remove('active');
  });

  // Fechar menu ao clicar em um link
  const navLinks = sidebar.querySelectorAll('.admin-nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('active');
      toggle.classList.remove('active');
      overlay.classList.remove('active');
    });
  });
}

class AdminPanel {
  constructor() {
    this.manager = new AvisosManager();
    this.editandoId = null;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderAvisos();
    this.updateStats();
    this.setupSearch();
    this.setupSort();
  }

  setupEventListeners() {
    // Novo aviso
    document.getElementById('btnNovoAviso').addEventListener('click', () => this.abrirModalNovoAviso());

    // Modal
    document.getElementById('btnCancelar').addEventListener('click', () => this.fecharModal());
    document.getElementById('modalClose').addEventListener('click', () => this.fecharModal());
    document.getElementById('modalAviso').addEventListener('click', (e) => {
      if (e.target.id === 'modalAviso') this.fecharModal();
    });

    // Form
    document.getElementById('formAviso').addEventListener('submit', (e) => this.salvarAviso(e));

    // Contador de caracteres
    document.getElementById('avisoDescricao').addEventListener('input', (e) => {
      document.getElementById('charCount').textContent = e.target.value.length;
    });

    // Upload de imagem
    const fileInputAviso = document.getElementById('fileInputAviso');
    if (fileInputAviso) {
      fileInputAviso.addEventListener('change', (e) => this.processarArquivoImagem(e));
    }

    // Preview de imagem
    const avisoImagem = document.getElementById('avisoImagem');
    if (avisoImagem) {
      avisoImagem.addEventListener('change', () => this.atualizarPreview());
      avisoImagem.addEventListener('input', () => this.atualizarPreview());
    }

    // Escutar mudanças em tempo real
    this.manager.onChange((action, data) => {
      this.renderAvisos();
      this.updateStats();
      
      if (action === 'create') {
        this.showToast('Aviso criado com sucesso!', 'success');
      } else if (action === 'update') {
        this.showToast('Aviso atualizado com sucesso!', 'success');
      } else if (action === 'delete') {
        this.showToast('Aviso deletado com sucesso!', 'success');
      }
    });

    // Modal de confirmação
    document.getElementById('btnConfirmCancel').addEventListener('click', () => this.fecharConfirm());
    document.getElementById('modalConfirm').addEventListener('click', (e) => {
      if (e.target.id === 'modalConfirm') this.fecharConfirm();
    });
  }

  setupSearch() {
    document.getElementById('searchInput').addEventListener('input', () => this.filtrarAvisos());
  }

  setupSort() {
    document.getElementById('categoryFilter').addEventListener('change', () => this.filtrarAvisos());
  }

  filtrarAvisos() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    const avisos = this.manager.getAll();
    const filtrados = avisos.filter(aviso => {
      const matchesSearch = aviso.titulo.toLowerCase().includes(searchTerm) ||
                          aviso.descricao.toLowerCase().includes(searchTerm);
      const matchesCategory = !category || aviso.categoria === category;
      return matchesSearch && matchesCategory;
    });

    this.renderAvisosLista(filtrados);
  }

  abrirModalNovoAviso() {
    this.editandoId = null;
    document.getElementById('modalTitle').textContent = 'Novo Aviso';
    document.getElementById('formAviso').reset();
    document.getElementById('charCount').textContent = '0';
    document.getElementById('previewAviso').innerHTML = '<span>Prévia da imagem (opcional)</span>';
    document.getElementById('avisoTitulo').focus();
    this.abrirModal();
  }

  abrirModalEdicao(id) {
    const aviso = this.manager.getById(id);
    if (!aviso) return;

    this.editandoId = id;
    document.getElementById('modalTitle').textContent = 'Editar Aviso';
    document.getElementById('avisoTitulo').value = aviso.titulo;
    document.getElementById('avisoCategoria').value = aviso.categoria;
    document.getElementById('avisoAtivo').value = aviso.ativo;
    document.getElementById('avisoDescricao').value = aviso.descricao;
    document.getElementById('avisoImagem').value = aviso.imagem || '';
    document.getElementById('charCount').textContent = aviso.descricao.length;
    
    // Atualizar preview
    if (aviso.imagem) {
      this.atualizarPreview();
    } else {
      document.getElementById('previewAviso').innerHTML = '<span>Prévia da imagem (opcional)</span>';
    }
    
    this.abrirModal();
  }

  abrirModal() {
    document.getElementById('modalAviso').classList.add('active');
  }

  fecharModal() {
    document.getElementById('modalAviso').classList.remove('active');
    this.editandoId = null;
  }

  abrirSeletorArquivoAviso() {
    document.getElementById('fileInputAviso').click();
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
      document.getElementById('avisoImagem').value = dataUrl;
      this.atualizarPreview();
      this.showToast('Imagem carregada com sucesso!', 'success');
    };
    reader.onerror = () => {
      this.showToast('Erro ao ler o arquivo', 'error');
    };
    reader.readAsDataURL(file);
  }

  atualizarPreview() {
    const imagemUrl = document.getElementById('avisoImagem').value.trim();
    const preview = document.getElementById('previewAviso');

    if (!imagemUrl) {
      preview.innerHTML = '<span>Prévia da imagem (opcional)</span>';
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

  salvarAviso(e) {
    e.preventDefault();

    const titulo = document.getElementById('avisoTitulo').value.trim();
    const descricao = document.getElementById('avisoDescricao').value.trim();
    const categoria = document.getElementById('avisoCategoria').value;
    const ativo = document.getElementById('avisoAtivo').value === 'true';
    const imagem = document.getElementById('avisoImagem').value.trim();

    if (!titulo || !descricao) {
      this.showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }

    try {
      if (this.editandoId) {
        // Editar existente
        this.manager.update(this.editandoId, {
          titulo,
          descricao,
          categoria,
          ativo,
          imagem
        });
      } else {
        // Criar novo
        this.manager.create(titulo, descricao, categoria, imagem);
      }

      this.fecharModal();
    } catch (error) {
      this.showToast('Erro ao salvar aviso: ' + error.message, 'error');
    }
  }

  editarAviso(id) {
    this.abrirModalEdicao(id);
  }

  deletarAviso(id) {
    const aviso = this.manager.getById(id);
    if (!aviso) return;

    this.confirmarDelecao(id, aviso.titulo);
  }

  confirmarDelecao(id, titulo) {
    document.getElementById('confirmMessage').textContent = 
      `Deseja realmente deletar o aviso "${titulo}"? Esta ação não pode ser desfeita.`;
    
    const btnOk = document.getElementById('btnConfirmOk');
    btnOk.onclick = () => {
      try {
        this.manager.delete(id);
        this.fecharConfirm();
      } catch (error) {
        this.showToast('Erro ao deletar: ' + error.message, 'error');
      }
    };

    this.abrirConfirm();
  }

  abrirConfirm() {
    document.getElementById('modalConfirm').classList.add('active');
  }

  fecharConfirm() {
    document.getElementById('modalConfirm').classList.remove('active');
  }

  toggleAtivoAviso(id) {
    try {
      this.manager.toggleAtivo(id);
    } catch (error) {
      this.showToast('Erro ao atualizar status: ' + error.message, 'error');
    }
  }

  updateStats() {
    const todos = this.manager.getAll();
    const ativos = todos.filter(a => a.ativo);
    const inativos = todos.filter(a => !a.ativo);

    document.getElementById('statTotal').textContent = todos.length;
    document.getElementById('statAtivos').textContent = ativos.length;
    document.getElementById('statInativos').textContent = inativos.length;
  }

  renderAvisos() {
    const avisos = this.manager.getAll().sort((a, b) => 
      new Date(b.data) - new Date(a.data)
    );
    this.renderAvisosLista(avisos);
  }

  renderAvisosLista(avisos) {
    const container = document.getElementById('avisosList');

    if (avisos.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1;">
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S15.33 8 14.5 8 13 8.67 13 9.5s.67 1.5 1.5 1.5zM8.5 9.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5S10.83 8 10 8 8.5 8.67 8.5 9.5zm5.5 6.5c2.33 0 4.31-1.46 5.11-3.5H8.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
            </svg>
            <h3>Nenhum aviso encontrado</h3>
            <p>Crie seu primeiro aviso para começar</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = avisos.map(aviso => this.renderAviso(aviso)).join('');

    // Adicionar event listeners
    avisos.forEach(aviso => {
      const btnsEdit = document.querySelectorAll(`[data-aviso="${aviso.id}"][data-action="edit"]`);
      const btnsDelete = document.querySelectorAll(`[data-aviso="${aviso.id}"][data-action="delete"]`);
      const btnsToggle = document.querySelectorAll(`[data-aviso="${aviso.id}"][data-action="toggle"]`);

      btnsEdit.forEach(btn => {
        btn.addEventListener('click', () => this.editarAviso(aviso.id));
      });

      btnsDelete.forEach(btn => {
        btn.addEventListener('click', () => this.deletarAviso(aviso.id));
      });

      btnsToggle.forEach(btn => {
        btn.addEventListener('click', () => this.toggleAtivoAviso(aviso.id));
      });
    });
  }

  renderAviso(aviso) {
    const categoriaClass = aviso.categoria.toLowerCase().replace(' ', '-');
    const statusClass = aviso.ativo ? 'ativo' : 'inativo';
    const statusText = aviso.ativo ? 'Ativo' : 'Inativo';
    const data = new Date(aviso.data);
    const dataFormatada = data.toLocaleDateString('pt-BR');
    const horaFormatada = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const imagemHtml = aviso.imagem ? `<img src="${aviso.imagem}" class="aviso-card-imagem" alt="${this.escapeHtml(aviso.titulo)}">` : '';

    return `
      <div class="aviso-card ${aviso.ativo ? '' : 'inactive'}">
        ${imagemHtml}
        <div class="aviso-header">
          <span class="aviso-category ${categoriaClass}">${aviso.categoria}</span>
          <span class="aviso-status ${statusClass}">
            <span class="status-dot"></span>
            ${statusText}
          </span>
        </div>

        <h3 class="aviso-titulo">${this.escapeHtml(aviso.titulo)}</h3>
        <p class="aviso-descricao">${this.escapeHtml(aviso.descricao)}</p>

        <div class="aviso-footer">
          <div class="aviso-data">
            <span>${dataFormatada}</span>
            <span>${horaFormatada}</span>
          </div>
          <div class="aviso-actions">
            <button data-aviso="${aviso.id}" data-action="toggle" title="Alternar status">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
            <button data-aviso="${aviso.id}" data-action="edit" title="Editar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button data-aviso="${aviso.id}" data-action="delete" class="delete" title="Deletar">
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
