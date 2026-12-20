// 1. Photo : si photo.jpg est introuvable, on affiche le cadre "Votre photo ici"
const photo = document.getElementById('photo');
const frame = document.querySelector('.photo-frame');
function checkPhoto() {
  if (!photo.complete || photo.naturalWidth === 0) frame.classList.add('empty');
}
photo.addEventListener('error', () => frame.classList.add('empty'));
if (photo.complete) checkPhoto();

// 2. Menu mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
}));

// 3. Mode clair / sombre (mémorisé dans le navigateur)
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement;
function applyTheme(t) {
  if (t === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  themeBtn.textContent = t === 'dark' ? 'Mode clair' : 'Mode sombre';
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// 4. Barres de compétences : se remplissent quand on les voit
const bars = document.querySelectorAll('.bar');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  bars.forEach(b => io.observe(b));
} else {
  bars.forEach(b => b.classList.add('on'));
}

// 5. Formulaire de contact : validation, puis ouverture de l'application e-mail
const EMAIL_DESTINATION = 'votre@email.com'; // <-- mettez votre adresse
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const nom = form.nom, email = form.email, message = form.message;
  [nom, email, message].forEach(f => f.classList.remove('invalid'));
  msg.className = 'form-msg';
  let error = '';
  if (nom.value.trim().length < 2) { nom.classList.add('invalid'); error = 'Entrez votre nom.'; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.classList.add('invalid'); error = 'Entrez une adresse e-mail valide.'; }
  else if (message.value.trim().length < 10) { message.classList.add('invalid'); error = 'Écrivez un message d\'au moins 10 caractères.'; }
  if (error) { msg.textContent = error; msg.classList.add('error'); return; }
  const subject = encodeURIComponent('Message depuis le portfolio – ' + nom.value.trim());
  const body = encodeURIComponent(message.value.trim() + '\n\n' + nom.value.trim() + ' (' + email.value.trim() + ')');
  window.location.href = `mailto:${EMAIL_DESTINATION}?subject=${subject}&body=${body}`;
  msg.textContent = 'Votre application e-mail va s\'ouvrir.';
  msg.classList.add('ok');
  form.reset();
});

// 6. Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();
