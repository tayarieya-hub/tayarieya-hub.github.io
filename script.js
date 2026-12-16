const burger = document.querySelector('.navbar-burger');
burger.addEventListener('click', () => {
  burger.classList.toggle('is-active');
  document.getElementById(burger.dataset.target).classList.toggle('is-active');
});

const modal = document.getElementById('dish-modal');
if (modal) {
  document.querySelectorAll('.js-details').forEach((button) => {
    button.addEventListener('click', () => {
      document.getElementById('dish-name').textContent = button.dataset.name;
      document.getElementById('dish-details').textContent = button.dataset.details;
      modal.classList.add('is-active');
    });
  });
  modal.querySelectorAll('.modal-background, .delete').forEach((element) => {
    element.addEventListener('click', () => modal.classList.remove('is-active'));
  });
}