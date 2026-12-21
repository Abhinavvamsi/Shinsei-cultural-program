(() => {
  const panel=document.querySelector('#prices-form'), message=document.querySelector('#prices-status');
  const defaults={8:{fee:269000,transport:19000,lodging:7000},12:{fee:399000,transport:31000,lodging:14000}};
  let prices={...defaults}, revision=0;
  const input=n=>panel.elements.namedItem(n);
  function total(){document.querySelector('#price-total').textContent='Estimated overall budget · ¥'+['fee','transport','lodging'].reduce((s,n)=>s+Number(input(n).value||0),0).toLocaleString();}
  function show(){const p=prices[input('days').value];for(const n of ['fee','transport','lodging']) input(n).value=p[n];total();}
  input('days').onchange=()=>{revision++;show();message.textContent='Prices are in Japanese yen. Save to publish changes.';};
  panel.addEventListener('input',()=>{revision++;total();});
  document.addEventListener('admin-auth',async e=>{
    panel.hidden=!e.detail;
    if(!e.detail)return;
    const current=++revision;
    try{const response=await fetch('/api/prices',{cache:'no-store'});if(!response.ok)throw Error();const rows=await response.json();if(current!==revision)return;for(const p of rows)prices[p.days]=p;show();message.textContent='Current prices loaded. Save to publish changes.';}catch{message.textContent='Could not load saved prices. Refresh before editing.';}
  });
  panel.onsubmit=async e=>{
    e.preventDefault();if(!panel.reportValidity())return;
    const button=panel.querySelector('[type=submit]');button.disabled=true;
    const data=Object.fromEntries(['days','fee','transport','lodging'].map(n=>[n,Number(input(n).value)]));
    try{const response=await fetch('/api/prices',{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+credential},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw Error(result.error);prices[result.days]=result;message.textContent='Saved. The website will display these prices on its next refresh.';}catch(error){message.textContent=error.message;}finally{button.disabled=false;}
  };
  show();
})();
