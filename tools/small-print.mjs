// The free footer tool: site/website-footer-generator.html. Built by seo.mjs (npm run seo).
// Everything runs in the visitor's browser; nothing typed is sent or stored.
// Sources read on 1 January 2027: Companies Act 2014 s.151 · S.I. 68/2003 reg. 7 · Directive 2000/31/EC recital 18.
export const FOOTER_TOOL = {
  file: 'website-footer-generator.html',
  crumb: 'Footer generator',
  title: 'Website footer generator for Irish businesses · ufuk.ie',
  desc: 'Free tool: fill in the blanks and copy the legal details an Irish business website has to show. Each line names the law behind it.',
  h1: 'Your small print, written out.',
  lead: 'Irish law asks a business website to say who is behind it. Fill in the blanks and copy the footer. Nothing you type leaves this page.',
  published: '2027-01-01',
};

const S151 = 'https://www.irishstatutebook.ie/eli/2014/act/38/section/151/enacted/en/html';
const SI68 = 'https://www.irishstatutebook.ie/eli/2003/si/68/made/en/print';
const DIR = 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0031';
const DPC = 'https://www.dataprotection.ie/en/dpc-guidance/cookies';

const css = `
.sp{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);border-top:1px solid var(--rule)}
.say{padding:clamp(40px,7vh,80px) clamp(20px,4vw,64px) clamp(40px,7vh,80px) var(--g)}
.say p{font:600 clamp(23px,2.35vw,36px)/1.62 var(--d);letter-spacing:-.02em;margin:0 0 .9em;max-width:22em}
.say input,.say select{font:inherit;letter-spacing:inherit;color:var(--ink);background:var(--pink);border:0;border-bottom:3px solid var(--ink);border-radius:0;padding:0 .18em;margin:0;height:1.34em;max-width:100%;vertical-align:baseline;field-sizing:content;min-width:2.5em}
.say input::placeholder{color:#6A4354;opacity:1}
.say input:not(:placeholder-shown){background:#fff}
.say select{appearance:none;-webkit-appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231A2238' stroke-width='2'/%3E%3C/svg%3E") no-repeat right .22em center/.42em;padding-right:.95em;cursor:pointer;field-sizing:content}
.say :is(input,select):focus-visible,.out button:focus-visible{outline:3px solid #2B4BD8;outline-offset:3px}
.say .tip{font:400 16px/1.45 var(--b);letter-spacing:0;color:#8A2346;margin:-.9em 0 1.6em}
.out{background:var(--night);color:#E9ECF3;padding:clamp(40px,7vh,80px) clamp(20px,4vw,56px)}
.out .in{position:sticky;top:32px}
.out h2{font-size:17px;font-weight:600;letter-spacing:0;color:var(--pink);margin-bottom:26px}
.out ol{list-style:none;margin:0;padding:0}
.out li{display:grid;grid-template-columns:3px minmax(0,1fr);gap:0 18px;padding:0 0 22px}
.out li::before{content:"";grid-row:1/3;background:#3B4767}
.out li.gap::before{background:var(--pink)}
.out li span{font-size:18px;line-height:1.5;overflow-wrap:anywhere}
.out li a{font-size:14px;color:#AEB7CC}
.out i{font-style:normal;color:var(--night);background:var(--pink);padding:0 .3em}
.out .act{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}
.out button{font:500 17px var(--b);border:0;background:var(--pink);color:var(--night);padding:15px 24px;cursor:pointer}
.out button+button{background:none;color:#E9ECF3;box-shadow:inset 0 0 0 1px #5B6785}
.out .st{min-height:1.5em;margin:16px 0 0;font-size:16px;color:#C6CDDD}
@media(max-width:900px){.sp{grid-template-columns:minmax(0,1fr)}.say{padding-right:var(--g)}.out{padding:48px var(--g)}.out .in{position:static}}
`.trim();

