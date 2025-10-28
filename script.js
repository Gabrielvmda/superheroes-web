document.addEventListener('DOMContentLoaded', () => {
  const API_URL = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json';
  const container = document.getElementById('hero-container');

  async function carregarHerois() {
    try {
      const resposta = await fetch(API_URL);
      const herois = await resposta.json();

      herois.forEach(hero => {
        const card = document.createElement('div');
        card.classList.add('hero-card');

        const imagem = document.createElement('img');
        imagem.src = hero.images.md;
        imagem.alt = hero.name;

        const nome = document.createElement('div');
        nome.classList.add('hero-name');
        nome.textContent = hero.name;

        card.appendChild(imagem);
        card.appendChild(nome);
        container.appendChild(card);
      });
    } catch (erro) {
      console.error('Erro ao carregar heróis:', erro);
      container.textContent = 'Não foi possível carregar os heróis 😢';
    }
  }

  carregarHerois();
});
