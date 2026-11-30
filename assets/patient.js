(() => {
  'use strict';
  const root=document.querySelector('#detailRoot');
  const params=new URLSearchParams(window.location.search);
  const id=params.get('id');
  const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const field=(label,value,opts={})=>`<div class="field"><span class="field-label">${h(label)}</span><div class="field-value ${value===null||value===''||value===undefined?'missing':''}">${value===null||value===undefined||value===''?'Not available':opts.html?opts.html:h(value)}</div></div>`;
  const section=(sym,title,fields,full=false)=>`<section class="info-card ${full?'full':''}"><div class="card-section-heading"><span class="section-symbol">${sym}</span><h2>${h(title)}</h2></div><div class="field-grid">${fields}</div></section>`;
  const badgeStatus=status=>`<span class="pill ${h(status.toLowerCase().replaceAll(' ','-'))}">${h(status)}</span>`;
  if(!id || !/^ONC-\d{4}$/.test(id)){root.innerHTML='<div class="detail-loading">Invalid patient ID. <a href="./">Return to the registry</a>.</div>';return;}
  fetch(`data/details/${encodeURIComponent(id)}.json`,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Patient record not found');return r.json()}).then(p=>{
    if(p.patient_id!==id)throw Error('Patient identity mismatch');
    document.title=`${p.patient_name} · Northstar Oncology`;
    const initials=p.patient_name.split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase();
    root.innerHTML=`
      <div class="detail-head"><div class="detail-header-left"><span class="detail-avatar">${h(initials)}</span><div><div class="detail-kicker">PATIENT PROFILE · ${h(p.patient_id)}</div><h1>${h(p.patient_name)}</h1><div class="detail-sub">${h(p.cancer_type)} &nbsp;·&nbsp; ${h(p.clinic)}</div></div></div><span class="detail-chip">✦ &nbsp; Synthetic record</span></div>
      <div class="detail-grid">
      ${section('▤','Patient information',[
        field('Patient ID',p.patient_id),field('Medical record number',p.mrn),field('Full name',p.patient_name),field('Date of birth',p.dob),field('Cancer type',p.cancer_type),field('Diagnosis code',p.diagnosis_code)].join(''))}
      ${section('◈','Treatment details',[
        field('Medication / drug',p.drug_name),field('Planned date of service',p.planned_dos),field('Appointment date',p.appointment_date),field('Treating provider',p.treating_provider),field('Location',p.clinic)].join(''))}
      ${section('▣','Insurance information',[
        field('Primary payer',p.primary_payer),field('Plan name',p.plan_name),field('Member ID',p.member_id),field('Authorization required',p.authorization_required)].join(''))}
      ${section('✓','Authorization details',[
        field('Authorization status',p.authorization_status,{html:badgeStatus(p.authorization_status)}),field('Authorization number',p.authorization_number),field('Authorization valid until',p.authorization_valid_until),field('Record last updated',p.last_updated.slice(0,10))].join(''))}
      <section class="info-card full"><div class="card-section-heading"><span class="section-symbol">☷</span><h2>Clinical operations note</h2></div><div class="note-banner"><strong>Read-only assessment record.</strong> ${h(p.record_notes)} This demonstration does not include real PHI and must not be used for medical or coverage decisions.</div></section>
      </div><div class="detail-foot"><span>Source record: ${h(p.patient_id)} · Read only</span><span>Last updated ${h(p.last_updated.replace('T',' ').replace('Z',' UTC'))}</span></div>`;
  }).catch(e=>root.innerHTML=`<div class="detail-loading">${h(e.message)}. <a href="./">Return to the registry</a>.</div>`);
})();
