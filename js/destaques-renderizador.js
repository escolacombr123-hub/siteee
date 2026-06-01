/**
 * Renderizador de Destaques - Paróquia Sagrada Família
 * Renderiza destaques no site públicoem tempo real
 */

class DestaquesRenderizador {
  constructor(manager) {
    this.manager = manager;
    this.container = null;
  }

  /**
   * Inicializa o renderizador
   * @param {string} containerId - ID do container
   */
  init(containerId = 'destaquesContainer') {
    this.container = document.getElementById(containerId);
    
    if (!this.container) {
      console.warn(`Container #${containerId} não encontrado`);
      return;
    }

    // Renderiza destaques iniciais
    this.renderDestaques();

    // Escuta mudanças
    this.manager.onChange(() => this.renderDestaques());
  }

  /**
   * Renderiza todos os destaques ativos
   */
  renderDestaques() {
    if (!this.container) return;

    const destaques = this.manager.getAtivos();

    if (destaques.length === 0) {
      this.container.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Nenhum destaque publicado.</p>';
      return;
    }

    this.container.innerHTML = destaques
      .map((destaque, index) => this.renderDestaque(destaque, index))
      .join('');
  }

  /**
   * Renderiza um destaque individual
   * @param {Object} destaque - Dados do destaque
   * @param {number} index - Índice do destaque
   * @returns {string} HTML do destaque
   */
  renderDestaque(destaque, index) {
    const link = this.sanitizeLink(destaque.link);
    const descricao = this.formatarTexto(this.escapeHtml(destaque.descricao));

    return `
      <article class="news" style="animation-delay: ${index * 0.1}s;">
        <div class="news-img" style="background-image: url('${this.escapeHtml(destaque.imagem)}');"></div>
        <div class="news-body">
          <span class="news-tag">${this.escapeHtml(destaque.categoria)}</span>
          <h3>${this.escapeHtml(destaque.titulo)}</h3>
          <p>${descricao}</p>
          <a href="${link}" class="news-link" ${this.isExternalLink(link) ? 'target="_blank" rel="noopener"' : ''}>
            Saiba mais →
          </a>
        </div>
      </article>
    `;
  }

  /**
   * Formata texto com links automáticos
   * @param {string} texto - Texto a formatar
   * @returns {string} Texto formatado
   */
  formatarTexto(texto) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return texto.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener">${url}</a>`;
    });
  }

  /**
   * Escapa HTML para prevenir XSS
   * @param {string} html - HTML a escapar
   * @returns {string} HTML escapado
   */
  escapeHtml(html) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return String(html).replace(/[&<>"']/g, (m) => map[m]);
  }

  /**
   * Sanitiza links
   * @param {string} link - Link a sanitizar
   * @returns {string} Link sanitizado
   */
  sanitizeLink(link) {
    if (!link || link === '#') return '#';
    
    // Verifica se é URL válida
    try {
      new URL(link);
      return link;
    } catch {
      // Se for caminho relativo ou #
      return link.startsWith('#') || link.startsWith('/') ? link : '#';
    }
  }

  /**
   * Verifica se é link externo
   * @param {string} link - Link a verificar
   * @returns {boolean} True se for externo
   */
  isExternalLink(link) {
    if (!link || link === '#' || link.startsWith('/') || link.startsWith('#')) {
      return false;
    }
    return link.startsWith('http');
  }
}

// Inicializa renderizador quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof destaquesManager !== 'undefined') {
      const renderizador = new DestaquesRenderizador(destaquesManager);
      renderizador.init('destaquesContainer');
    }
  });
} else {
  if (typeof destaquesManager !== 'undefined') {
    const renderizador = new DestaquesRenderizador(destaquesManager);
    renderizador.init('destaquesContainer');
  }
}
