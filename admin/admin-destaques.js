/**
 * Painel Admin - Gerenciamento de Destaques
 * Paróquia Sagrada Família
 */

class DestaquesAdminPanel {
  constructor() {
    // Usar a instância global de DestaquesManager para sincronização com a home
    this.manager = typeof destaquesManager !== 'undefined' ? destaquesManager : new DestaquesManager();
    this.editandoId = null;
    this.searchInitialized = false;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderDestaques();
    if (!this.searchInitialized) {
      this.setupSearch();
      this.searchInitialized = true;
    }
  }

  reinitializeSearch() {
    // Garante que os listeners de busca/filtro estejam sempre ativos
    if (!this.searchInitialized) {
      this.setupSearch();
      this.searchInitialized = true;
    }
    this.renderDestaques();
  }

  setupEventListeners() {
    // Modal de destaques
    document.getElementById('btnCancelarDestaque').addEventListener('click', () => this.fecharModal());
    document.getElementById('modalDestaqueClose').addEventListener('click', () => this.fecharModal());
    document.getElementById('modalDestaque').addEventListener('click', (e) => {
      if (e.target.id === 'modalDestaque') this.fecharModal();
    });

    // Form
    document.getElementById('formDestaque').addEventListener('submit', (e) => this.salvarDestaque(e));

    // Preview de imagem
    document.getElementById('destaqueImagem').addEventListener('change', () => this.atualizarPreview());
    document.getElementById('destaqueImagem').addEventListener('input', () => this.atualizarPreview());

    // File upload
    document.getElementById('fileInputDestaque').addEventListener('change', (e) => this.processarArquivoImagem(e));

    // Contador de caracteres
    document.getElementById('destaqueDescricao').addEventListener('input', (e) => {
      document.getElementById('charCountDestaque').textContent = e.target.value.length;
    });

    // Escutar mudanças em tempo real
    this.manager.onChange(() => {
      this.renderDestaques();
      this.showToast('Destaque atualizado com sucesso!', 'success');
    });

    // Modal de confirmação
    document.getElementById('btnConfirmCancel').addEventListener('click', () => this.fecharConfirm());
    document.getElementById('modalConfirm').addEventListener('click', (e) => {
      if (e.target.id === 'modalConfirm') this.fecharConfirm();
    });
  }

  setupSearch() {
    document.getElementById('searchDestaques').addEventListener('input', () => this.filtrarDestaques());
    document.getElementById('categoriaDestaques').addEventListener('change', () => this.filtrarDestaques());
    document.getElementById('filtroDestaques').addEventListener('change', () => this.filtrarDestaques());
  }

  filtrarDestaques() {
    const searchTerm = document.getElementById('searchDestaques').value.toLowerCase();
    const categoria = document.getElementById('categoriaDestaques').value;
    const filtro = document.getElementById('filtroDestaques').value;

    const destaques = this.manager.getAll();
    const filtrados = destaques.filter(destaque => {
      const matchesSearch = destaque.titulo.toLowerCase().includes(searchTerm) ||
                          destaque.descricao.toLowerCase().includes(searchTerm);
      const matchesCategoria = !categoria || destaque.categoria === categoria;
      
      let matchesFiltro = true;
      if (filtro === 'home') {
        matchesFiltro = destaque.destacacadoHome;
      } else if (filtro === 'outro') {
        matchesFiltro = !destaque.destacacadoHome;
      }
      
      return matchesSearch && matchesCategoria && matchesFiltro;
    });

    this.renderDestaquesList(filtrados);
  }

  abrirModalNovoDestaque() {
    this.editandoId = null;
    document.getElementById('modalDestaqueTitle').textContent = 'Novo Destaque';
    document.getElementById('formDestaque').reset();
    document.getElementById('charCountDestaque').textContent = '0';
    document.getElementById('previewDestaque').innerHTML = '<span>Prévia da imagem</span>';
    document.getElementById('destaqueTitulo').focus();
    this.abrirModal();
  }

