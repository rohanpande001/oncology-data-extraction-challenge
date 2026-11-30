(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const PAGE_SIZE = 20; // 48 patients fit in 3 pages
  const state = { records: [], filtered: [], page: 1, pageSize: PAGE_SIZE, search: '', cancer: 'all', auth: 'all', appt: 'all', sort: 'patient_id', asc: true };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const formatDob = iso => { if (!iso) return '—'; const [y,m,d] = iso.split('-');return `${d} ${new Date(Number(y),Number(m)-1,Number(d)).toLocaleString('en-GB',{month:'short'})} ${y}`; };
  const formatAppt = formatDob;
  const detailUrl = id => `patient.html?id=${encodeURIComponent(id)}`;
  function render() {
    let r = state.records.filter(x => {
      const q = state.search.toLowerCase();
      return (state.cancer === 'all' || x.cancer_type === state.cancer)
        && (state.auth === 'all' || x.authorization_required === state.auth)
        && (state.appt === 'all' || x.appointment_date === state.appt)
        && (!q || [x.patient_id,x.patient_name,x.cancer_type,x.drug_name,x.dob,x.appointment_date,formatAppt(x.appointment_date)].some(v => String(v ?? '').toLowerCase().includes(q)));
    });
    r.sort((a,b)=>{const x=String(a[state.sort]??''),y=String(b[state.sort]??'');const c=x.localeCompare(y,undefined,{numeric:true,sensitivity:'base'});return state.asc?c:-c;});
    state.filtered = r;
    const totalPages = Math.max(1, Math.ceil(r.length/state.pageSize));
    state.page = Math.min(Math.max(1,state.page),totalPages);
    const view = r.slice((state.page-1)*state.pageSize,state.page*state.pageSize);
    $('#tableCount').textContent = r.length;
    $('#patientBody').innerHTML = view.length ? view.map(p => `<tr class="patient-row" data-id="${escapeHtml(p.patient_id)}" tabindex="0" aria-label="Open ${escapeHtml(p.patient_name)} patient detail"><td><a class="name-link" href="${detailUrl(p.patient_id)}">${escapeHtml(p.patient_name)}</a><div class="patient-id">${escapeHtml(p.patient_id)}</div></td><td class="cancer-label">${escapeHtml(p.cancer_type)}</td><td>${formatDob(p.dob)}</td><td class="drug-label">${escapeHtml(p.drug_name)}</td><td class="appt-date">${formatAppt(p.appointment_date)}</td><td><span class="auth-badge ${p.authorization_required==='Yes'?'yes':'no'}">${escapeHtml(p.authorization_required)}</span></td><td class="view-arrow">→</td></tr>`).join('') : '<tr><td class="empty-state" colspan="7">No patients found. Try a different search or filter.</td></tr>';
    const start = r.length ? (state.page-1)*state.pageSize+1:0;
    const end = Math.min(r.length,state.page*state.pageSize);
    $('#resultsText').textContent = `Showing ${start}–${end} of ${r.length} records`;
    $('#prevPage').disabled=state.page<=1;$('#nextPage').disabled=state.page>=totalPages;
    let pageButtons=[];
    for(let p=1;p<=totalPages;p++) {if(totalPages<=7||p===1||p===totalPages||Math.abs(p-state.page)<=1)pageButtons.push(`<button class="page-num ${p===state.page?'active':''}" data-page="${p}" aria-label="Page ${p}" ${p===state.page?'aria-current="page"':''}>${p}</button>`);else if(!pageButtons.at(-1)?.includes('dots'))pageButtons.push('<span class="dots" aria-hidden="true">…</span>');}
    $('#pageNumbers').innerHTML=pageButtons.join('');
  }
  function reset(){state.page=1;render()}
  $('#searchInput').addEventListener('input',e=>{state.search=e.target.value.trim();reset()});
  $('#filterCancer').addEventListener('change',e=>{state.cancer=e.target.value;reset()});
  $('#filterAppt').addEventListener('change',e=>{state.appt=e.target.value;reset()});
  $('#filterAuth').addEventListener('change',e=>{state.auth=e.target.value;reset()});
  $('#prevPage').addEventListener('click',()=>{state.page--;render()});
  $('#nextPage').addEventListener('click',()=>{state.page++;render()});
  $('#pageNumbers').addEventListener('click',e=>{const btn=e.target.closest('button[data-page]');if(btn){state.page=Number(btn.dataset.page);render()}});
  $('#patientBody').addEventListener('click',e=>{const row=e.target.closest('tr[data-id]'); if(row&&!e.target.closest('a'))window.location.href=detailUrl(row.dataset.id)});
  $('#patientBody').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const row=e.target.closest('tr[data-id]');if(row&&!e.target.closest('a')){e.preventDefault();window.location.href=detailUrl(row.dataset.id)}}});
  document.querySelectorAll('button[data-sort]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.sort;if(state.sort===key){state.asc=!state.asc}else{state.sort=key;state.asc=true}reset()}));
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchInput').focus()}});
  fetch('data/patients.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('List request returned HTTP '+r.status);return r.json()}).then(data=>{
    if(!Array.isArray(data.patients))throw Error('Expected patients array');
    state.records=data.patients;
    $('#statTotal').textContent=state.records.length;
    $('#statAuth').textContent=state.records.filter(x=>x.authorization_required==='Yes').length;
    const unique=[...new Set(state.records.map(x=>x.cancer_type))].sort();
    $('#statTypes').textContent=unique.length;
    const select=$('#filterCancer'); unique.forEach(c=>{const option=document.createElement('option');option.value=c;option.textContent=c;select.appendChild(option)});
    const apptSelect=$('#filterAppt'); [...new Set(state.records.map(x=>x.appointment_date).filter(Boolean))].sort().forEach(d=>{const option=document.createElement('option');option.value=d;option.textContent=formatAppt(d);apptSelect.appendChild(option)});
    render();
  }).catch(err=>{$('#patientBody').innerHTML='<tr><td class="empty-state" colspan="7">Unable to load patient data. Please use a local web server or GitHub Pages rather than opening the HTML file directly.</td></tr>';$('#resultsText').textContent=err.message;});
})();
