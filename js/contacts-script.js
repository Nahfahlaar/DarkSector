const form = document.querySelector('form');
const popup = document.getElementById('success-popup');
const closePopup = document.getElementById('close-popup');

form.addEventListener('submit', (event) => {
event.preventDefault();
popup.hidden = false;
});

closePopup.addEventListener('click', () => {
popup.hidden = true;
});
