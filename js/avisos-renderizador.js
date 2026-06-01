/**
 * Renderizador de Avisos para o Site
 * Paróquia Sagrada Família
 * 
 * Este script renderiza os avisos gerenciados pelo painel admin
 * no site público.
 */

class AvisosRenderizador {
  constructor() {
    this.manager = new AvisosManager();
    this.init();
  }

  init() {
    // Renderiza avisos ao carregar
    this.renderAvisos();

    // Escuta mudanças em tempo real
    this.manager.onChange(() => {
      this.renderAvisos();
    });
  }

  renderAvisos() {
    const container = document.getElementById('avisosContainer');
    if (!container) return;

    const avisos = this.manager.getAtivos();

    if (avisos.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>Nenhum aviso no momento.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = avisos.map((aviso, index) => this.renderAviso(aviso, index)).join('');
  }

  renderAviso(aviso, index) {
    const data = new Date(aviso.data);
    const dataFormatada = data.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const categoriaClass = aviso.categoria.toLowerCase().replace(' ', '-');

    return `
      <article class="aviso-item" data-aviso-id="${aviso.id}">
        <div class="aviso-marker"></div>
        <div class="aviso-content">
          <div class="aviso-header">
            <span class="aviso-tag ${categoriaClass}">${aviso.categoria}</span>
            <span class="aviso-date">${dataFormatada}</span>
          </div>
          <h3 class="aviso-title">${this.escapeHtml(aviso.titulo)}</h3>
          <p class="aviso-text">${this.formatarTexto(aviso.descricao)}</p>
        </div>
      </article>
    `;
  }

  formatarTexto(texto) {
    // Substitui quebras de linha por <br>
    return this.escapeHtml(texto)
      .replace(/\n/g, '<br>')
      .replace(/\b(https?:\/\/[^\s]+)/gi, '<a href="$1" target="_blank">$1</a>');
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
}

// Renderiza avisos ao carregar a página
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new AvisosRenderizador();
  });
} else {
  new AvisosRenderizador();
}
