document.addEventListener('DOMContentLoaded', () => {
  const questionInput = document.getElementById('questionInput');
  const tagButtons = document.querySelectorAll('.tag-btn');
  const cards = document.querySelectorAll('.qa-card');
  const emptyState = document.getElementById('emptyState');

  let activeTopic = 'all';
  let query = '';

  function filterCards() {
    let visibleCount = 0;

    cards.forEach((card) => {
      const topic = card.dataset.topic;
      const keywords = card.dataset.keywords.toLowerCase();
      const questionText = card.querySelector('.qa-card__question').textContent.toLowerCase();
      const answerText = card.querySelector('.qa-card__answer').textContent.toLowerCase();

      const matchesTopic = activeTopic === 'all' || topic === activeTopic;
      const matchesQuery =
        query === '' ||
        keywords.includes(query) ||
        questionText.includes(query) ||
        answerText.includes(query);

      if (matchesTopic && matchesQuery) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
  }


  questionInput.addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    filterCards();
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tagButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      activeTopic = btn.dataset.topic;
      filterCards();
    });
  });
});