const inp = (id, label, ph, extra = '') => `<input id="${id}" aria-label="${label}" placeholder="${ph}" size="${ph.length}" autocomplete="off"${extra}>`;
const sel = (id, label, opts) => `<select id="${id}" aria-label="${label}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;

const js = `
(function(){
var $=function(i){return document.getElementById(i)},ids=['kind','name','trade','owner','cro','bn','addr','mail','tel','vatq','vat','regq','reg'];
var S151=${JSON.stringify(S151)},SI=${JSON.stringify(SI68)};
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var now=[];
function v(i){return $(i).value.trim().replace(/\\s+/g,' ')}
function fit(e){if(!CSS.supports('field-sizing','content')&&e.tagName==='INPUT')e.size=Math.max(4,Math.min(34,(e.value||e.placeholder).length+1))}
function show(c,on){document.querySelectorAll('.'+c).forEach(function(e){e.hidden=!on})}
function lines(){
  var k=v('kind'),co=k==='company',bn=k==='trade',p=k==='partners',L=[];
  var g=function(i,t){return{v:v(i),t:t}};
  if(co){
    L.push([[g('name','company name'),'. Registered in Ireland, number ',g('cro','company number'),'.'],'Companies Act 2014, section 151',S151]);
    L.push([['Registered office: ',g('addr','registered office'),'.'],'Companies Act 2014, section 151',S151]);
    if(v('trade'))L.push([[g('trade',''),' is a trading name of ',g('name','company name'),'.'],'S.I. 68 of 2003, regulation 7(1)(a)',SI]);
  }else{
    if(bn||p)L.push([[g('trade','business name'),' is the business name of ',g('owner',p?'the partners':'your own name'),'. Registered business name, number ',g('bn','business name number'),'.'],'S.I. 68 of 2003, regulation 7(1)(a) and (e)',SI]);
    else L.push([[g('owner','your own name'),'.'],'S.I. 68 of 2003, regulation 7(1)(a)',SI]);
    L.push([['Address: ',g('addr','business address'),'.'],'S.I. 68 of 2003, regulation 7(1)(b)',SI]);
  }
  var c=[g('mail','email address')];if(v('tel'))c.push(' · ',g('tel',''));
  L.push([c,'S.I. 68 of 2003, regulation 7(1)(c)',SI]);
  if(v('vatq')==='y')L.push([['VAT number ',g('vat','VAT number'),'.'],'S.I. 68 of 2003, regulation 7(1)(h)',SI]);
  if(v('regq')==='y')L.push([['Authorised or regulated by ',g('reg','name of the body'),'.'],'S.I. 68 of 2003, regulation 7(1)(f) and (g)',SI]);
  L.forEach(function(l){l[0].forEach(function(x,i){if(typeof x==='string'&&x[0]==='.'&&i&&/\\.$/.test(l[0][i-1].v||''))l[0][i]=x.slice(1)})});
  return L;
}
function tip(id,t){var e=$('t-'+id);e.textContent=t;e.hidden=!t}
function draw(){
  var k=v('kind');
  show('co',k==='company');show('notco',k!=='company');show('bnq',k==='trade'||k==='partners');show('trq',k!=='sole');
  show('vaty',v('vatq')==='y');show('regy',v('regq')==='y');
  $('owner').placeholder=k==='partners'?'all partners\\u2019 names':'your own name';
  $('trade').placeholder=k==='company'?'another name, if any':'business name';
  ids.forEach(function(i){fit($(i))});
  now=lines();var miss=0;
  $('plate').innerHTML=now.map(function(l){var gap=false;
    var t=l[0].map(function(x){if(typeof x==='string')return esc(x);if(x.v)return esc(x.v);gap=true;miss++;return'<i>'+esc(x.t)+'</i>'}).join('');
    return'<li'+(gap?' class="gap"':'')+'><span>'+t+'</span><a href="'+l[2]+'" target="_blank" rel="noopener">'+l[1]+'</a></li>'}).join('');
  tip('name',k==='company'&&v('name')&&!/(\\b(limited|ltd|dac|clg|plc|uc|ulc|teoranta|teo|cga|cpt|cti|cn)\\b\\.?|designated activity company|company limited by guarantee|unlimited company)/i.test(v('name'))?'The law asks for the legal form too, such as Limited, DAC, CLG, PLC or UC. Add it to the name.':'');
  tip('vat',v('vatq')==='y'&&v('vat')&&!/^IE\\s?(\\d{7}[A-W][A-I]?|\\d[A-Z+*]\\d{5}[A-W])$/i.test(v('vat'))?'An Irish VAT number normally looks like IE1234567A or IE1234567AB. Check yours.':'');
  return miss;
}
function text(h){return now.map(function(l){var t=l[0].map(function(x){return typeof x==='string'?x:(x.v||'['+x.t+']')}).join('');
  if(!h)return t;t=esc(t);var m=v('mail');if(m&&t.indexOf(esc(m))===0)t='<a href="mailto:'+esc(m)+'">'+esc(m)+'</a>'+t.slice(esc(m).length);return'  <p>'+t+'</p>'}).join('\\n')}
function copy(h){var m=draw(),t=h?'<div class="company-details">\\n'+text(1)+'\\n</div>':text(0);
  var done=function(){$('st').textContent='Copied.'+(m?' '+m+(m===1?' blank is':' blanks are')+' still marked in square brackets.':'')};
  var old=function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();var ok=document.execCommand('copy');a.remove();if(ok)done();else $('st').textContent='Your browser blocked copying. Select the text and copy it by hand.'};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,old);else old();}
