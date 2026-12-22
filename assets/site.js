(() => {
  const KEY = 'mathify-done';
  let done = [];
  try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {} };
  const links = [...document.querySelectorAll('[data-lesson]')];
  for (const a of links) if (done.includes(a.dataset.lesson)) {
    a.classList.add('done');
    a.insertAdjacentHTML('beforeend', '<span class="skip">(finished)</span>');
  }
  const resume = document.querySelector('[data-resume]');
  const next = links.find(a => !done.includes(a.dataset.lesson));
  if (resume && done.length && next) { resume.href = next.href; resume.textContent = 'Continue with lesson ' + next.querySelector('.n').textContent; }
  document.querySelector('[data-finish]')?.addEventListener('click', () => {
    const s = document.querySelector('main').dataset.slug;
    if (!done.includes(s)) { done.push(s); save(); }
  });
  const cur = document.querySelector('.side [aria-current]');
  if (cur) { const s = document.querySelector('.side'); s.scrollTop = cur.offsetTop - s.clientHeight / 2; }
  document.querySelectorAll('.q').forEach(q => q.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const why = q.querySelector('.why'); why.dataset.t ??= why.innerHTML;
    const ok = b.dataset.ok === '1';
    b.classList.add(ok ? 'right' : 'wrong');
    why.hidden = false;
    why.innerHTML = ok ? '<strong>Yes.</strong> ' + why.dataset.t : 'Not that one. Have another try.';
  }));
})();
