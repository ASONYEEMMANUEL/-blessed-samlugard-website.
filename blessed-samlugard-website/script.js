const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});

document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('part-form');
const status = document.querySelector('.form-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = 'Sending your request…';
  const data = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch('/api/part-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Something went wrong.');
    form.reset();
    status.textContent = 'Request sent. We will contact you shortly.';
  } catch (error) { status.textContent = error.message || 'Unable to send your request. Please call us instead.'; }
});
