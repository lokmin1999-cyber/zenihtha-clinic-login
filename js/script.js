const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const keys = ['home','about','doctors','contact','title','sub','remember','forgot','login','google','noacc','signup','create','haveacc'];
const text = {
  en: ['Home','About us','Doctors & Specialties','Contact us','Welcome','Please enter your details','Remember my email','Forgot password?','Log In','Continue with Google','Don’t have an account?','Sign up','Create account','Already have an account?'],
  fr: ['Accueil','À propos','Médecins et spécialités','Contact','Bienvenue','Veuillez saisir vos informations','Mémoriser mon e-mail','Mot de passe oublié ?','Se connecter','Continuer avec Google','Pas encore de compte ?','S’inscrire','Créer un compte','Déjà un compte ?'],
  es: ['Inicio','Nosotros','Médicos y especialidades','Contacto','Bienvenido','Introduzca sus datos','Recordar mi correo','¿Olvidó su contraseña?','Iniciar sesión','Continuar con Google','¿No tiene una cuenta?','Regístrese','Crear cuenta','¿Ya tiene una cuenta?']
};
const pages = {
  about: ['About us','Zenihtha Clinic offers patient-centred care. (Sample text: add your clinic’s story here.)'],
  doctors: ['Doctors & Specialties','General medicine\nCardiology\nNeurology\nLaboratory services\n(Sample list)'],
  contact: ['Contact us','Add your phone number, email and address here.']
};
let lang = 'en', signup = false, timer;
const t = k => text[lang][keys.indexOf(k)];
function render() {
  $('[data-t=login]').dataset.key = signup ? 'create' : 'login';
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.key || e.dataset.t));
  $('.foot span').textContent = t(signup ? 'haveacc' : 'noacc');
  $('#switch').textContent = t(signup ? 'login' : 'signup');
  moveLine();
}
function toast(msg) {
  const el = $('.toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), 2800);
}
function modal(title, body) { $('dialog h2').textContent = title; $('dialog p').textContent = body; $('dialog').showModal(); }
$('dialog button').onclick = () => $('dialog').close();
$('dialog').onclose = () => select($('nav a'));

function moveLine() {
  const a = $('nav a.active');
  $('.line').style.cssText = `width:${a.offsetWidth}px;transform:translateX(${a.offsetLeft}px)`;
}
function select(a) { $$('nav a').forEach(x => x.classList.toggle('active', x === a)); moveLine(); }
$$('[data-page]').forEach(a => a.onclick = e => {
  e.preventDefault();
  const p = a.dataset.page;
  select($(`nav a[data-page=${p}]`));
  $('nav').classList.remove('open'); $('.burger').setAttribute('aria-expanded', false);
  if (pages[p]) modal(...pages[p]);
});
$('.burger').onclick = e => { e.currentTarget.setAttribute('aria-expanded', $('nav').classList.toggle('open')); };

const menu = $('.lang ul');
function openMenu(open) { menu.hidden = !open; $('#langBtn').setAttribute('aria-expanded', open); }
$('#langBtn').onclick = () => openMenu(menu.hidden);
document.addEventListener('click', e => { if (!e.target.closest('.lang')) openMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });
$$('[data-lang]').forEach(b => b.onclick = () => {
  lang = b.dataset.lang; document.documentElement.lang = lang;
  $('#langBtn span').textContent = {en:'Eng', fr:'Fra', es:'Esp'}[lang];
  openMenu(false); render();
});

document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b) return;
  const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height);
  s.className = 'ripple';
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d/2}px;top:${e.clientY - r.top - d/2}px`;
  b.append(s); setTimeout(() => s.remove(), 600);
});

$('#eye').onclick = () => {
  const show = $('#pass').type === 'password';
  $('#pass').type = show ? 'text' : 'password';
  $('#eye').setAttribute('aria-pressed', show);
  $('#eye').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
};
function check(input, ok, msg) {
  const f = input.parentElement; f.classList.remove('bad'); void f.offsetWidth;
  f.classList.toggle('bad', !ok); $(`#${input.id}Err`).textContent = ok ? '' : msg;
  return ok;
}
const validEmail = () => check($('#email'), /^\S+@\S+\.\S+$/.test($('#email').value), 'Enter an email like name@example.com');
$$('.field input').forEach(i => i.oninput = () => check(i, true));
$('.card').onsubmit = e => {
  e.preventDefault();
  const a = validEmail(), b = check($('#pass'), $('#pass').value.length >= 6, 'Use at least 6 characters');
  if (!a || !b) return;
  try { $('#remember').checked ? localStorage.setItem('email', $('#email').value) : localStorage.removeItem('email'); } catch {}
  const btn = $('#submit'); btn.disabled = true; btn.classList.add('loading');
  setTimeout(() => {
    btn.classList.replace('loading', 'done');
    toast(signup ? 'Demo: account created' : 'Demo: logged in');
    setTimeout(() => { btn.classList.remove('done'); btn.disabled = false; $('#pass').value = ''; }, 1800);
  }, 1500);
};
$('#forgot').onclick = () => { if (validEmail()) modal('Reset password', 'Demo only: no email is sent. A live site would send a reset link to ' + $('#email').value); };
$('#google').onclick = () => toast('Demo: Google sign-in is not connected yet');
$('#switch').onclick = () => { signup = !signup; render(); };

try { const saved = localStorage.getItem('email'); if (saved) { $('#email').value = saved; $('#remember').checked = true; } } catch {}
addEventListener('resize', moveLine);
addEventListener('load', moveLine);
document.fonts?.ready.then(moveLine);
render();
