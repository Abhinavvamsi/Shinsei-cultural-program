(() => {
  const style = document.createElement('style');
  style.textContent = `.program-story-heading h2{font-size:clamp(38px,4.4vw,64px);max-width:620px;line-height:1.08}.program-story-heading h2 em{font-style:italic}.program-story .intro-copy>p:first-child{font-size:21px;line-height:1.75}.program-story .intro-copy .muted{font-size:18px;line-height:1.8}.program-gains-refresh h2{font-size:clamp(42px,5vw,72px);font-weight:700;letter-spacing:-3px}.program-gains-refresh .benefits-grid h3{font-size:23px;font-weight:700;line-height:1.22}.program-gains-refresh .benefits-grid p{font-size:16px;line-height:1.75}.program-gains-refresh .benefit-flower{color:var(--red)}.program-hub{padding-top:92px;padding-bottom:110px}.program-hub h2{font-size:clamp(44px,6vw,78px);max-width:760px;margin:15px 0 22px;line-height:1.05}.program-hub h2 em{font-style:italic;color:var(--red)}.program-hub>.muted{max-width:560px;font-size:18px;line-height:1.8}.hub-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:52px}.hub-card{display:flex;flex-direction:column;min-height:265px;padding:28px;background:#fff;border:1px solid #d7d8d0;transition:transform .35s,box-shadow .35s,border-color .35s}.hub-card:hover{transform:translateY(-8px);border-color:var(--red);box-shadow:0 18px 35px #1d212b14}.hub-card span{font:14px Georgia,serif;color:var(--red);margin-bottom:42px}.hub-card h3{font:400 25px/1.2 Manrope,sans-serif;letter-spacing:-.8px;margin-bottom:12px}.hub-card p{font-size:14px;line-height:1.7;color:var(--muted);margin:0}.group-experience main> :not(.hero),.individual-experience main> :not(.hero){transition:opacity .3s}@media(max-width:700px){.program-story-heading h2{font-size:39px}.program-story .intro-copy>p:first-child{font-size:19px}.program-gains-refresh h2{font-size:45px}.program-gains-refresh .benefits-grid h3{font-size:21px}.program-hub{padding-top:62px;padding-bottom:72px}.program-hub h2{font-size:46px}.hub-grid{grid-template-columns:1fr;margin-top:35px}.hub-card{min-height:210px}.hub-card span{margin-bottom:28px}}`;
  document.head.append(style);
  const page = document.body;
  [...document.querySelectorAll('nav a')].filter(a => /about us/i.test(a.textContent)).forEach(a => { a.textContent = 'About the program'; });
  const navTargets = page.classList.contains('group-experience') ? {
    'About the program':'group-program.html','What you’ll gain':'group-journey.html','Group pricing':'group-fees.html','Fees & dates':'group-fees.html','Contact':'group-fees.html#contact'
  } : {
    'About the program':'individual-program.html','What you’ll gain':'individual-life.html','Life in Japan':'individual-life.html','Fees & dates':'individual-fees.html','Contact':'individual-fees.html#contact'
  };
  Object.entries(navTargets).forEach(([label, href]) => [...document.querySelectorAll('nav a')].filter(a => a.textContent.trim().toLowerCase() === label.toLowerCase()).forEach(a => { a.href = href; }));
  const createHub = (group) => {
    const main = document.querySelector('main#main');
    const hero = main?.querySelector('.hero');
    if (!main || !hero) return;
    [...main.children].forEach(child => { if (child !== hero) child.hidden = true; });
    const hub = document.createElement('section');
    hub.className = 'program-hub wrap';
    hub.innerHTML = group ? `<div class="eyebrow">YOUR GROUP JOURNEY</div><h2>Explore Japan together.<br><em>Choose your next step.</em></h2><p class="muted">A clear route through culture, innovation, planning, and support for groups of 10 or more.</p><div class="hub-grid"><a class="hub-card" href="group-program.html"><span>01</span><h3>About the program</h3><p>See how a classroom without walls brings culture, science, and connection together.</p></a><a class="hub-card" href="group-journey.html"><span>02</span><h3>What you’ll gain</h3><p>Explore the learning themes, city discoveries, and shared experiences.</p></a><a class="hub-card" href="group-fees.html"><span>03</span><h3>Plan dates & group details</h3><p>Choose a preferred month, group size, and duration before contacting Shinsei.</p></a></div>` : `<div class="eyebrow">YOUR JAPAN JOURNEY</div><h2>Everything you need.<br><em>One clear beginning.</em></h2><p class="muted">Choose a chapter below instead of scrolling through one long page.</p><div class="hub-grid"><a class="hub-card" href="individual-program.html"><span>01</span><h3>About the program</h3><p>Read the story, rhythm, and perspective behind your time in Japan.</p></a><a class="hub-card" href="individual-life.html"><span>02</span><h3>What you’ll gain & life in Japan</h3><p>Explore practical Japanese, confidence, homestay moments, and cultural experiences.</p></a><a class="hub-card" href="individual-fees.html"><span>03</span><h3>Fees & dates</h3><p>Compare pathways, choose a preferred travel month, and apply.</p></a></div>`;
    main.append(hub);
  };
  if (page.classList.contains('group-experience')) { createHub(true); return; }
  if (!page.classList.contains('individual-experience')) return;
  createHub(false);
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
