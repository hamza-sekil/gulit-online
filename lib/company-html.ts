// /company: the M O M Manufacturing PLC page. It replaces the old company website
// (mommanufacturingplc.com), which now forwards here (see oldSiteRedirect in worker/index.ts).
import { BUSINESS as B } from './legal-html';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const services: [string, string, string, string][] = [
  ['soap', 'Soap manufacturing', 'የሳሙና ፋብሪካ', 'We make laundry and bath soap from raw materials in our own factory. Brands: Pulito, Pulito Super Bleach, Zote (white and orange), Mydlo, Malibu, Nitsuh bath soap, Tval, Walif, Bon Savon and Zeyla. Laundry soaps come in 100 to 250 g; Nitsuh bath soap in 70 to 150 g.'],
  ['gulit', 'Gulit Online Market', 'ጉሊት ኦንላይን ገበያ', 'Our online market in Addis Ababa: groceries from supermarkets delivered to your door, plus laundry pickup, home repair, garage services and wholesale.'],
  ['import', 'Import and export', 'ኢምፖርትና ኤክስፖርት', 'Seventeen years of importing goods into Ethiopia from China, Dubai, Turkey and beyond. We give one full landing cost before you pay.'],
  ['wholesale', 'Wholesale and distribution', 'ጅምላና ስርጭት', 'Factory-direct wholesale to shops in Addis Ababa, and agents in regional cities.'],
  ['logistics', 'Logistics and transit', 'ሎጂስቲክስና ትራንዚት', 'Moving goods from Djibouti port to Addis Ababa and on to your city.'],
  ['furniture', 'Furniture production and import', 'የቤት ዕቃ ምርትና ኢምፖርት', 'Furniture made locally and imported for homes, offices and hotels.'],
  ['construction', 'Construction and renovation', 'ግንባታና እድሳት', 'Building, finishing and renovation, with Gulit MEP engineers for electrical, plumbing and mechanical work.'],
];

const ld = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://gulitonline.com/company#organization',
  name: 'M O M Manufacturing PLC',
  legalName: 'M O M MANUFACTURING PLC',
  alternateName: ['MOM Manufacturing PLC', 'M.O.M Manufacturing PLC'],
  url: 'https://gulitonline.com/company',
  sameAs: ['https://www.mommanufacturingplc.com/'],
  logo: 'https://gulitonline.com/icon-512.png',
  foundingDate: '2009',
  founder: { '@type': 'Person', name: 'Hamza Kebede' },
  telephone: B.phone,
  email: B.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Bole, Woreda 13/14', addressLocality: 'Addis Ababa', addressCountry: 'ET' },
  brand: [{ '@type': 'Brand', name: 'Gulit Online Market', alternateName: 'ጉሊት' }, { '@type': 'Brand', name: 'Pulito', alternateName: 'ፑሊቶ' }],
};

export const companyHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>M O M Manufacturing PLC · Soap factory, import and Gulit Online Market</title><meta name="description" content="M O M Manufacturing PLC, founded in 2009 in Addis Ababa: Pulito soap factory, import and export, wholesale, logistics, furniture, construction and Gulit Online Market."><link rel="canonical" href="https://gulitonline.com/company"><link rel="icon" href="/favicon.svg"><meta property="og:title" content="M O M Manufacturing PLC"><meta property="og:description" content="Soap manufacturing, import and export, wholesale and Gulit Online Market, Addis Ababa."><meta property="og:image" content="https://gulitonline.com/social/og.jpg"><meta name="referrer" content="no-referrer"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script><style>body{margin:0;font:17px/1.65 Arial,sans-serif;color:#18372f;background:#f6f5f0}header{background:#133d32;color:#fff;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px}header a{color:#d5ed84;text-decoration:none;font-weight:700;font-size:22px}header span{color:#cfe3d6;font-size:14px}main{max-width:820px;margin:0 auto;padding:24px 18px 60px;background:#fff}h1{font-size:30px;line-height:1.2;margin:8px 0 6px}h2{font-size:21px;margin:30px 0 10px}.am{font-family:"Noto Sans Ethiopic","Nyala","Abyssinica SIL",serif}.lead{font-size:18px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.card{border:1px solid #e3e8df;border-radius:12px;padding:14px 16px;background:#fbfcf8}.card h3{margin:0 0 2px;font-size:17px}.card .am{color:#e8613c;font-size:15px;margin:0 0 6px}.card p{margin:0;font-size:15px}.cta{display:inline-block;background:#133d32;color:#fff;border-radius:999px;padding:10px 18px;margin:6px 8px 0 0;text-decoration:none;font-weight:700}.contact{background:#eef4e4;border-radius:10px;padding:14px 16px}a{color:#133d32}nav{display:flex;gap:16px;flex-wrap:wrap;margin-top:30px;padding-top:16px;border-top:1px solid #e3e8df}.muted{color:#627269;font-size:15px}</style></head><body><header><a href="/">Gulit.</a><span>M O M Manufacturing PLC</span></header><main>
<h1>M O M Manufacturing PLC</h1>
<p class="am lead" lang="am">ኤም ኦ ኤም ማኑፋክቸሪንግ ኃ/የተ/የግ/ማ — ሳሙና ፋብሪካ፣ ኢምፖርትና ኤክስፖርት፣ ጅምላ ንግድ እና ጉሊት ኦንላይን ገበያ።</p>
<p class="lead">M O M Manufacturing PLC was founded in <b>2009</b> by <b>Hamza Kebede</b> in Addis Ababa, Ethiopia. We make soap in our own factory, import and export goods, supply shops wholesale, and run <a href="/">Gulit Online Market</a>, our delivery service in Addis Ababa.</p>
<p class="muted">This page replaces our old website, mommanufacturingplc.com.</p>
<a class="cta" href="/">Shop on Gulit</a><a class="cta" href="/?department=import">Import for me</a><a class="cta" href="/agents">Become an agent</a>
<h2>What we do</h2>
<div class="grid">${services.map(([id, en, am, text]) => `<div class="card" id="${id}"><h3>${esc(en)}</h3><p class="am" lang="am">${esc(am)}</p><p>${esc(text)}</p></div>`).join('')}</div>
<h2 id="contact">Contact</h2>
<div class="contact"><b>M O M Manufacturing PLC</b><br>Bole, Woreda 13/14, Addis Ababa, Ethiopia<br>Phone: <a href="tel:${B.phone}">${B.phone}</a> · <a href="tel:${B.phone2}">${B.phone2}</a><br>Email: <a href="mailto:${B.email}">${B.email}</a> · <a href="mailto:info@mommanufacturingplc.com">info@mommanufacturingplc.com</a><br>Telegram: <a href="https://t.me/gulitonline1">t.me/gulitonline1</a> · TikTok: <a href="https://www.tiktok.com/@gulitonline">@gulitonline</a></div>
<nav><a href="/">Shop</a><a href="/about">About Gulit</a><a href="/apps">Gulit apps</a><a href="/partners">Sell on Gulit</a><a href="/support">Help &amp; support</a><a href="/privacy">Privacy policy</a></nav>
</main></body></html>`;