document.querySelector('.say').addEventListener('input',function(){draw();$('st').textContent=''});
$('ct').onclick=function(){copy(0)};$('ch').onclick=function(){copy(1)};
draw();
})();`.trim();

export const footerToolMain = (head, rows) => `<style>${css}</style>
${head(`<a href="/">Home</a> / ${FOOTER_TOOL.crumb}`, FOOTER_TOOL.h1, FOOTER_TOOL.lead)}
<section class="sp" aria-label="Footer generator">
<form class="say" onsubmit="return false" autocomplete="off">
<p>The business is ${sel('kind', 'Kind of business', [['company', 'a company'], ['sole', 'a sole trader, own name'], ['trade', 'a sole trader, business name'], ['partners', 'a partnership']])}<span class="co"> called ${inp('name', 'Company name with its legal form', 'company name')} and its company number is ${inp('cro', 'Company registration number', 'number', ' inputmode="numeric"')}</span><span class="notco" hidden>, run by ${inp('owner', 'Your own name, or the names of all partners', 'your own name')}</span>.</p>
<p class="tip" id="t-name" role="status" hidden></p>
<p class="trq"><span class="co">It also trades as</span><span class="bnq" hidden>The business name is</span> ${inp('trade', 'Trading name or business name', 'another name, if any')}<span class="bnq" hidden>, registered under number ${inp('bn', 'Business name registration number', 'number', ' inputmode="numeric"')}</span>.</p>
<p><span class="co">The registered office is</span><span class="notco" hidden>The business address is</span> ${inp('addr', 'Registered office or business address', 'full address with Eircode')}.</p>
<p>Customers can write to ${inp('mail', 'Email address', 'email address', ' type="email" inputmode="email"')} or ring ${inp('tel', 'Phone number, optional', 'phone, if you like', ' type="tel"')}.</p>
<p>The business ${sel('vatq', 'VAT registration', [['n', 'is not'], ['y', 'is']])} registered for VAT<span class="vaty" hidden>, number ${inp('vat', 'VAT number', 'IE0000000A')}</span>.</p>
<p class="tip" id="t-vat" role="status" hidden></p>
<p>The work ${sel('regq', 'Licence or professional body', [['n', 'needs no'], ['y', 'needs a']])} licence or professional body<span class="regy" hidden>: ${inp('reg', 'Name of the authority or professional body', 'name of the body')}</span>.</p>
</form>
<div class="out"><div class="in"><h2>Your footer</h2><ol id="plate"></ol><div class="act"><button type="button" id="ct">Copy text</button><button type="button" id="ch">Copy HTML</button></div><p class="st" id="st" role="status"></p></div></div>
</section>
${rows([
  ['Where to put it', '<p>At the bottom of every page, as real text and not inside an image. For a company the law says a prominent and easily accessible place.</p>'],
  ['Who has to', `<p>Every company with a website: <a href="${S151}" target="_blank" rel="noopener">section 151 of the Companies Act 2014</a>.</p><p>Anyone who provides a service online: <a href="${SI68}" target="_blank" rel="noopener">regulation 7 of S.I. 68 of 2003</a>. The EU directive behind it counts <a href="${DIR}" target="_blank" rel="noopener">online information and commercial communications</a> as well as online selling (recital 18), so a sole trader’s website can fall under it too.</p>`],
  ['What the footer does not cover', `<ul><li>Prices must be clear and say whether tax and delivery are included (regulation 7(1)(i)).</li><li>Share capital, if the site mentions it, must be the issued, paid-up figure (section 151).</li><li>A privacy notice, and consent for cookies that are not strictly necessary: <a href="${DPC}" target="_blank" rel="noopener">Data Protection Commission</a>.</li><li>Extra rules for your trade, such as health, finance or property. Ask the body that licenses you.</li></ul>`],
  ['Use it', '<p>Free for anyone, including other web designers. Link to this page if it helps your clients.</p>'],
  ['Next', '<p><a href="/articles/company-website-legal-details.html">What must a company show on its website in Ireland?</a></p><p><a href="/articles/small-business-website-checklist.html">The checklist before a website goes live</a></p><p><a href="/websites.html">How I build websites</a></p>'],
])}
<p class="note">Written with AI assistance and checked against the sources linked on 1 January 2027. General information, not legal advice; confirm with the official body before you act. ufuk.ie is independent of every organisation named.</p>
<script>
${js}
</script>`;

export const footerToolLd = (SITE, crumbs) => ({ '@context': 'https://schema.org', '@graph': [
  crumbs([['Home', '/'], [FOOTER_TOOL.crumb, '/' + FOOTER_TOOL.file]]),
  { '@type': 'WebApplication', name: 'Website footer generator for Irish businesses', url: `${SITE}/${FOOTER_TOOL.file}`, description: FOOTER_TOOL.desc, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: 'en-IE', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, datePublished: FOOTER_TOOL.published, publisher: { '@id': `${SITE}/#business` } },
] });
