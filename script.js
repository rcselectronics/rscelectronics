// ============================================
// 1. ГОД В ФУТЕРЕ
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// 2. ШАПКА ПРИ СКРОЛЛЕ
// ============================================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// ============================================
// 3. БУРГЕР-МЕНЮ (мобильное)
// ============================================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
});

document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
  });
});

// ============================================
// 4. ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
});

// ============================================
// 5. ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ (reveal)
// ============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============================================
// 6. ВКЛАДКИ УСЛУГ
// ============================================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    document.querySelector(`[data-panel="${target}"]`).classList.add('active');
  });
});

// ============================================
// 7. ВАЛИДАЦИЯ ФОРМЫ
// ============================================
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name;
  const email = form.email;
  const message = form.message;

  let errors = 0;

  [name, email, message].forEach(field => field.classList.remove('error'));
  status.textContent = '';
  status.className = 'form__status';

  // Имя
  if (name.value.trim().length < 2) {
    name.classList.add('error');
    errors++;
  }

  // Email — проверка на @ и точку
  const emailVal = email.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
  if (!emailOk) {
    email.classList.add('error');
    errors++;
  }

  // Сообщение
  if (message.value.trim().length < 5) {
    message.classList.add('error');
    errors++;
  }

  if (errors > 0) {
    status.textContent = 'Проверьте поля: имя, корректный email и сообщение.';
    status.classList.add('err');
    return;
  }

  status.textContent = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.';
  status.classList.add('ok');
  form.reset();

  setTimeout(() => {
    status.textContent = '';
    status.className = 'form__status';
  }, 6000);
});

// Убираем ошибку при вводе
form.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('error'));
});