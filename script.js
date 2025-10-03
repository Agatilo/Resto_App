const closeBtn = document.querySelector('.head-message .icon-btn');
const headMessage = document.querySelector('.head-message');

closeBtn.addEventListener('click', () => {
  headMessage.classList.add('hidden');
});
