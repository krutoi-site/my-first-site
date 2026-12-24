// Находим все категории
document.querySelectorAll('.category').forEach(category => {
  const button = category.querySelector('.category-header button');
  const dish = category.querySelector('.dish');

  button.addEventListener('click', () => {
    category.classList.toggle('collapsed');
  });
});
