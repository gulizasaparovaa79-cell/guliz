document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const catButtons = document.querySelectorAll('.cat-btn');
  const catCards = document.querySelectorAll('.cat-card');

  let currentCategory = 'all';
  let searchQuery = '';

  
  function filterCats() {
    catCards.forEach((card) => {
      const cardCategory = card.dataset.cat;
      const cardName = card.dataset.name.toLowerCase();

      const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;
      const matchesSearch = cardName.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }


  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    filterCats();
  });

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      catButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      currentCategory = btn.dataset.cat;
      filterCats();
    });
  });
});

function toggleLike(btn) {
  btn.classList.toggle('liked');
  btn.textContent = btn.classList.contains('liked') ? '❤️' : '🤍';
}