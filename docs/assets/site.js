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
  for (const a of document.querySelectorAll('[data-resume]')) {
    const all = a.dataset.resume.split(' '), i = all.findIndex(s => !done.includes(s));
    if (i > 0) { a.href = all[i] + '.html'; a.textContent = 'Continue with lesson ' + (i + 1); }
  }
  // front page: how far you are in each course, and a way straight back to the last one
  for (const p of document.querySelectorAll('[data-progress]')) {
    const all = p.dataset.progress.split(' '), n = all.filter(s => done.includes(s)).length;
    if (n) { p.textContent = n === all.length ? `All ${n} lessons finished` : `${n} of ${all.length} lessons finished`; p.insertAdjacentHTML('beforeend', `<span class="bar"><span style="width:${100 * n / all.length}%"></span></span>`); }
  }
  const back = document.querySelector('[data-last]');
  if (back) for (const s of [...done].reverse()) {
    const a = [...document.querySelectorAll('[data-resume]')].find(a => a.dataset.resume.split(' ').includes(s)), next = a?.dataset.resume.split(' ').find(s => !done.includes(s));
    if (next) { back.href = next + '.html'; back.textContent = 'Continue with ' + a.closest('.tile').querySelector('h3').textContent.replace(/^(The|Al|Co|Di|To|Kn)/, m => m.toLowerCase()); break; }
  }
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
