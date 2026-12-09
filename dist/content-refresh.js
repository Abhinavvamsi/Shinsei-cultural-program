(() => {
  const style = document.createElement('style');
  style.textContent = `.program-story-heading h2{font-size:clamp(38px,4.4vw,64px);max-width:620px;line-height:1.08}.program-story-heading h2 em{font-style:italic}.program-story .intro-copy>p:first-child{font-size:21px;line-height:1.75}.program-story .intro-copy .muted{font-size:18px;line-height:1.8}.program-gains-refresh h2{font-size:clamp(42px,5vw,72px);font-weight:700;letter-spacing:-3px}.program-gains-refresh .benefits-grid h3{font-size:23px;font-weight:700;line-height:1.22}.program-gains-refresh .benefits-grid p{font-size:16px;line-height:1.75}.program-gains-refresh .benefit-flower{color:var(--red)}@media(max-width:700px){.program-story-heading h2{font-size:39px}.program-story .intro-copy>p:first-child{font-size:19px}.program-gains-refresh h2{font-size:45px}.program-gains-refresh .benefits-grid h3{font-size:21px}}`;
  document.head.append(style);
  [...document.querySelectorAll('nav a')].filter(a => /about us/i.test(a.textContent)).forEach(a => { a.textContent = 'About the program'; });
})();
