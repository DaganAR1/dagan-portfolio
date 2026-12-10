// Generates the city landing pages (web-design-<city>-tx.html) at the repo root.
// Edit the copy in CITIES below, then run:  npm run cities
// The generated .html files are committed, like every other page on the site.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://daganwebservices.com';
const BUSINESS_ID = `${SITE}/#business`;

export const CITIES = [
  {
    slug: 'denton',
    name: 'Denton',
    county: 'Denton County',
    wiki: 'https://en.wikipedia.org/wiki/Denton,_Texas',
    title: 'Denton Web Designer for Small Businesses | Dagan Web Services',
    description: 'Web designer based in Denton, TX. Custom, hand-coded websites for Denton small businesses from $500, with the price agreed before work starts. Free quote within 24 hours.',
    h1: ['Denton web design,', 'by <span class="mark">a local.</span>'],
    lead: 'I\'m Dagan. I study at UNT and build websites for Denton businesses, coded by hand, with the price agreed before I start.',
    tocNote: 'Based here',
    intro: [
      'Denton is where I live and work. If you run a shop off the Square, a service business that covers Denton County, or a restaurant near campus, your customers are people I stand in line with.',
      'That matters for a website more than it sounds. I know that half the town turns over every August when UNT and TWU students arrive, and that those students find a barber, a mechanic and a taco place by searching on their phone in the first two weeks. A Denton site has to be easy to find and quick to load on a phone for that reason alone.',
    ],
    sections: [
      {
        h: 'What a Denton business needs from its website',
        p: [
          'Most Denton searches include the word "Denton" or "near me," and Google answers them with a map and three businesses. Your Google Business Profile gets you onto that map. Your website is what people open next to decide whether to call.',
          'So the site has a short list of jobs. It should say what you do and that you do it in Denton in the first screen. It should load in a couple of seconds on a phone with a weak signal. And the way to reach you, whether that is a call button, a booking form or directions, should be visible without scrolling.',
          'I build every site with those three things settled first. The design comes after.',
        ],
      },
      {
        h: 'Meeting in person',
        p: [
          'The first conversation takes about 30 minutes. In Denton I can do that over coffee, at your shop, or on Zoom if that is easier. You talk to me the whole way through, because I am the one who designs the site and writes the code.',
        ],
      },
    ],
    faq: [
      ['How much does a website cost for a Denton small business?', 'My builds start at $500 for a single-page site, $1,500 for a site of up to five pages and $3,000 for an online store or booking system. Each has a monthly fee of $50 or $100 that covers hosting, updates and support. You get the exact price in writing before I start.'],
      ['Are you actually located in Denton?', 'Yes. I live in Denton and study Computer Engineering at UNT. I can meet you in person anywhere in town.'],
      ['Can you help my business show up on Google in Denton?', 'Every site I build includes the on-page basics: a title and heading that name your service and Denton, fast load times, and the structured data Google reads to understand a local business. I also walk you through claiming and filling out your Google Business Profile, which is what puts you on the map results.'],
      ['How long will it take?', 'A single landing page takes 5 to 10 days. A full business site takes 2 to 4 weeks. The main variable is how quickly you can look at designs and send me your photos and text.'],
    ],
  },
  {
    slug: 'corinth',
    name: 'Corinth',
    county: 'Denton County',
    wiki: 'https://en.wikipedia.org/wiki/Corinth,_Texas',
    title: 'Web Design in Corinth, TX | Dagan Web Services',
    description: 'Custom websites for Corinth, TX and Lake Cities businesses, built by a web designer ten minutes up I-35E in Denton. From $500, price agreed up front.',
    h1: ['Web design for', 'Corinth <span class="mark">businesses.</span>'],
    lead: 'I\'m Dagan, a web designer in Denton, a short drive up I-35E from Corinth. I build custom websites for local businesses, with the price agreed before I start.',
    tocNote: 'About 10 min away',
    intro: [
      'Corinth sits on I-35E between Denton and Lewisville, and that shapes how a Corinth business gets found. When someone in Corinth searches for a plumber or a dentist, Google often fills the results with bigger businesses from the cities on either side.',
      'A website that clearly says "Corinth" and names the Lake Cities you serve is one of the few things that tips those results back toward you.',
    ],
    sections: [
      {
        h: 'Getting found from Corinth and the Lake Cities',
        p: [
          'Many Corinth businesses serve Lake Dallas, Hickory Creek and Shady Shores as well, and a lot of them work out of a home office or a truck. Google handles that fine, as long as your site and your Google Business Profile agree on where you work.',
          'I set the site up so each town you cover is named in plain text on the page, in the page title where it fits, and in the structured data Google reads. That is what lets you show up for "lawn care Corinth TX" and for the same search in Lake Dallas.',
          'If you have no storefront, I build the site around a phone number and a short quote form, since that is how most service customers want to reach you.',
        ],
      },
      {
        h: 'Working together',
        p: [
          'I am about ten minutes away in Denton. The first conversation takes 30 minutes, in person or on Zoom, and after that you see the design and a private test link before anything goes live.',
        ],
      },
    ],
    faq: [
      ['Do you work with businesses in Corinth?', 'Yes. I am based in Denton, about ten minutes north on I-35E, and I take on projects across the Lake Cities: Corinth, Lake Dallas, Hickory Creek and Shady Shores.'],
      ['My business has no storefront. Can I still rank in Corinth?', 'Yes. Google lets a service business list the areas it covers without showing a street address. Your website backs that up by naming the same towns. I set up both sides so they match.'],
      ['What does a website cost?', 'A single-page site starts at $500, a site of up to five pages at $1,500, and an online store or booking system at $3,000. The monthly fee of $50 or $100 covers hosting, updates and support.'],
      ['I already have a website. Can you fix it instead of starting over?', 'Usually the answer is a rebuild, because most slow sites are slow due to the page builder underneath them. I look at your current site first and tell you which it is before quoting anything.'],
    ],
  },
  {
    slug: 'lewisville',
    name: 'Lewisville',
    county: 'Denton County',
    wiki: 'https://en.wikipedia.org/wiki/Lewisville,_Texas',
    title: 'Web Design in Lewisville, TX | Dagan Web Services',
    description: 'Custom, hand-coded websites for Lewisville, TX small businesses. Fast on phones, set up for local Google searches, from $500 with the price agreed up front.',
    h1: ['Web design for', 'Lewisville <span class="mark">businesses.</span>'],
    lead: 'I\'m Dagan, a web designer about 20 minutes up I-35E in Denton. I build custom websites for Lewisville businesses, with the price agreed before I start.',
    tocNote: 'About 20 min away',
    intro: [
      'Lewisville is a big market with a lot of businesses chasing the same searches. There are restaurants and shops in Old Town, auto and trade businesses along I-35E, and offices out toward the 121 corridor. Whatever you do, several competitors nearby do it too.',
      'In a market like that, the business with the faster and clearer website tends to get the call, because people compare two or three options on their phone before picking one.',
    ],
    sections: [
      {
        h: 'Standing out in a crowded Lewisville search',
        p: [
          'Open your site on your phone next to a competitor\'s. If theirs loads first and shows a phone number before yours does, that is where your customers are going. A template site carries code for features you never use, and on a phone that shows up as load time. I hand-code each site so the page only loads what it needs.',
          'Lewisville also covers a lot of ground, from Old Town to Castle Hills. If part of your business comes from one end of town, the site should say so. A page that mentions the neighborhoods and nearby cities you serve gives Google more to match against than "serving DFW."',
          'For restaurants and shops, I put hours, the menu or product list, and directions where a person standing in a parking lot can find them in one tap.',
        ],
      },
      {
        h: 'Working together',
        p: [
          'I am in Denton, roughly 20 minutes north. We can do the first 30-minute conversation in person or on Zoom. You deal with me directly from the first call to launch.',
        ],
      },
    ],
    faq: [
      ['Do you build websites for Lewisville businesses?', 'Yes. I am based in Denton and work with businesses across Denton County, including Lewisville, Castle Hills and Highland Village.'],
      ['How is a custom site different from the Wix site I have now?', 'A custom site has only the code your pages need, so it loads faster, and I control every tag Google reads. A template carries code for features you never use. The difference shows most on phones, which is where local searches happen.'],
      ['What does it cost?', 'From $500 for a single page, $1,500 for up to five pages and $3,000 for an online store or booking system, plus $50 or $100 a month for hosting, updates and support. You get a fixed price before I start.'],
      ['Can you add online ordering or booking?', 'Yes. Booking is part of the $1,500 plan, and a full online store or ordering system is part of the $3,000 plan.'],
    ],
  },
  {
    slug: 'flower-mound',
    name: 'Flower Mound',
    county: 'Denton County',
    wiki: 'https://en.wikipedia.org/wiki/Flower_Mound,_Texas',
    title: 'Web Design in Flower Mound, TX | Dagan Web Services',
    description: 'Custom websites for Flower Mound, TX home-service companies, practices and local shops. Hand-coded, fast on phones, from $500 with the price agreed up front.',
    h1: ['Web design for', 'Flower Mound <span class="mark">businesses.</span>'],
    lead: 'I\'m Dagan, a web designer in Denton, about 25 minutes from Flower Mound. I build custom websites for local businesses, with the price agreed before I start.',
    tocNote: 'About 25 min away',
    intro: [
      'Flower Mound is mostly homes, which means most of its businesses serve homeowners: landscapers, pool companies, remodelers, dentists, tutors, vets. Those customers look carefully before they let someone into their house or pick a practice for their family.',
      'They read reviews, look at photos of past work and check whether the business looks established. Your website is where they do that.',
    ],
    sections: [
      {
        h: 'What Flower Mound customers look for',
        p: [
          'For a home-service business, the site needs real photos of finished jobs, reviews with names on them, and a plain statement of which areas you cover. If you work in Flower Mound, Highland Village, Bartonville and Argyle, list them. People search for their own town, and they want to see it on your page.',
          'For a practice or studio, the questions are different: who will I see, what does a first visit involve, and can I book online. I build those answers into the first screen or two so nobody has to dig for them.',
          'One of my client sites, Oakspire Lawnscape, is a good example of the home-service version. It is a single page built around one button for a free estimate, with reviews and a photo gallery underneath.',
        ],
      },
      {
        h: 'Working together',
        p: [
          'I am in Denton, about 25 minutes away. The first conversation is 30 minutes, in person or on Zoom. You see the design before I build it and a private test link before it goes live.',
        ],
      },
    ],
    faq: [
      ['Do you work with Flower Mound businesses?', 'Yes. I am based in Denton and take on projects in Flower Mound and the towns around it, including Highland Village, Bartonville, Double Oak and Argyle.'],
      ['Can you show my reviews and project photos on the site?', 'Yes. I can pull in your Google reviews and build a photo gallery of your work. On the $1,500 plan, Google Maps and reviews are included.'],
      ['What does a website cost?', 'A single-page site starts at $500, a site of up to five pages at $1,500 and an online store or booking system at $3,000. Hosting, updates and support are $50 or $100 a month.'],
      ['How long does it take?', 'About 5 to 10 days for a single page and 2 to 4 weeks for a full site, depending on how quickly you can review designs and send photos.'],
    ],
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    county: 'Collin and Denton counties',
    wiki: 'https://en.wikipedia.org/wiki/Frisco,_Texas',
    title: 'Web Design in Frisco, TX for Small Businesses | Dagan Web Services',
    description: 'Custom websites for Frisco, TX small businesses at a fraction of agency pricing. Hand-coded, fast on phones, from $500 with the price agreed up front.',
    h1: ['Web design for Frisco', 'businesses, without <span class="mark">agency pricing.</span>'],
    lead: 'I\'m Dagan, a web designer based in Denton. I build custom websites for small businesses in Frisco, with the price agreed before I start.',
    tocNote: 'Across US 380',
    intro: [
      'Frisco has grown faster than almost anywhere in Texas, and new businesses open there every month. It also has plenty of web agencies, most of which quote $5,000 or more for a small-business site.',
      'I am a one-person shop in Denton with lower overhead. A new Frisco business that needs a proper site, and can\'t spend agency money on it yet, is the kind of project I take.',
    ],
    sections: [
      {
        h: 'Competing in Frisco search results',
        p: [
          'Frisco searches are competitive. Established businesses there have years of reviews and older websites that Google already trusts. A new business will not outrank them everywhere in the first month.',
          'What a new business can do is be specific. "Pediatric dentist near Stonebriar" or "dog groomer in west Frisco" has far fewer competitors than "dentist Frisco." I build the site around the specific service and the part of town you serve, and widen it as your reviews build up.',
          'The site also has to look as polished as the competition, because Frisco customers are comparing you with businesses that paid a lot for theirs. Every site I build is designed from scratch for the business, so it does not look like a template.',
        ],
      },
      {
        h: 'Working together',
        p: [
          'Frisco is across US 380 from Denton. Most of the work with a Frisco business can happen on Zoom, and I can meet in person when it helps. The first call is 30 minutes, and you see the design and a private test link before anything goes live.',
        ],
      },
    ],
    faq: [
      ['Do you work with businesses in Frisco?', 'Yes. I am based in Denton and work across North Texas, including Frisco, Little Elm and Prosper. Most of the work happens over Zoom and email, and I can meet in person when that is useful.'],
      ['Why are your prices lower than Frisco agencies?', 'I am one person with no office and no account managers, and I am a Computer Engineering student at UNT who is early in my career. The three client sites on my portfolio page are the best way to judge whether the work holds up.'],
      ['What does a website cost?', 'From $500 for a single-page site, $1,500 for up to five pages and $3,000 for an online store or booking system. The monthly fee of $50 or $100 covers hosting, updates and support.'],
      ['Can a new business rank on Google in Frisco?', 'For broad searches it takes time, because older businesses have more reviews. For specific searches that name your service and your part of Frisco, a new site can show up much sooner. I build for those first.'],
    ],
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const fileFor = (c) => `web-design-${c.slug}-tx.html`;
const urlFor = (c) => `${SITE}/${fileFor(c)}`;
const ARROW = '<svg class="btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const SVC_ARROW = '<span class="svc-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
const MARK = '<svg class="brand-mark" viewBox="0 0 698 434" aria-hidden="true"><path d="M0 0h160l170 298-82 136zM270 0h158l136 238-80 136zM520 0h178l-88 154z"/></svg>';

// Shared footer row linking every city page. Also injected into the other pages by this script.
export const areasRow = () => `<nav class="foot-areas" aria-label="Service areas">
                <span>Web design in</span>
${CITIES.map((c) => `                <a href="/${fileFor(c)}">${c.name}</a>`).join('\n')}
            </nav>`;

function jsonLd(city) {
  const url = urlFor(city);
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: strip(city.title),
      description: city.description,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${url}#service` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `Web design in ${city.name}, TX`,
      serviceType: 'Web design and development',
      description: city.description,
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: {
        '@type': 'City',
        name: city.name,
        sameAs: city.wiki,
        containedInPlace: { '@type': 'State', name: 'Texas' },
      },
      offers: [
        { '@type': 'Offer', name: 'Starter: single-page website', price: '500', priceCurrency: 'USD', url: `${SITE}/#pricing` },
        { '@type': 'Offer', name: 'Growth: business website, up to 5 pages', price: '1500', priceCurrency: 'USD', url: `${SITE}/#pricing` },
        { '@type': 'Offer', name: 'The Works: online store or booking platform', price: '3000', priceCurrency: 'USD', url: `${SITE}/#pricing` },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: `Web design in ${city.name}, TX`, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: city.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function page(city) {
  const url = urlFor(city);
  const others = CITIES.filter((c) => c !== city);
  const plainTitle = strip(city.title);
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(plainTitle)}</title>
    <meta name="description" content="${esc(city.description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#F4F3EF" />
    <meta name="geo.region" content="US-TX" />
    <meta name="geo.placename" content="${city.name}" />

    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

    <!-- Open Graph -->
    <meta property="og:type"         content="website" />
    <meta property="og:site_name"    content="Dagan Web Services" />
    <meta property="og:url"          content="${url}" />
    <meta property="og:title"        content="${esc(plainTitle)}" />
    <meta property="og:description"  content="${esc(city.description)}" />
    <meta property="og:image"        content="${SITE}/og.jpg" />
    <meta property="og:image:width"  content="1200" />
    <meta property="og:image:height" content="630" />

    <!-- Twitter Card -->
    <meta name="twitter:card"        content="summary_large_image" />
    <meta name="twitter:title"       content="${esc(plainTitle)}" />
    <meta name="twitter:description" content="${esc(city.description)}" />
    <meta name="twitter:image"       content="${SITE}/og.jpg" />

    <!-- Generated by scripts/build-city-pages.mjs. Edit the copy there, not here. -->
    <script type="application/ld+json">${jsonLd(city)}</script>

    <link rel="preload" href="/src/fonts/bricolage-display.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/src/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/src/site.css" />
    <script>document.documentElement.classList.add('js');setTimeout(function(){if(!window.__site)document.documentElement.classList.remove('js')},3500);</script>
    <script type="module" src="/src/site.js"></script>
</head>
<body class="inner city">
    <a class="skip" href="#main">Skip to content</a>

    <!-- ===== NAV ===== -->
    <header class="nav" id="nav">
        <div class="wrap nav-in">
            <a class="brand" href="/" aria-label="Dagan Web Services, home">
                ${MARK}
                <span class="brand-name">Dagan <span>Web Services</span></span>
            </a>
            <nav class="nav-links" aria-label="Primary">
                <a href="/work.html">Work</a>
                <a href="/#services">Services</a>
                <a href="/#pricing">Pricing</a>
                <a href="/#process">Process</a>
                <a href="/#about">About</a>
                <a href="/blog.html">Blog</a>
            </nav>
            <a class="btn btn-ink btn-s nav-cta" href="/#contact">Get a free quote</a>
            <button class="burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
        </div>
    </header>

    <div class="menu" id="menu" aria-hidden="true">
        <nav class="menu-links" aria-label="Mobile">
            <a href="/work.html" style="--i:0"><small>01</small>Work</a>
            <a href="/#services" style="--i:1"><small>02</small>Services</a>
            <a href="/#pricing" style="--i:2"><small>03</small>Pricing</a>
            <a href="/#process" style="--i:3"><small>04</small>Process</a>
            <a href="/#about" style="--i:4"><small>05</small>About</a>
            <a href="/blog.html" style="--i:5"><small>06</small>Blog</a>
        </nav>
        <div class="menu-foot">
            <a class="btn btn-marker btn-block" href="/#contact">Get a free quote</a>
            <p>Denton, TX. I reply within 24 hours.</p>
        </div>
    </div>

    <main id="main">
        <section class="page-head">
            <div class="wrap split">
                <div class="page-head-main">
                    <h1 class="h-xl page-h">
                        <span class="ln" style="--li:0"><span>${city.h1[0]}</span></span>
                        <span class="ln" style="--li:1"><span>${city.h1[1]}</span></span>
                    </h1>
                    <p class="lead" data-in style="--i:1">${city.lead}</p>
                    <div class="cta-row" data-in style="--i:2">
                        <a class="btn btn-marker" href="/#contact">Get a free quote ${ARROW}</a>
                        <a class="btn btn-line" href="/work.html">See client sites</a>
                    </div>
                </div>
                <dl class="about-facts city-facts" data-in style="--i:3">
                    <div><dt>Starting price</dt><dd>$500</dd></div>
                    <div><dt>Typical build</dt><dd>1 to 4 weeks</dd></div>
                    <div><dt>Based in</dt><dd>Denton, TX</dd></div>
                    <div><dt>${city.slug === 'denton' ? 'Meetings' : 'From ' + city.name}</dt><dd>${city.slug === 'denton' ? 'Coffee or Zoom' : city.tocNote}</dd></div>
                </dl>
            </div>
        </section>

        <div class="wrap article-wrap">
            <article class="prose">
${city.intro.map((p) => `                <p>${p}</p>`).join('\n')}
${city.sections.map((s) => `                <h2>${s.h}</h2>\n${s.p.map((p) => `                <p>${p}</p>`).join('\n')}`).join('\n')}
            </article>

            <aside class="aside" aria-label="More">
                <div class="aside-card">
                    <h2>Get a free quote</h2>
                    <p>Tell me about your ${city.name} business and I'll send a scope and a price within 24 hours.</p>
                    <a class="btn btn-marker btn-block" href="/#contact">Get a free quote ${ARROW}</a>
                </div>
                <div class="aside-related">
                    <p class="kicker">Nearby areas</p>
                    <div class="aside-list">
${others.map((c) => `                        <a href="/${fileFor(c)}">Web design in ${c.name}, TX</a>`).join('\n')}
                    </div>
                </div>
            </aside>
        </div>

        <!-- ===== SERVICES ===== -->
        <section class="sec pricing" id="services">
            <div class="wrap">
                <header class="sec-head split">
                    <h2 class="h-l" data-r="lines">
                        <span class="ln" style="--li:0"><span>What I build for</span></span>
                        <span class="ln" style="--li:1"><span>${city.name} businesses.</span></span>
                    </h2>
                    <p class="lead" data-r style="--d:.12s">Every site starts from a blank file. There is no page builder underneath, which is why they load fast and Google reads them easily.</p>
                </header>
                <div class="svc-list">
                    <a class="svc" href="/#pricing" data-r>
                        <span class="svc-n">01</span>
                        <h3 class="svc-name">Landing pages</h3>
                        <p class="svc-desc">One page with one job: getting the person who clicked your ad or your Google result to call, book or buy.</p>
                        <span class="svc-from">from <b>$500</b></span>
                        ${SVC_ARROW}
                    </a>
                    <a class="svc" href="/#pricing" data-r style="--d:.06s">
                        <span class="svc-n">02</span>
                        <h3 class="svc-name">Business websites</h3>
                        <p class="svc-desc">A multi-page site with your services, your reviews and a way to reach you. Set up to show in ${city.name} Google searches.</p>
                        <span class="svc-from">from <b>$1,500</b></span>
                        ${SVC_ARROW}
                    </a>
                    <a class="svc" href="/#pricing" data-r style="--d:.12s">
                        <span class="svc-n">03</span>
                        <h3 class="svc-name">Online stores &amp; booking</h3>
                        <p class="svc-desc">Sell products, take reservations or run memberships through your own site.</p>
                        <span class="svc-from">from <b>$3,000</b></span>
                        ${SVC_ARROW}
                    </a>
                    <a class="svc" href="/#contact" data-r style="--d:.18s">
                        <span class="svc-n">04</span>
                        <h3 class="svc-name">Redesigns &amp; speed fixes</h3>
                        <p class="svc-desc">I rebuild an old or slow site so it works on a phone and Google can read it.</p>
                        <span class="svc-from">quoted <b>per site</b></span>
                        ${SVC_ARROW}
                    </a>
                </div>
            </div>
        </section>

        <!-- ===== WORK ===== -->
        <section class="sec" id="work">
            <div class="wrap">
                <header class="sec-head split">
                    <h2 class="h-l" data-r="lines">
                        <span class="ln" style="--li:0"><span>Three client sites,</span></span>
                        <span class="ln" style="--li:1"><span>live right now.</span></span>
                    </h2>
                    <p class="lead" data-r style="--d:.12s">All three are North Texas businesses. Open any of them and click around.</p>
                </header>
                <div class="posts">
                    <a class="post-row" href="/work.html#oakspire" data-r>
                        <span class="post-tag">Starter</span>
                        <h3 class="post-t">Oakspire Lawnscape<small>A single-page site for a lawn care company, built around one button for a free estimate.</small></h3>
                        <span class="post-meta">Lawn care</span>
                        ${SVC_ARROW}
                    </a>
                    <a class="post-row" href="/work.html#pawsome" data-r>
                        <span class="post-tag">Growth</span>
                        <h3 class="post-t">Pawsome Pomskies<small>A multi-page site for a Pomsky breeder, with available puppies and prices up front.</small></h3>
                        <span class="post-meta">Breeder</span>
                        ${SVC_ARROW}
                    </a>
                    <a class="post-row" href="/work.html#tx65" data-r>
                        <span class="post-tag">The Works</span>
                        <h3 class="post-t">TX65 Guns<small>A custom online store with a cart, customer accounts and an age-verification gate.</small></h3>
                        <span class="post-meta">Online store</span>
                        ${SVC_ARROW}
                    </a>
                </div>
            </div>
        </section>

        <!-- ===== FAQ ===== -->
        <section class="sec pricing" id="faq">
            <div class="wrap faq-grid">
                <div class="faq-side">
                    <h2 class="h-l" data-r="lines">
                        <span class="ln" style="--li:0"><span>Questions from</span></span>
                        <span class="ln" style="--li:1"><span>${city.name} owners.</span></span>
                    </h2>
                    <p class="lead" data-r style="--d:.12s">Don't see yours? Ask me. I answer every message myself.</p>
                    <a class="link link-in" href="/#contact" data-r style="--d:.18s;justify-self:start">Ask a question <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
                </div>
                <div class="faq-list" data-faq data-r style="--d:.1s">
${city.faq.map(([q, a], i) => `                    <div class="faq-item">
                        <h3><button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-${i + 1}" id="faq-q${i + 1}">${q}<span class="faq-ic" aria-hidden="true"></span></button></h3>
                        <div class="faq-a" id="faq-${i + 1}" role="region" aria-labelledby="faq-q${i + 1}"><div><p>${a}</p></div></div>
                    </div>`).join('\n')}
                </div>
            </div>
        </section>

        <!-- ===== CTA ===== -->
        <section class="cta-band on-night">
            <div class="wrap">
                <div class="cta-main">
                    <h2 class="h-xl" data-r="lines">
                        <span class="ln" style="--li:0"><span>Tell me what you need.</span></span>
                        <span class="ln" style="--li:1"><span>I'll send back a <span class="mark">price.</span></span></span>
                    </h2>
                    <p class="lead" data-r style="--d:.12s">I build custom websites for local businesses in ${city.name} and across North Texas. The quote is free, and I reply within 24 hours.</p>
                    <div class="cta-row" data-r style="--d:.2s">
                        <a class="btn btn-marker" href="/#contact">Get a free quote ${ARROW}</a>
                        <a class="btn btn-line-night" href="/#pricing">See pricing</a>
                    </div>
                </div>
                <dl class="cta-facts" data-r style="--d:.16s">
                    <div><dt>Starting price</dt><dd>$500</dd></div>
                    <div><dt>Typical build</dt><dd>1 to 4 weeks</dd></div>
                    <div><dt>Reply time</dt><dd>24 hours</dd></div>
                </dl>
            </div>
        </section>
    </main>

    <!-- ===== FOOTER ===== -->
    <footer class="foot">
        <div class="wrap">
            <div class="foot-top">
                <div class="foot-brand">
                    <a class="brand" href="/" aria-label="Dagan Web Services, home">
                        ${MARK}
                        <span class="brand-name">Dagan <span style="color:var(--on-night-2)">Web Services</span></span>
                    </a>
                    <p>Web design and development for local businesses. Based in Denton, TX and working across DFW.</p>
                </div>
                <div class="foot-col">
                    <h2>Services</h2>
                    <ul>
                        <li><a href="/#services">Landing pages</a></li>
                        <li><a href="/#services">Business websites</a></li>
                        <li><a href="/#services">Online stores</a></li>
                        <li><a href="/#services">Site redesigns</a></li>
                        <li><a href="/#pricing">Pricing</a></li>
                    </ul>
                </div>
                <div class="foot-col">
                    <h2>Explore</h2>
                    <ul>
                        <li><a href="/work.html">Portfolio</a></li>
                        <li><a href="/#process">My process</a></li>
                        <li><a href="/#about">About me</a></li>
                        <li><a href="/blog.html">Blog</a></li>
                        <li><a href="/#faq">FAQ</a></li>
                    </ul>
                </div>
                <div class="foot-col">
                    <h2>Contact</h2>
                    <ul>
                        <li><a href="mailto:daganwebservices@gmail.com">daganwebservices@gmail.com</a></li>
                        <li><a href="https://www.instagram.com/daganwebservices/" target="_blank" rel="noopener">Instagram</a></li>
                        <li><a href="https://www.facebook.com/profile.php?id=61589825487960" target="_blank" rel="noopener">Facebook</a></li>
                        <li><a href="https://github.com/DaganAR1" target="_blank" rel="noopener">GitHub</a></li>
                    </ul>
                </div>
            </div>
            ${areasRow()}
            <p class="foot-word" aria-hidden="true" data-chars>Dagan Web Services</p>
            <div class="foot-base">
                <span>© <span data-year>2026</span> Dagan Web Services · Denton, TX</span>
                <span>Built by hand with HTML, CSS &amp; JS. No templates. <b data-load-time></b></span>
            </div>
        </div>
    </footer>

    <a class="fab" id="fab" href="/#contact" aria-label="Get a free quote">Free quote <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
</body>
</html>
`;
}

for (const city of CITIES) {
  writeFileSync(resolve(ROOT, fileFor(city)), page(city));
  console.log('wrote', fileFor(city));
}

// Keep the "Web design in ..." footer row in sync on the hand-written pages.
const handWritten = ['index.html', 'work.html', 'blog.html', ...readdirSync(resolve(ROOT, 'blog')).filter((f) => f.endsWith('.html')).map((f) => `blog/${f}`)];
for (const file of handWritten) {
  const path = resolve(ROOT, file);
  let html = readFileSync(path, 'utf8');
  const existing = /<nav class="foot-areas"[\s\S]*?<\/nav>/;
  if (existing.test(html)) html = html.replace(existing, areasRow());
  else html = html.replace(/(\s*)<p class="foot-word"/, (m, ws) => `${ws}${areasRow()}${m}`);
  writeFileSync(path, html);
}

// Keep the sitemap in sync.
const sitemapPath = resolve(ROOT, 'public/sitemap.xml');
const today = new Date().toISOString().slice(0, 10);
let sitemap = readFileSync(sitemapPath, 'utf8');
for (const city of CITIES) {
  if (sitemap.includes(urlFor(city))) continue;
  sitemap = sitemap.replace('</urlset>', `  <url><loc>${urlFor(city)}</loc><lastmod>${today}</lastmod><priority>0.8</priority><changefreq>monthly</changefreq></url>\n</urlset>`);
}
writeFileSync(sitemapPath, sitemap);
