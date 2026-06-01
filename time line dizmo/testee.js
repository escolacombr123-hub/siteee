const entries = [
  {
    
    title: "O que é dizmo?",
    paragraphs: [
      "Em uma manhã fria de janeiro, um pequeno grupo de visionários se reuniu para dar os primeiros passos rumo a um sonho coletivo. A ideia parecia simples, mas carregava o peso de gerações que sonhavam com algo maior para a comunidade.",
      "Sem grandes recursos, mas com muita determinação, organizaram encontros semanais em uma sala emprestada. Cada reunião era uma chance de plantar uma semente diferente, e ninguém imaginava o quanto essa iniciativa modesta cresceria.",
      "No fim daquele ano, a primeira pedra fundamental foi colocada simbolicamente em um terreno doado por um morador local."
    ],
    image: "https://saosebastiaofabriciano.com.br/wp-content/uploads/2020/01/pastoral-do-dizimo.png"
  },
  {
   
    title: "Como o dizmo é usado?",
    paragraphs: [
      "Quase duas décadas depois, o crescimento se tornou inegável. O espaço original já não comportava todas as atividades, e foi necessário pensar em uma nova sede.",
      "Voluntários de várias regiões se uniram em mutirões aos finais de semana. Houve quem viajasse horas apenas para ajudar na obra."
    ],
    image: "assets/cert.jpg"
  },
  
];

const container = document.getElementById('timeline');

entries.forEach((entry, i) => {
  const row = document.createElement('section');
  row.className = 'timeline-row' + (i % 2 === 1 ? ' reverse' : '');

  const paragraphs = entry.paragraphs.map(p => `<p>${p}</p>`).join('');

  row.innerHTML = `
    <div class="row-inner">
      <div class="col-image">
        <img src="${entry.image}" alt="Foto" loading="lazy" />
      </div>
      <div class="col-text">
        <h2 class="title">${entry.title}</h2>
        ${paragraphs}
      </div>
    </div>
  `;

  container.appendChild(row);
});
