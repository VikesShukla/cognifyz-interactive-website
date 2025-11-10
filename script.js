// Combined JS for interactivity, API integration, form validation, navigation
document.addEventListener('DOMContentLoaded', function () {
  // Tab buttons (task nav)
  document.querySelectorAll('[data-target]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.dataset.target || btn.getAttribute('data-target');
      location.hash = id;
      document.querySelectorAll('.task').forEach(t => t.classList.remove('highlight'));
      const target = document.querySelector(id);
      if (target) {
        target.scrollIntoView({behavior:'smooth', block:'start'});
        target.classList.add('highlight');
        setTimeout(()=>target.classList.remove('highlight'), 1500);
      }
      // update active style
      document.querySelectorAll('[data-target]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // highlight CSS for quick feedback
  const style = document.createElement('style');
  style.textContent = `.highlight{ box-shadow: 0 8px 40px rgba(111,43,232,0.22); transform: translateY(-4px); transition: all 300ms ease; }`;
  document.head.appendChild(style);

  // Task 4: background toggle
  const bgToggle = document.getElementById('bgToggle');
  let altBg = false;
  if (bgToggle) bgToggle.addEventListener('click', () => {
    altBg = !altBg;
    if (altBg) {
      document.body.style.background = 'linear-gradient(180deg,#0e102e,#071028)';
    } else {
      document.body.style.background = '';
    }
  });

  // Pulse animation demo button
  const pulseBtn = document.getElementById('pulseBtn');
  if (pulseBtn) pulseBtn.addEventListener('click', ()=> {
    pulseBtn.animate([
      { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,255,225,0.0)' },
      { transform: 'scale(1.06)', boxShadow: '0 18px 50px rgba(0,255,225,0.08)' },
      { transform: 'scale(1)', boxShadow: '0 0 0 rgba(0,255,225,0.0)' }
    ], { duration: 650, easing:'cubic-bezier(.2,.9,.3,1)'});
  });

  // Task 5: API integration (JSONPlaceholder)
  const fetchBtn = document.getElementById('fetchPosts');
  const clearBtn = document.getElementById('clearPosts');
  const postsContainer = document.getElementById('postsContainer');

  async function fetchPosts() {
    fetchBtn.disabled = true;
    fetchBtn.textContent = 'Loading...';
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
      const data = await res.json();
      postsContainer.innerHTML = '';
      data.forEach(post => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6';
        const el = document.createElement('div');
        el.className = 'post';
        el.innerHTML = `<h5 class="mb-2 text-strong">${escapeHtml(post.title)}</h5><p class="muted small">${escapeHtml(post.body)}</p>`;
        col.appendChild(el);
        postsContainer.appendChild(col);
      });
    } catch (err) {
      postsContainer.innerHTML = `<div class="col-12"><div class="alert alert-danger">Failed to fetch posts. Check your connection.</div></div>`;
      console.error(err);
    } finally {
      fetchBtn.disabled = false;
      fetchBtn.textContent = 'Fetch Posts';
    }
  }

  if (fetchBtn) fetchBtn.addEventListener('click', fetchPosts);
  if (clearBtn) clearBtn.addEventListener('click', () => postsContainer.innerHTML = '');

  // Task 6: Form validation
  const form = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const isValid = validateForm(form);
      if (isValid) {
        // simulate submission (no backend here)
        formAlert.innerHTML = `<div class="alert alert-success">Form validated & (simulated) submitted. Thanks, ${escapeHtml(form.name.value)}!</div>`;
        form.reset();
      } else {
        formAlert.innerHTML = `<div class="alert alert-danger">Please fix the validation errors above.</div>`;
      }
    });
  }

  function validateForm(form) {
    let ok = true;
    Array.from(form.elements).forEach(el => {
      if (!el.checkValidity()) {
        ok = false;
        el.classList.add('is-invalid');
      } else {
        el.classList.remove('is-invalid');
      }
    });
    return ok;
  }

  // Small escape helper
  function escapeHtml(str='') {
    return String(str).replace(/[&<>"']/g, function(m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]); });
  }

  // Auto-open section from hash
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView({behavior:'smooth'});
  }
});
