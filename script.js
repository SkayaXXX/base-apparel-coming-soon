const form = document.querySelector('.main-content__form');
const input = document.querySelector('.main-content__input');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



form.addEventListener('submit', (event) => {
event.preventDefault();

const emailValue = input.value.trim();

if (!emailRegex.test(emailValue)){
form.classList.add('main-content__form--error');
input.setAttribute('aria-invalid', 'true');}

else{form.classList.remove('main-content__form--error');input.value = '';
    input.setAttribute('aria-invalid', 'false');
}
});
