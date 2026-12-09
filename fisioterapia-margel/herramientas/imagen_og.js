// Crea img/og-margel.jpg (1200x630), la imagen que se ve al compartir la web en WhatsApp o redes.
// Uso: node herramientas/imagen_og.js   (necesita Playwright)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const B = path.join(__dirname, '..');
const uri = (f, m) => `data:${m};base64,` + fs.readFileSync(path.join(B, f)).toString('base64');
const logo = fs.readFileSync(path.join(B, 'img/logo-simbolo.svg'), 'utf8');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<style>
  @font-face{font-family:T;src:url(${uri('fonts/bricolage-grotesque-latin-600-normal.woff2','font/woff2')});font-weight:600}
  @font-face{font-family:T;src:url(${uri('fonts/bricolage-grotesque-latin-300-normal.woff2','font/woff2')});font-weight:300}
  @font-face{font-family:F;src:url(${uri('fonts/figtree-latin-500-normal.woff2','font/woff2')})}
  body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:640px 560px;background:#172a39;color:#f8f4eb;font-family:F}
  .t{box-sizing:border-box;height:630px;padding:60px;display:flex;flex-direction:column}.l{width:96px;color:#f8f4eb}.l svg{width:100%;height:auto}
  h1{font:600 68px/1.02 T;margin:auto 0 18px;letter-spacing:-.02em}h1 span{display:block;font-weight:300}
  p{margin:0;font-size:22px;letter-spacing:.14em;text-transform:uppercase;color:#d7d0c5}
  .f{box-sizing:border-box;height:630px;background:#ad9980;padding:40px 40px 40px 0;display:flex}.f img{width:100%;height:100%;object-fit:cover;object-position:40% 60%;border-radius:18px}
  </style><div class=t><div class=l>${logo}</div><h1>Fisioterapia<span>Margel</span></h1><p>Puerto de la Torre · Málaga</p></div><div class=f><img src="${uri('img/sala-camilla-800.jpg','image/jpeg')}"></div>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(B, 'img/og-margel.jpg'), type: 'jpeg', quality: 85 });
  await b.close(); console.log('img/og-margel.jpg creada');
})();
