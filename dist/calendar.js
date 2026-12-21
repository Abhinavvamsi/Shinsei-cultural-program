(()=>{
const form=document.querySelector('[data-calendar]');if(!form)return;
const q=s=>form.querySelector(s),group=form.dataset.calendar==='group',plan=q('#travel-plan'),duration=q('#travel-duration'),participants=q('#travel-participants'),month=q('#travel-month'),year=q('#travel-year'),summary=q('#calendar-summary'),apply=q('#calendar-apply'),clear=q('#clear-dates');
const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'numeric'}).formatToParts(new Date());const nowYear=Number(parts.find(p=>p.type==='year').value),nowMonth=Number(parts.find(p=>p.type==='month').value);
for(let m=1;m<=12;m++){const option=document.createElement('option');option.value=m;option.textContent=new Date(2026,m-1,1).toLocaleDateString('en-GB',{month:'long'});month.append(option)}
for(let y=nowYear;y<=nowYear+10;y++){const option=document.createElement('option');option.value=y;option.textContent=y;year.append(option)}
const count = () => Number(group ? duration.value : plan.selectedOptions[0]?.dataset.days);
const valid=()=>month.value!==''&&year.value!==''&&Number(year.value)>=nowYear&&(Number(year.value)>nowYear||Number(month.value)>=nowMonth)&&Number.isInteger(count())&&count()>=1&&count()<=60&&(!group||(Number.isInteger(Number(participants.value))&&Number(participants.value)>=10&&Number(participants.value)<=500));
const label=()=>`${month.options[month.selectedIndex].textContent} ${year.value}`;
function render(){for(const option of month.options)option.disabled=option.value!==''&&Number(year.value)===nowYear&&Number(option.value)<nowMonth;if(month.selectedOptions[0]?.disabled)month.value='';apply.disabled=form.dataset.fullyBooked==='true';clear.disabled=!month.value&&!year.value;summary.textContent=valid()?`${label()} · ${count()} days${group?' · '+participants.value+' participants':''}. Exact dates to be confirmed.`:!month.value||!year.value?'Select your travel month and year.':'Enter a valid duration and participant count.'}
[month,year,plan,duration,participants].filter(Boolean).forEach(el=>el.addEventListener('change',render));[duration,participants].filter(Boolean).forEach(el=>el.addEventListener('input',render));clear.onclick=()=>{month.value='';year.value='';render()};
document.addEventListener('click',e=>{const link=e.target.closest('[data-choose-plan]');if(!link||group)return;e.preventDefault();plan.value=link.dataset.choosePlan;document.querySelector('#plan-dialog')?.close();render();document.querySelector('#availability').scrollIntoView({behavior:'smooth'});plan.focus({preventScroll:true})});
form.addEventListener('invalid', () => { const feedback=q('#form-feedback'); if(feedback) feedback.textContent='Please complete the required fields above before continuing to Google Forms.'; }, true);
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!valid() || !form.reportValidity()) return;
  const request = group
    ? `Educational and cultural group: ${participants.value} participants. ${count()}-day program.`
    : `Request availability for ${plan.value}.`;
  const url = new URL(group ? 'https://wa.me/819060921408' : 'https://docs.google.com/forms/d/e/1FAIpQLSfkUCrYZzMmg-p3oKHcl1aE_OxoJ1BskaGXHn0yFd2EEbbzSg/viewform');
  const details = group ? '' : [
    ['Date flexibility', 'flexibility'], ['Participants', 'partySize'], ['Age', 'age'],
    ['Country of residence', 'country'], ['Contact email', 'contact']
  ].map(([label, name]) => label + ': ' + String(form.elements.namedItem(name)?.value || '').trim()).join('\n');
  const message = `${request} Preferred travel month: ${label()}. Please confirm exact dates and availability.${details ? "\n" + details : ""}`;
  if (group) {
    url.searchParams.set('text', message);
  } else {
    url.searchParams.set('usp', 'pp_url');
    const fields = { fullName: '980863929', age: '1434944732', city: '1799585204', phone: '962179134', contact: '741046745' };
    for (const [name, entry] of Object.entries(fields)) {
      url.searchParams.set('entry.' + entry, form.elements.namedItem(name).value.trim());
    }
    // The live form still has legacy required plan options. Preserve the exact
    // new program and month in its free-text enquiry field without choosing a legacy plan.
    url.searchParams.set('entry.323221764', message);
  }
  window.location.assign(url.href);
});
render();
})();
