(() => {
  async function refresh(){
    try{
      const response=await fetch('/api/prices',{cache:'no-store',signal:AbortSignal.timeout(10000)});
      if(!response.ok)return;
      const rows=await response.json();
      for(const price of rows){
        const values={...price,total:price.fee+price.transport+price.lodging};
        document.querySelectorAll('[data-program="'+price.days+'"][data-price]').forEach(el=>{
          const value=values[el.dataset.price];
          if(!Number.isFinite(value))return;
          el.dataset.yen=value;
          el.textContent=new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY'}).format(value);
        });
      }
      document.dispatchEvent(new Event('prices-updated'));
    }catch{}
  }
  refresh();setInterval(refresh,60000);
})();
