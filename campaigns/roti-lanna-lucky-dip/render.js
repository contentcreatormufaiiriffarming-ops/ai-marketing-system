// Renders each <section class="slide"> in carousel.html to slides/NN.png (1080x1350)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1080,height:1350}, deviceScaleFactor:1 });
  await p.goto('file://' + path.join(__dirname, process.argv[2] || 'carousel.html')); await p.waitForLoadState('networkidle');
  await p.evaluate(() => document.fonts.ready);
  const s = await p.$$('section.slide');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: path.join(__dirname, process.argv[3] || 'slides', String(i+1).padStart(2,'0') + '.png') });
  console.log(s.length + ' slides'); await b.close();
})();
