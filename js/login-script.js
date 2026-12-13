const tabButtons = document.querySelectorAll('.login-tabs button');

const repeatPasswordGroup = document.getElementById('repeat-password-group');
const repeatPasswordInput = document.getElementById('repeat-password');

const submitButton = document.getElementById('submit-button');
const forgotPassword = document.getElementById('forgot-password');

const passwordLabel = document.getElementById('password-label');

tabButtons.forEach((button) => {
button.addEventListener('click', () => {
    const selectedTab = button.dataset.tab;
    const isRegister = selectedTab === 'register';

    tabButtons.forEach((tab) => {
    tab.classList.toggle('active', tab === button);
    });

    repeatPasswordGroup.hidden = !isRegister;
    repeatPasswordInput.required = isRegister;

    submitButton.textContent = isRegister ? 'Регистрация' : 'Войти';

    passwordLabel.textContent = isRegister ? 'Введите пароль' : 'Пароль';

    forgotPassword.hidden = isRegister;
});
});

const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', (event) => {
event.preventDefault();

window.location.href = 'account.html';
});

const forgotLink = document.getElementById('forgot-password');
const forgotPopup = document.getElementById('forgot-popup');

forgotLink.addEventListener('click', (event) => {
event.preventDefault();
forgotPopup.hidden = false;
});

const recoverySubmit = document.getElementById('recovery-submit');

recoverySubmit.addEventListener('click', () => {
forgotPopup.hidden = true;
});
