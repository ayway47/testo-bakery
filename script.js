const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Открыть меню');
    });
  });
}

const yearElement = document.querySelector('#current-year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.classList.remove('error');

    const name = contactForm.elements.name;
    const email = contactForm.elements.email;
    const message = contactForm.elements.message;
    const fields = [name, email, message];
    fields.forEach((field) => field.removeAttribute('aria-invalid'));

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      formStatus.textContent = 'Пожалуйста, заполните все поля.';
      formStatus.classList.add('error');
      fields.filter((field) => !field.value.trim()).forEach((field) => field.setAttribute('aria-invalid', 'true'));
      return;
    }

    if (!email.value.includes('@')) {
      formStatus.textContent = 'Проверьте Email: в адресе должен быть символ @.';
      formStatus.classList.add('error');
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }

    formStatus.textContent = 'Форма заполнена корректно. Для реальной отправки нужно подключить почтовый сервис.';
    contactForm.reset();
  });
}
