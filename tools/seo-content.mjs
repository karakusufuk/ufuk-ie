// Content of the search pages and articles. Built by seo.mjs (npm run seo). Facts checked on CHECKED.
export const CHECKED = '28 December 2026';
export const ISO = '2026-12-28';

export const pages = [
  { file: 'websites.html', crumb: 'Websites', title: 'Website design and development in Ireland · ufuk.ie',
    desc: 'One person designs your website, builds it and puts it live. Based in Celbridge, Co. Kildare, working with businesses across Ireland.',
    h1: 'A website has one job: to bring in work.',
    lead: 'I design and build websites for businesses in Ireland. One person does the research, the design and the code, so nothing gets lost in a handover. <strong>No template websites.</strong>',
    rows: [
      ['What I build', '<p>Business websites, ordering and booking flows, staff apps and the systems behind them. The <a href="/work.html">work page</a> shows them screen by screen.</p>'],
      ['How it goes', '<p>First the question your customer arrives with. Then the pages that answer it, designed screen by screen, then built and put live. You talk to the person doing the work at every step.</p>'],
      ['What it costs', '<p>There is no single price, because a five-page site and an ordering system are different jobs. Tell me what you need and you get a figure for that job. <a href="/articles/website-cost-ireland.html">What moves the price</a>.</p><p><small>Prices from €999.</small></p>'],
      ['See it by trade', '<p><a href="/fennel.html">A dental clinic</a> · <a href="/kenilworth.html">A vet</a> · <a href="/garvey.html">A law firm</a> · <a href="/brennock.html">A haulier</a> · <a href="/midland.html">A car dealer</a> · <a href="/monument.html">An estate agent</a> · <a href="/ashgrove.html">A country house hotel</a></p>'],
      ['Where', '<p><a href="/web-design-kildare.html">Kildare and Celbridge</a> · <a href="/web-design-dublin.html">Dublin</a> · <a href="/web-design-waterford.html">Waterford</a> · <a href="/web-design-drogheda.html">Drogheda</a> · <a href="/web-design-kilkenny.html">Kilkenny</a> · <a href="/web-design-sligo.html">Sligo</a> · <a href="/web-design-dundalk.html">Dundalk</a> · <a href="/web-design-athlone.html">Athlone</a> · <a href="/web-design-naas.html">Naas</a> · <a href="/web-design-wexford.html">Wexford</a> · <a href="/web-design-bray.html">Bray</a> · <a href="/web-design-navan.html">Navan</a>. The rest of Ireland and Europe by call and message, in English or Turkish.</p>'],
    ] },
  { file: 'web-design-kildare.html', crumb: 'Web design Kildare', title: 'Web designer in Celbridge, Co. Kildare · ufuk.ie',
    desc: 'Web design in Kildare from a designer and developer based in Celbridge. Websites for local trades, clinics, firms and growers.',
    h1: 'A web designer in Celbridge, Co. Kildare.',
    lead: 'Celbridge is my base. For a business in Celbridge, Maynooth, Leixlip, Naas or Newbridge, the person building the site is close by. <strong>No template websites.</strong>',
    rows: [
      ['For local firms', '<p>Most people find a local business on a phone, mid-task. They need what you do, where you are, when you are open and one button to reach you. That comes first on every page.</p>'],
      ['Beyond a brochure', '<p>If your day runs on phone calls and spreadsheets, the site can take orders, quotes or bookings. See <a href="/bawn.html">a grower that takes orders by delivery date</a> and <a href="/reilly.html">a machine dealer that starts from the part</a>.</p>'],
      ['Grants', '<p>Kildare businesses can ask their Local Enterprise Office about digital grants. A bespoke website is normally not covered. <a href="/articles/grow-digital-voucher-website.html">Read what is and is not</a>.</p>'],
      ['Next step', '<p>Send a message with your business name and what you want the site to do.</p><p><small>Prices from €999.</small></p>'],
    ] },
  { file: 'faq.html', crumb: 'Questions', title: 'Questions about getting a website built · ufuk.ie',
    desc: 'Who does the work, what you need to start, price, grants, legal basics and search: short answers before you ask for a website.',
    h1: 'Questions people ask before a website.',
    lead: 'Short answers. If yours is not here, send it.',
    rows: [
      ['Who does the work?', '<p>I do. One person designs, builds and puts the site live. AI tools help with speed; every decision is mine.</p>'],
      ['What do I need to start?', '<p>Your business name, what you sell, who buys it and what the site should make them do. Photos and text help, and we can sort out what is missing.</p>'],
      ['What will it cost?', '<p>It depends on the pages and on what the site has to do. You get a figure for your job. <a href="/articles/website-cost-ireland.html">What moves the price</a>.</p><p><small>Prices from €999.</small></p>'],
      ['Will I be first on Google?', '<p>Nobody can promise that. The site can be built so search engines read it properly, and then content and links from other sites do the slow part.</p>'],
      ['Do you work outside Kildare?', '<p>Yes, across Ireland and Europe, in English or Turkish.</p>'],
      ['Do I need a cookie banner?', '<p>Only for some cookies. <a href="/articles/cookie-banner-ireland.html">How to tell</a>.</p>'],
    ] },
];

