

function parseCSV(txt){
  const lines = txt.trim().split(/\r?\n/);
  const head = lines[0].split(',').map(s=>s.trim().toLowerCase());
  const ix = k => head.indexOf(k);
  return lines.slice(1).map(l => {
    const c = l.split(','); 
    return { reviewer: c[ix('reviewer')] || 'Anonymous',
             rating:   c[ix('rating')]   || '',
             date:     c[ix('date')]     || '',
             text:     c[ix('text')]     || '' };
  });
}

function stars(s){
  const m = String(s||'').match(/(\d+(?:\.\d+)?)/);
  const n = m ? Math.max(1,Math.min(5,Math.round(parseFloat(m[1])))) : 0;
  return n ? '★'.repeat(n) : '★ N/A';
}

fetch('trip_advisor.csv')
  .then(r => r.text())
  .then(t => {
    const rows = parseCSV(t);
    const box = document.getElementById('reviews');
    box.innerHTML = '';
    rows.slice(0,20).forEach(r=>{
      box.insertAdjacentHTML('beforeend', `
        <article class="card review">
          <div class="head">
            <strong class="who">${r.reviewer}</strong>
            <span class="rating">${stars(r.rating)}</span>
          </div>
          <div class="date">${r.date}</div>
          <p>${r.text}</p>
        </article>`);
    });
  })
  .catch(()=>{ document.getElementById('reviews').textContent='Could not load trip_advisor.csv'; });
