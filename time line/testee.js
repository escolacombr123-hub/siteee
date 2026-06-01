const entries = [
  {
    year: "1940",
    title: "O início de uma jornada",
    paragraphs: [
      "Em uma manhã fria de janeiro, um pequeno grupo de visionários se reuniu para dar os primeiros passos rumo a um sonho coletivo. A ideia parecia simples, mas carregava o peso de gerações que sonhavam com algo maior para a comunidade.",
      "Sem grandes recursos, mas com muita determinação, organizaram encontros semanais em uma sala emprestada. Cada reunião era uma chance de plantar uma semente diferente, e ninguém imaginava o quanto essa iniciativa modesta cresceria.",
      "No fim daquele ano, a primeira pedra fundamental foi colocada simbolicamente em um terreno doado por um morador local."
    ],
    image: "assets/teste4.png"
  },
  {
    year: "1958",
    title: "A primeira grande expansão",
    paragraphs: [
      "Quase duas décadas depois, o crescimento se tornou inegável. O espaço original já não comportava todas as atividades, e foi necessário pensar em uma nova sede.",
      "Voluntários de várias regiões se uniram em mutirões aos finais de semana. Houve quem viajasse horas apenas para ajudar na obra."
    ],
    image: "assets/fachada4.png"
  },
  {
    year: "1972",
    title: "Tempos de transformação",
    paragraphs: [
      "Os anos 70 trouxeram mudanças culturais profundas. Novos programas foram criados para atender jovens, famílias e idosos.",
      "Foi também nessa época que começaram as primeiras parcerias com instituições de outras cidades, fortalecendo uma rede que funciona até hoje.",
      "Apesar dos desafios econômicos do período, conseguiu-se manter as portas abertas e ainda inaugurar uma biblioteca aberta a todos."
    ],
    image: "assets/brasao.png"
  },
  {
    year: "1989",
    title: "Reconhecimento e novos rumos",
    paragraphs: [
      "Ao final dos anos 80, o trabalho realizado começou a ganhar reconhecimento regional. Reportagens em jornais e visitas de autoridades trouxeram visibilidade.",
      "Decidiu-se então estruturar melhor a administração, criando comissões, conselhos e processos mais transparentes."
    ],
    image: "https://picsum.photos/seed/timeline-1989/800/530"
  },
  {
    year: "2004",
    title: "A chegada da era digital",
    paragraphs: [
      "Com a popularização da internet, surgiu o desafio de modernizar processos. O primeiro site foi criado por um voluntário e apresentava fotos, agenda e formas de contato.",
      "A novidade aproximou pessoas que moravam longe e abriu espaço para novas formas de colaboração."
    ],
    image: "https://picsum.photos/seed/timeline-2004/800/530"
  },
  {
    year: "2018",
    title: "Reforma e renovação",
    paragraphs: [
      "Quase oito décadas após o início, uma grande reforma foi planejada para preservar a estrutura histórica e adequá-la às necessidades contemporâneas.",
      "A reabertura, celebrada em uma noite de outubro, reuniu antigos e novos colaboradores."
    ],
    image: "https://picsum.photos/seed/timeline-2018/800/530"
  },
  {
    year: "2025",
    title: "Olhando para o futuro",
    paragraphs: [
      "Hoje, a história continua sendo escrita por novas gerações. Projetos de educação, cultura e assistência seguem ativos.",
      "O compromisso com os valores fundadores permanece o mesmo: acolher, transformar e construir junto."
    ],
    image: "https://picsum.photos/seed/timeline-2025/800/530"
  }
];

const container = document.getElementById('timeline');

entries.forEach((entry, i) => {
  const row = document.createElement('section');
  row.className = 'timeline-row' + (i % 2 === 1 ? ' reverse' : '');

  const paragraphs = entry.paragraphs.map(p => `<p>${p}</p>`).join('');

  row.innerHTML = `
    <div class="row-inner">
      <div class="col-image">
        <img src="${entry.image}" alt="Foto de ${entry.year}" loading="lazy" />
      </div>
      <div class="col-text">
        <div class="year">${entry.year}</div>
        <h2 class="title">${entry.title}</h2>
        ${paragraphs}
      </div>
    </div>
  `;

  container.appendChild(row);
});
