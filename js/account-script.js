const tabButtons = document.querySelectorAll('.account-nav button');

const panels = {
profile: document.getElementById('profile-panel'),
team: document.getElementById('team-panel'),
settings: document.getElementById('settings-panel'),
};

tabButtons.forEach((button) => {
button.addEventListener('click', () => {
    const tab = button.dataset.tab;

    tabButtons.forEach((btn) => {
    btn.classList.remove('active');
    });

    button.classList.add('active');

    Object.keys(panels).forEach((key) => {
    panels[key].hidden = key !== tab;
    });
});
});

const settingsButton = document.querySelector('.settings-submit');
const settingsPopup = document.getElementById('settings-popup');
const closeSettingsPopup = document.getElementById('close-settings-popup');

settingsButton.addEventListener('click', () => {
settingsPopup.hidden = false;
});

closeSettingsPopup.addEventListener('click', () => {
settingsPopup.hidden = true;
});