const S = {
  s151: ['Companies Act 2014, section 151', 'https://www.irishstatutebook.ie/eli/2014/act/38/section/151/enacted/en/html'],
  dpc: ['Data Protection Commission: cookies guidance', 'https://www.dataprotection.ie/en/dpc-guidance/cookies'],
  ccpc: ['CCPC: European Accessibility Act and microenterprises', 'https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/'],
  leo: ['Local Enterprise Office: Grow Digital', 'https://www.localenterprise.ie/portal/growdigital/what-is-the-grow-digital-voucher-/grow-digital-grant.html'],
  ie: ['.IE registry: registration and naming policy', 'https://weare.ie/registration-and-naming-2023'],
  gbp: ['Google Business Profile guidelines', 'https://support.google.com/business/answer/3038177?hl=en'],
  sc: ['Google: Search Console', 'https://search.google.com/search-console/about'],
  speed: ['Google: PageSpeed Insights', 'https://pagespeed.web.dev/'],
};

export const articles = [
  { slug: 'small-business-website-checklist', q: 'What does a small business website need before it goes live?', desc: 'A plain checklist for an Irish small business website: what to say, what to test and what the law asks for.',
    a: 'It needs to say what you do, where, and how to reach you, work on a phone, and carry the details the law asks of your business.',
    body: [['The first screen', '<p>Say what you sell and where in words a customer would use. Put one clear action beside it: call, message, order or book.</p>'], ['Pages', '<ul><li>What you do, one page for each distinct service</li><li>Where and when</li><li>Who you are</li><li>How to contact you</li><li>A privacy notice</li></ul>'], ['Test', '<ul><li>Open every page on a phone</li><li>Send the contact form to yourself</li><li>Tap every phone number and link</li></ul>'], ['After launch', '<p>Add the site to Search Console and put its address everywhere your business is already listed.</p>']], src: ['sc'] },
  { slug: 'website-cost-ireland', q: 'What decides the cost of a website in Ireland?', desc: 'Why two website quotes can be far apart: pages, design, content, features and what happens after launch.',
    a: 'The number of different page designs, who writes the content, and what the site has to do beyond showing information.',
    body: [['Pages and designs', '<p>Twenty pages from one design are less work than six pages that each need their own.</p>'], ['Content', '<p>Writing and photography are real work. A quote that leaves them to you will look cheaper.</p>'], ['Features', '<p>Orders, bookings, payments, logins and links to other software each add design, build and testing.</p>'], ['After launch', '<p>Ask what hosting and the domain cost each year, who makes changes, and whether you own the site and the domain.</p>'], ['Compare like with like', '<p>Send the same short brief to each supplier and ask what is left out.</p>']], src: [] },
  { slug: 'grow-digital-voucher-website', q: 'Can a Grow Digital grant pay for a website?', desc: 'Grow Digital covers half of eligible costs from a Local Enterprise Office, but not a bespoke website. What that means for you.',
    a: 'Usually not a bespoke one. The Local Enterprise Office scheme does not support bespoke website development.',
    body: [['What it covers', '<p>The grant is 50% of eligible costs, from €500 up to €5,000, mainly for software that is new to the business.</p>'], ['Who can apply', '<p>Small businesses with 1 to 50 paid staff, trading at least six months, with tax clearance, after a qualifying digital assessment in the previous two years.</p>'], ['The order matters', '<p>Apply before you spend anything or start work.</p>'], ['Check first', '<p>Terms change. Ask your own Local Enterprise Office before you plan around the money.</p>']], src: ['leo'] },
  { slug: 'company-website-legal-details', q: 'What must a company show on its website in Ireland?', desc: 'Irish companies must show name, legal form, place of registration, company number and registered office on their website.',
    a: 'Its name and legal form, where it is registered, its registration number and the address of its registered office.',
    body: [['Where to put it', '<p>Section 151 asks for a prominent and easily accessible place. A footer line on every page or a clearly linked company page are common choices.</p>'], ['Share capital', '<p>If the site mentions share capital, it has to be the issued, paid-up figure.</p>'], ['Sole traders', '<p>This section is about companies. A sole trader selling online has other duties, so check what applies to you.</p>']], src: ['s151'] },
  { slug: 'cookie-banner-ireland', q: 'Do I need a cookie banner on my website?', desc: 'In Ireland, strictly necessary cookies need no consent; analytics and marketing cookies do. How to avoid the banner altogether.',
    a: 'Yes if you set cookies that are not strictly necessary, including analytics cookies. No if you set none.',
    body: [['Strictly necessary', '<p>A cookie needed to provide what the visitor asked for, such as keeping a basket, does not need consent.</p>'], ['Analytics', '<p>The Data Protection Commission says analytics cookies need consent.</p>'], ['The simple route', '<p>Count visits with a tool that sets no cookies, and load no advertising or social trackers. Then describe it in your privacy notice.</p>'], ['Check yours', '<p>Open the site in a private window and look in the browser’s storage panel before you click anything.</p>']], src: ['dpc'] },
  { slug: 'ie-domain-who-can-register', q: 'Who can register a .ie domain?', desc: 'A .ie domain needs a connection to Ireland, with evidence. What to prepare before you buy the name.',
    a: 'People and businesses with a connection to Ireland, who can show it with a document.',
    body: [['What to have ready', '<p>Registrars commonly accept a company or business name registration number, a VAT number, or for individuals a document showing identity and Irish connection. The exact list varies, so ask your registrar.</p>'], ['Own it yourself', '<p>Register the domain in your business’s name with your own email address, not your web designer’s.</p>'], ['Renewal', '<p>Check the yearly renewal price, not only the first-year offer.</p>']], src: ['ie'] },
  { slug: 'european-accessibility-act-small-business', q: 'Does the European Accessibility Act apply to my website?', desc: 'The Act applies from 28 June 2025. Microenterprises providing services are outside it. Who counts and what to do anyway.',
    a: 'If you are a microenterprise providing services, no. Larger businesses selling online to consumers should assume it may, and check.',
    body: [['Microenterprise', '<p>Fewer than 10 persons, and annual turnover or balance sheet total not over €2 million.</p>'], ['Products are different', '<p>Making, importing or distributing covered products carries its own duties.</p>'], ['Worth doing anyway', '<ul><li>Text with strong contrast</li><li>Every control usable with a keyboard</li><li>A label on every form field</li><li>A description on every meaningful image</li></ul>']], src: ['ccpc'] },
  { slug: 'website-or-facebook-page', q: 'Is a Facebook page enough, or do I need a website?', desc: 'A page is where people follow you; a website is where a search ends in an enquiry. When one is enough and when it is not.',
    a: 'A page can be enough to start. A website is needed once people search for what you do rather than for your name.',
    body: [['What a page does well', '<p>News, photos, messages and word of mouth, at no cost.</p>'], ['What it does badly', '<p>One clear page per service, your own layout, ordering or booking built your way, and staying yours if the platform changes.</p>'], ['Use both', '<p>Keep the page for news and point it to the site for the facts and the action.</p>']], src: [] },
  { slug: 'google-business-profile-service-business', q: 'Can a business without a shop have a Google Business Profile?', desc: 'Service-area businesses can have a profile if they meet customers in person. How to set it up without a false address.',
    a: 'Yes, if you meet your customers in person. You can set a service area instead of showing a shopfront.',
    body: [['One profile', '<p>A service-area business has one profile for its central location with the areas it serves.</p>'], ['No virtual offices', '<p>Do not list a virtual office unless it is staffed in business hours.</p>'], ['Online only', '<p>A business that never meets customers in person is not eligible.</p>'], ['Keep it true', '<p>Use the same name and phone number as on your website.</p>']], src: ['gbp'] },
  { slug: 'is-my-website-working', q: 'How do I know if my website is working?', desc: 'Four numbers to read each month: how often you appear in search, clicks, enquiries and speed. All free to check.',
    a: 'Count the enquiries it brings, then look at what people searched, which pages they saw and how fast those pages load.',
    body: [['Search', '<p>Search Console shows the searches you appeared for and the clicks you got.</p>'], ['Enquiries', '<p>Ask new customers how they found you and write it down.</p>'], ['Speed', '<p>Run your main pages through PageSpeed Insights on the mobile setting.</p>'], ['Change one thing', '<p>Pick the page people see and leave, improve it, and look again a month later.</p>']], src: ['sc', 'speed'] },
];
export const SOURCES = S;
