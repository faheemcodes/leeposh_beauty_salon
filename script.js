const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const service = link.getAttribute('data-service');
    document.getElementById('service').value = service;
  });
});

document.getElementById('bookingForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const form = new FormData(this);
  const name = form.get('name').trim();
  const phone = form.get('phone').trim();
  const service = form.get('service');
  const date = form.get('date') || 'Flexible';
  // Demo contact number sourced from a public business listing; confirm with salon before launch.
  const salonWhatsApp = '92812081504';
  const message = `Assalam-o-Alaikum Leeposh Beauty Salon. My name is ${name}. I would like to enquire about ${service}. Preferred date: ${date}. My contact number is ${phone}. Please share availability and details.`;
  window.open(`https://wa.me/${salonWhatsApp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