  abrirModalEdicao(id) {
    const destaque = this.manager.getById(id);
    if (!destaque) return;

    this.editandoId = id;
    document.getElementById('modalDestaqueTitle').textContent = 'Editar Destaque';
    document.getElementById('destaqueImagem').value = destaque.imagem;
    document.getElementById('destaqueTitulo').value = destaque.titulo;
    document.getElementById('destaqueDescricao').value = destaque.descricao;
    document.getElementById('destaqueCat').value = destaque.categoria;
    document.getElementById('destaqueLink').value = destaque.link;
    document.getElementById('destaqueAtivo').value = destaque.ativo;
    document.getElementById('destacacadoHome').checked = destaque.destacacadoHome || false;
    document.getElementById('charCountDestaque').textContent = destaque.descricao.length;
    this.atualizarPreview();
    this.abrirModal();
  }

  abrirModal() {
    document.getElementById('modalDestaque').classList.add('active');
  }

  fecharModal() {
    document.getElementById('modalDestaque').classList.remove('active');
    this.editandoId = null;
  }

  abrirSeletorArquivo() {
    document.getElementById('fileInputDestaque').click();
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
      document.getElementById('destaqueImagem').value = dataUrl;
      this.atualizarPreview();
      this.showToast('Imagem carregada com sucesso!', 'success');
    };
    reader.onerror = () => {
      this.showToast('Erro ao ler o arquivo', 'error');
    };
    reader.readAsDataURL(file);
  }

  atualizarPreview() {
    const imagemUrl = document.getElementById('destaqueImagem').value.trim();
    const preview = document.getElementById('previewDestaque');

    if (!imagemUrl) {
      preview.innerHTML = '<span>Prévia da imagem</span>';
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

  salvarDestaque(e) {
    e.preventDefault();

    const imagem = document.getElementById('destaqueImagem').value.trim();
    const titulo = document.getElementById('destaqueTitulo').value.trim();
    const descricao = document.getElementById('destaqueDescricao').value.trim();
    const categoria = document.getElementById('destaqueCat').value;
    const link = document.getElementById('destaqueLink').value.trim();
    const ativo = document.getElementById('destaqueAtivo').value === 'true';
    const destacacadoHome = document.getElementById('destacacadoHome').checked;

    if (!imagem || !titulo || !descricao) {
      this.showToast('Preencha os campos obrigatórios (Foto, Título, Descrição)', 'error');
      return;
    }

    if (link && !this.validarUrl(link)) {
      this.showToast('URL do Instagram inválida', 'error');
      return;
    }

    try {
      if (this.editandoId) {
        // Editar existente
        this.manager.update(this.editandoId, {
          imagem,
          titulo,
          descricao,
          categoria,
          link: link || '#',
          ativo,
          destacacadoHome
        });
      } else {
        // Criar novo
        this.manager.create({
          imagem,
          titulo,
          descricao,
          categoria,
          link: link || '#',
          ativo,
          destacacadoHome
        });
      }

      this.fecharModal();
      this.showToast(this.editandoId ? 'Destaque atualizado!' : 'Destaque criado!', 'success');
    } catch (error) {
      this.showToast('Erro ao salvar destaque: ' + error.message, 'error');
    }
  }

  validarUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  editarDestaque(id) {
    this.abrirModalEdicao(id);
  }

  deletarDestaque(id) {
    const destaque = this.manager.getById(id);
    if (!destaque) return;

    this.confirmarDelecao(id, destaque.titulo);
  }

  confirmarDelecao(id, titulo) {
    document.getElementById('confirmMessage').textContent = 
      `Deseja realmente deletar o destaque "${titulo}"? Esta ação não pode ser desfeita.`;
    
    const btnOk = document.getElementById('btnConfirmOk');
    btnOk.onclick = () => {
      try {
        this.manager.delete(id);
        this.renderDestaques();
        this.fecharConfirm();
        this.showToast('Destaque deletado com sucesso!', 'success');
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

  toggleAtivoDestaque(id) {
    try {
      this.manager.toggleAtivo(id);
      this.renderDestaques();
    } catch (error) {
      this.showToast('Erro ao atualizar status: ' + error.message, 'error');
    }
  }

  renderDestaques() {
    const destaques = this.manager.getAll().sort((a, b) => 
      new Date(b.data) - new Date(a.data)
    );
    this.renderDestaquesList(destaques);
  }

  renderDestaquesList(destaques) {
    const container = document.getElementById('destaquesList');

    if (destaques.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1;">
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="1"/>
            </svg>
            <h3>Nenhum destaque encontrado</h3>
            <p>Crie seu primeiro destaque para começar</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = destaques.map(destaque => this.renderDestaque(destaque)).join('');

    // Adicionar event listeners
    destaques.forEach(destaque => {
      const btnsEdit = document.querySelectorAll(`[data-destaque="${destaque.id}"][data-action="edit"]`);
      const btnsDelete = document.querySelectorAll(`[data-destaque="${destaque.id}"][data-action="delete"]`);
      const btnsToggle = document.querySelectorAll(`[data-destaque="${destaque.id}"][data-action="toggle"]`);

      btnsEdit.forEach(btn => {
        btn.addEventListener('click', () => this.editarDestaque(destaque.id));
      });

      btnsDelete.forEach(btn => {
        btn.addEventListener('click', () => this.deletarDestaque(destaque.id));
      });

      btnsToggle.forEach(btn => {
        btn.addEventListener('click', () => this.toggleAtivoDestaque(destaque.id));
      });
    });
  }

  renderDestaque(destaque) {
    const categoriaClass = destaque.categoria.toLowerCase().replace(' ', '-');
    const statusClass = destaque.ativo ? 'ativo' : 'inativo';
    const statusText = destaque.ativo ? 'Ativo' : 'Inativo';
    const data = new Date(destaque.data);
    const dataFormatada = data.toLocaleDateString('pt-BR');
    const horaFormatada = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const linkDisplay = destaque.link && destaque.link !== '#' ? '🔗 Link configurado' : 'Sem link';
    const destacacadoHomeIndicador = destaque.destacacadoHome ? '<span style="background-color: #c9a23a; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600;">🏠 Home</span>' : '';
    
    // Corrigir caminhos relativos de imagens (admin está em subpasta)
    let imagemPath = destaque.imagem;
    if (imagemPath && !imagemPath.startsWith('http') && !imagemPath.startsWith('..')) {
      // Se é caminho relativo como 'assets/...', adicionar '../' para subir um nível
      if (imagemPath.startsWith('assets/')) {
        imagemPath = '../' + imagemPath;
      }
    }

    return `
      <div class="destaque-card ${destaque.ativo ? '' : 'inactive'}">
        <div class="destaque-image" style="background-image: url('${this.escapeHtml(imagemPath)}');"></div>
        
        <div class="destaque-header">
          <span class="destaque-category ${categoriaClass}">${destaque.categoria}</span>
          <div style="display: flex; gap: 8px; align-items: center;">
            ${destacacadoHomeIndicador}
            <span class="destaque-status ${statusClass}">
              <span class="status-dot"></span>
              ${statusText}
            </span>
          </div>
        </div>

        <h3 class="destaque-titulo">${this.escapeHtml(destaque.titulo)}</h3>
        <p class="destaque-descricao">${this.escapeHtml(destaque.descricao)}</p>

        <div class="destaque-link-info">
          <span>${linkDisplay}</span>
        </div>

        <div class="destaque-footer">
          <div class="destaque-data">
            <span>${dataFormatada}</span>
            <span>${horaFormatada}</span>
          </div>
          <div class="destaque-actions">
            <button data-destaque="${destaque.id}" data-action="toggle" title="Alternar status">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
            <button data-destaque="${destaque.id}" data-action="edit" title="Editar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button data-destaque="${destaque.id}" data-action="delete" class="delete" title="Deletar">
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
