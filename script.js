// ========================================
//  CONTACT FORM — INTERACTIONS & VALIDATION
// ========================================

const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const successOverlay = document.getElementById('successOverlay');
const resetBtn   = document.getElementById('resetBtn');
const textarea   = document.getElementById('message');
const charCount  = document.getElementById('charCount');
const MAX_CHARS  = 500;

// ── Char counter ──────────────────────────────────────────
textarea.addEventListener('input', () => {
  const len = textarea.value.length;
  charCount.textContent = `${len} / ${MAX_CHARS}`;
  charCount.classList.toggle('over', len > MAX_CHARS);
});

// ── Ripple effect on button ───────────────────────────────
submitBtn.addEventListener('click', function (e) {
  const ripple = this.querySelector('.btn-ripple');
  const rect = this.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ripple.style.left = x + 'px';
  ripple.style.top  = y + 'px';
  ripple.style.width = '0';
  ripple.style.height = '0';
  ripple.style.opacity = '1';
  ripple.style.animation = 'none';

  void ripple.offsetWidth; // reflow
  ripple.style.animation = 'rippleEffect 0.6s linear forwards';
});

// ── Validation helpers ────────────────────────────────────
function showError(fieldId, errorId) {
  const group = document.getElementById(fieldId).closest('.form-group');
  const error = document.getElementById(errorId);
  group.classList.add('has-error');
  error.classList.add('visible');
}

function clearError(fieldId, errorId) {
  const group = document.getElementById(fieldId).closest('.form-group');
  const error = document.getElementById(errorId);
  group.classList.remove('has-error');
  error.classList.remove('visible');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Live clearing of errors on input ─────────────────────
['name', 'email', 'subject', 'message'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => clearError(id, id + 'Error'));
  el.addEventListener('change', () => clearError(id, id + 'Error'));
});

// ── Form submission ───────────────────────────────────────
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value.trim();

  let valid = true;

  // Clear all errors first
  ['name', 'email', 'subject', 'message'].forEach(id => {
    clearError(id, id + 'Error');
  });

  // Validate name
  if (name.length < 2) {
    showError('name', 'nameError');
    valid = false;
  }

  // Validate email
  if (!isValidEmail(email)) {
    showError('email', 'emailError');
    valid = false;
  }

  // Validate subject
  if (!subject) {
    showError('subject', 'subjectError');
    valid = false;
  }

  // Validate message
  if (message.length < 10 || message.length > MAX_CHARS) {
    showError('message', 'messageError');
    valid = false;
  }

  if (!valid) return;

  // ── Simulate send ─────────────────────────────────────
  submitBtn.classList.add('loading');
  const originalText = submitBtn.querySelector('.btn-text').textContent;
  submitBtn.querySelector('.btn-text').textContent = 'Envoi en cours';

  await new Promise(resolve => setTimeout(resolve, 1800));

  submitBtn.classList.remove('loading');
  submitBtn.querySelector('.btn-text').textContent = originalText;

  // Show success
  successOverlay.classList.add('visible');
});

// ── Reset form ────────────────────────────────────────────
resetBtn.addEventListener('click', () => {
  form.reset();
  charCount.textContent = '0 / 500';
  charCount.classList.remove('over');
  ['name', 'email', 'subject', 'message'].forEach(id => {
    clearError(id, id + 'Error');
  });
  successOverlay.classList.remove('visible');
});
