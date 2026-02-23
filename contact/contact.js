const contact = document.querySelector('.contact');
const burger = document.getElementById('burger');

burger.addEventListener('click', () => {
  contact.classList.toggle('active');
});