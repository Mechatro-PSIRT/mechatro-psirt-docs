const base = JSON.parse(document.getElementById('site-base').textContent);
const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const open = document.getElementById('navigation').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const input = document.getElementById('search');
const results = document.getElementById('results');
let documents;
let request;
let sequence = 0;
input.addEventListener('input', async () => {
  const current = ++sequence;
  const query = input.value.trim().toLocaleLowerCase();
  results.replaceChildren();
  if (!query) return;
  try {
    request ??= fetch(base + 'search.json').then(r => {
      if (!r.ok) throw new Error('Search unavailable');
      return r.json();
    });
    documents ??= await request;
    if (current !== sequence) return;
    const words = query.split(/\s+/);
    const matches = documents.filter(d => words.every(w => (d.title + ' ' + d.text).toLocaleLowerCase().includes(w)));
    const summary = document.createElement('p');
    summary.textContent = `${matches.length}개 문서`;
    results.append(summary);
    matches.forEach(d => {
      const a = document.createElement('a');
      a.href = base + d.path;
      a.textContent = d.title;
      results.append(a);
    });
  } catch {
    request = undefined;
    results.textContent = '검색을 불러오지 못했습니다. 문서 목록을 이용해 주세요.';
  }
});
