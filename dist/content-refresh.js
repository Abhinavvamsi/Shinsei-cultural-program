(() => {
  const style = document.createElement('style');
  style.textContent = `.program-story-heading h2{font-size:clamp(38px,4.4vw,64px);max-width:620px;line-height:1.08}.program-story-heading h2 em{font-style:italic}.program-story .intro-copy>p:first-child{font-size:21px;line-height:1.75}.program-story .intro-copy .muted{font-size:18px;line-height:1.8}.program-gains-refresh h2{font-size:clamp(42px,5vw,72px);font-weight:700;letter-spacing:-3px}.program-gains-refresh .benefits-grid h3{font-size:23px;font-weight:700;line-height:1.22}.program-gains-refresh .benefits-grid p{font-size:16px;line-height:1.75}.program-gains-refresh .benefit-flower{color:var(--red)}@media(max-width:700px){.program-story-heading h2{font-size:39px}.program-story .intro-copy>p:first-child{font-size:19px}.program-gains-refresh h2{font-size:45px}.program-gains-refresh .benefits-grid h3{font-size:21px}}`;
  document.head.append(style);
  const page = document.body;
  [...document.querySelectorAll('nav a')].filter(a => /about us/i.test(a.textContent)).forEach(a => { a.textContent = 'About the program'; });
  if (!page.classList.contains('individual-experience')) return;
  const intro = document.querySelector('section.intro#about');
  if (intro) {
    intro.classList.add('program-story');
    intro.innerHTML = `<div class="program-story-heading"><div class="eyebrow">ABOUT THE PROGRAM</div><h2><em>What if your days felt different for a while?</em></h2></div><div class="intro-copy"><p>Same streets. Same faces. Same noise. Then one evening, you’re by the sea in Japan, hearing a language you don’t speak yet, and for the first time in a while, you’re in no hurry to be anywhere else.</p><p class="muted">Spend some days in Japan with Shinsei. Meet people you wouldn’t ordinarily meet, try things you’ve only seen from a distance, and see what a different rhythm does for you.</p></div><div class="seal" aria-hidden="true">新<br>生</div>`;
  }
  const gains = document.querySelector('section.benefits#gains');
  if (gains) {
    gains.classList.add('program-gains-refresh');
    gains.querySelector('.eyebrow').textContent = 'WHAT YOU’LL GAIN';
    gains.querySelector('h2').innerHTML = 'What You’ll Gain';
    const lead = gains.querySelector('.muted');
    if (lead) lead.textContent = 'Bring home new experiences, practical skills, and a little more confidence in your own next step.';
    const grid = gains.querySelector('.benefits-grid');
    if (grid) grid.innerHTML = `<article><span class="benefit-flower" aria-hidden="true">❀</span><h3>New experiences and a fresh perspective</h3><p>Explore new places in Japan and see how a change of scenery can give you a fresh outlook on everyday life.</p></article><article><span class="benefit-flower" aria-hidden="true">❀</span><h3>Practical Japanese</h3><p>Learn useful Japanese and put it into practice in everyday situations.</p></article><article><span class="benefit-flower" aria-hidden="true">❀</span><h3>More confidence and independence</h3><p>Meet people from a different culture, start conversations, and get more comfortable doing things outside your usual routine.</p></article><article><span class="benefit-flower" aria-hidden="true">❀</span><h3>A certificate of completion</h3><p>Receive a certificate from Shinsei after completing the program.</p></article>`;
  }
})();
