// SEO page copy, built from docs/seo-content-plan.md and the keyword bank.
// Business facts (prices, booking links, address) stay in src/data.mjs.
//
// Conventions
// - Titles ≤ 60 characters, descriptions ≤ 155 (the build warns otherwise).
// - `sections[].html` is trusted markup. Keep claims cosmetic and modest (PRODUCT.md).
// - FAQ answers are plain text; they also feed FAQPage JSON-LD.
// - Anything only Grace can confirm is written as [placeholder] and renders highlighted.
// - Never write "near me" in copy; Google handles that from location signals.

const wax = (slug) => `/services/waxing-services/${slug}/`;
const facial = (slug) => `/services/facial-treatments/${slug}/`;

// Comparison tables shared by sibling pages. `here` marks the current page's row
// (shown as plain text); every other row links to its page.
const table = (caption, head, rows, here) => `
  <div class="table-scroll">
  <table class="compare">
    <caption>${caption}</caption>
    <thead><tr>${head.map((h, i) => `<th scope="col">${i ? h : ''}</th>`).join('')}</tr></thead>
    <tbody>${rows
      .map(([key, href, name, ...cells]) => {
        const label = key === here ? `<strong>${name}</strong> (this page)` : href ? `<a href="${href}">${name}</a>` : name;
        return `<tr><th scope="row">${label}</th>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;
      })
      .join('')}</tbody>
  </table>
  </div>`;

const brighteningTable = (here) =>
  table('The three brightening facials compared', ['', 'Key ingredients', 'Best for', 'Time · price'], [
    ['c-peptide-facial', facial('c-peptide-facial'), 'C Peptide Facial', 'Several forms of vitamin C, peptides, vitamin A', 'Dull or sun-damaged skin that also wants to look firmer', '90 min · $175'],
    ['brightening-facial-with-led', facial('brightening-facial-with-led'), 'Brightening Facial with LED', 'Raspberry enzyme, Australian super-berries, LED red light', 'Tired skin that needs radiance and collagen support', '90 min · $180'],
    ['triple-berry-brightening', facial('triple-berry-brightening'), 'Triple Berry Brightening', 'Riberry, Muntries and Pepperberries', 'Dry, dehydrated, lackluster skin and uneven tone', '90 min · $155'],
  ], here);

const breakoutTable = (here) =>
  table('Which facial for breakouts?', ['', 'Best for', 'Time · price'], [
    ['acneic-skin-facial', facial('acneic-skin-facial'), 'Acneic Skin Facial', 'Normal to oily, congested skin that breaks out on the face', '90 min · $110'],
    ['oxygen-rx-facial', facial('oxygen-rx-facial'), 'Oxygen RX Facial', 'Red, inflamed breakouts, or acne alongside rosacea or sensitivity', '120 min · $155'],
    ['customized-back-facial', facial('customized-back-facial'), 'Customized Back Facial', 'Breakouts, congestion or pigmentation on the back', '90 min · $155'],
    ['custom-facial', facial('custom-facial'), 'Custom Facial', 'Occasional breakouts mixed with other concerns', '90 min · $150'],
  ], here);

const calmTable = (here) =>
  table('Facials for sensitive and red skin', ['', 'Best for', 'Products', 'Time · price'], [
    ['sensitive-skin-facial', facial('sensitive-skin-facial'), 'Sensitive Skin Facial', 'Reactive, itchy or easily irritated skin, and a weakened skin barrier', 'Hale &amp; Hush', '90 min · $115'],
    ['oxygen-rx-facial', facial('oxygen-rx-facial'), 'Oxygen RX Facial', 'Redness and rosacea, especially with breakouts', 'Oxygen RX', '120 min · $155'],
    ['custom-facial', facial('custom-facial'), 'Custom Facial', 'Mildly sensitive skin with other goals, such as hydration or glow', 'Chosen on the day', '90 min · $150'],
  ], here);

const glowTable = (here) =>
  table('Glow facials compared', ['', 'What it does', 'Best for', 'Time · price'], [
    ['hydrafacial', facial('hydrafacial'), 'Hydrofacial', 'Cleanses, exfoliates, extracts and hydrates in one pass', 'Congested, dull or dehydrated skin', '90 min · $150'],
    ['oxygen-rx-facial', facial('oxygen-rx-facial'), 'Oxygen RX Facial', 'Infuses oxygen to calm, clarify and brighten', 'Redness, rosacea and inflamed breakouts', '120 min · $155'],
    ['dermaplaning-facial', facial('dermaplaning-facial'), 'Dermaplaning Facial', 'Removes dead skin and peach fuzz with a sterile blade', 'Rough texture and smoother makeup before an event', '90 min · $130'],
  ], here);

const antiAgingTable = (here) =>
  table('Anti-aging facials compared', ['', 'How it works', 'Best for', 'Time · price'], [
    ['beyond-botox-facial', facial('beyond-botox-facial'), 'Beyond Botox Facial', 'Dermaplaning, a gel-based peel and a peptide firming mask', 'Fine lines plus rough texture: the most complete option', '120 min · $200'],
    ['firming-peptide-facial', facial('firming-peptide-facial'), 'Firming Peptide Facial', 'Peptides, lymphatic drainage massage and a firming mask', 'Loss of firmness along the jawline, cheeks and neck', '120 min · $165'],
    ['swich-treatment', facial('swich-treatment'), 'SWiCH Treatment', 'Supports the skin’s own renewal, as an alternative to a chemical peel', 'Long-term renewal, as a 3-part series', '90 min · $165'],
    ['c-peptide-facial', facial('c-peptide-facial'), 'C Peptide Facial', 'Vitamin C, peptides and vitamin A', 'Aging skin that is also dull or sun-damaged', '90 min · $175'],
  ], here);

const reikiTable = (here) =>
  table('In-person Reiki or Distance Reiki?', ['', 'Where', 'Length · price', 'Good for'], [
    ['reiki', '/services/reiki-services/reiki/', 'Reiki (in person)', 'In the studio, lying fully clothed on a treatment table', 'About an hour · $111', 'A full hour of rest away from home, and your first Reiki session'],
    ['distance-reiki', '/services/reiki-services/distance-reiki/', 'Distance Reiki', 'At home, anywhere you can lie down undisturbed', '30 minutes · $88', 'Busy schedules, limited mobility, or living outside the area'],
  ], here);

export default {
  // ── Home ───────────────────────────────────────────────────────────────
  home: {
    title: 'Beauty Salon in Rancho Cucamonga | Facials, Waxing, Reiki',
    description:
      'Private beauty studio in Rancho Cucamonga for custom facials, gentle waxing and Reiki. One esthetician every visit. Rated 5.0 on Google. Book online.',
    kicker: 'Facials, waxing &amp; Reiki in Rancho Cucamonga',
    spa: {
      h2: 'A quiet, one-on-one day-spa experience',
      html: `
        <p>Grace Zen House is a small beauty studio in Rancho Cucamonga for <a href="/services/facial-treatments/">facials</a>, <a href="/services/waxing-services/">waxing</a> and <a href="/services/reiki/">Reiki</a>. There’s no front desk, no waiting room full of strangers and no rotating staff: you see me, Grace, a licensed esthetician and certified Usui Reiki Master, at every visit.</p>
        <p>It isn’t a large day spa, and that’s the point. You get the calm of a spa day in a private treatment room, with professional Circadia and Hale &amp; Hush products and as much time as your treatment needs. Most facials run 90 minutes.</p>
        <p><strong>Good to know:</strong> I don’t offer hair services. If you’re looking for a cut or color, I’m not the salon for you. If you want your skin looked after, I’d love to meet you.</p>`,
    },
  },

  // ── Facials hub ────────────────────────────────────────────────────────
  facialsHub: {
    title: 'Facials in Rancho Cucamonga | 14 Treatments from $110',
    description:
      'Custom facials in Rancho Cucamonga, each tailored after a skin analysis: dermaplaning, microdermabrasion, peptide and LED facials from $110. Book online.',
    kicker: 'Facials in Rancho Cucamonga',
    lede:
      'Fourteen professional facials, from deep hydration to firming and anti-aging, each tailored after a skin analysis and using Circadia and Hale &amp; Hush products. Not sure which? <a href="/services/#guide">Match your skin concern</a>, or start with a Custom Facial.',
    sections: [
      {
        id: 'what-happens',
        h2: 'What happens during a facial',
        intro: 'Most facials take 90 minutes; Beyond Botox, Firming Peptide and Oxygen RX take 120.',
        html: `
          <ol class="steps">
            <li><span><strong>We talk first.</strong> What’s bothering your skin, what you use at home, anything you’re sensitive to.</span></li>
            <li><span><strong>Double cleanse and skin analysis.</strong> I look closely at your skin under good light, so the treatment matches what it needs that day.</span></li>
            <li><span><strong>The treatment itself.</strong> Exfoliation, enzymes, peptides, dermaplaning, microdermabrasion or LED, depending on the facial you chose.</span></li>
            <li><span><strong>Mask and massage.</strong> The part most clients drift off in.</span></li>
            <li><span><strong>Finishing products and SPF,</strong> plus simple advice for the next few days at home.</span></li>
          </ol>`,
      },
      {
        id: 'how-often',
        h2: 'How often should you get a facial?',
        html: `
          <p class="answer">About every four weeks. Skin renews its surface roughly once a month, so a monthly facial keeps pace with that cycle and lets each treatment build on the last.</p>
          <p>Some treatments work best as a short series: microdermabrasion is usually 4–6 sessions spaced 2–4 weeks apart, and the SWiCH treatment is a series of three. After that, monthly maintenance keeps results going.</p>`,
      },
      {
        id: 'men',
        h2: 'Facials for men',
        html: `
          <p>Men are very welcome, and many book a facial for the first time here. The <a href="${facial('custom-facial')}">Custom Facial</a> is the easiest place to start: I look at your skin and decide what it needs, whether that’s a deep clean for congestion, calming for razor irritation, or hydration.</p>
          <p><strong>Can you get a facial with a beard?</strong> Yes. Cleansing, masks and massage work around the beard, and the treatment focuses on the cheeks, forehead and nose, where congestion usually sits. Dermaplaning isn’t done on the beard area. The <a href="${facial('customized-back-facial')}">Customized Back Facial</a> is also popular for back breakouts.</p>`,
      },
      {
        id: 'why',
        h2: 'Why clients come back',
        html: `
          <ul>
            <li><strong>One practitioner.</strong> You see me at every visit, so I know your skin and what worked last time.</li>
            <li><strong>Professional product lines.</strong> Circadia for results-driven treatments, Hale &amp; Hush for sensitive and reactive skin.</li>
            <li><strong>Time to rest.</strong> A private room and unhurried treatments, 90 minutes or more.</li>
            <li><strong>5.0 on Google</strong> across 24 reviews.</li>
          </ul>`,
      },
    ],
    faq: [
      ['Which facial should I book first?', 'If you’re unsure, book the Custom Facial. I’ll analyze your skin on the day and tailor the treatment, and suggest what to try next time.'],
      ['How long does a facial take?', 'Most facials take 90 minutes. The Beyond Botox, Firming Peptide and Oxygen RX facials take 120 minutes.'],
      ['How much does a facial cost?', 'Facials range from $110 (Acneic Skin Facial) to $200 (Beyond Botox Facial). The Custom Facial is $150. Every price is on the menu above and on the pricing page.'],
      ['Do I need to do anything before my facial?', 'Avoid exfoliating products, acids and retinoids for about three days before dermaplaning or microdermabrasion. For other facials, just come as you are. Tell me about any allergies, medications or skin concerns when you book.'],
      ['Can I wear makeup after a facial?', 'It’s best to let your skin breathe for the rest of the day so it can absorb the finishing products. Wear SPF if you’re heading outside.'],
      ['Which facial is good for sensitive skin?', 'The Sensitive Skin Facial uses Hale & Hush products to calm redness, irritation and itchiness and support the skin barrier. The Custom Facial can also be adjusted for sensitive skin.'],
      ['Which facial helps with breakouts?', 'The Acneic Skin Facial is designed for normal to oily, congested skin and helps clear breakouts. For breakouts on the back, choose the Customized Back Facial.'],
    ],
  },

  // ── Waxing hub ─────────────────────────────────────────────────────────
  waxingHub: {
    title: 'Waxing in Rancho Cucamonga | Brows, Brazilian & Body',
    description:
      'Gentle waxing for all genders in Rancho Cucamonga, from brows ($20) and underarms to Brazilian ($60) and full body. See the full menu and book online.',
    kicker: 'Waxing in Rancho Cucamonga',
    lede:
      'Gentle, detailed waxing in a private studio, from a quick brow tidy to a full body wax. High-quality wax suited to sensitive areas, for all skin types and all genders.',
    sections: [
      {
        id: 'underarms',
        h2: 'Underarm waxing',
        html: `
          <p>Underarm waxing is $25. Because the hair is removed from the root, there’s no stubble shadow by the evening and no razor bumps, and most clients stay smooth for around three to four weeks. With regular waxing, regrowth often comes back softer and sparser.</p>
          <p>Skip deodorant on the day of your appointment if you can, and for a few hours afterwards. Add a calming Hydrojelly mask for $15.</p>`,
      },
      {
        id: 'men',
        h2: 'Waxing for men',
        html: `
          <p>Men are welcome for waxing. The most popular services are:</p>
          <ul>
            <li><strong>Back:</strong> back strip $15, half back $35, full back from $90</li>
            <li><strong>Chest</strong> from $90, and <strong>stomach</strong> from $30</li>
            <li><strong>Brows</strong> $20: a clean, natural shape with no obvious arch. See <a href="${wax('eyebrow-waxing')}">eyebrow waxing</a>.</li>
            <li><strong>Ears and nose</strong> $10 each</li>
          </ul>
          <p>Male Brazilian waxing isn’t offered at this time.</p>`,
      },
      {
        id: 'vs-shaving',
        h2: 'Waxing vs shaving',
        html: `
          <p class="answer">Waxing removes hair from the root, so you stay smooth for weeks instead of a day or two, without stubble or razor bumps.</p>
          ${table('Waxing and shaving compared', ['', 'Waxing', 'Shaving'], [
            ['-', '', 'How long it lasts', 'Usually three to six weeks', 'One to three days'],
            ['-', '', 'Regrowth', 'Often finer and sparser over time', 'Blunt stubble'],
            ['-', '', 'Skin', 'No razor bumps or nicks; a little pinkness for a few hours', 'Razor burn and bumps are common'],
            ['-', '', 'Time', 'One appointment every four to six weeks', 'Every day or two'],
          ])}
          <p>Most popular: <a href="${wax('brazilian-wax')}">Brazilian and bikini</a>, <a href="${wax('eyebrow-waxing')}">eyebrows</a> and <a href="${wax('full-body-wax')}">full body</a>.</p>`,
      },
    ],
    faq: [
      ['How long does hair need to be for waxing?', 'About ¼ inch, roughly two to three weeks of growth after shaving. Shorter hair is hard for the wax to grip; much longer hair can be trimmed at your appointment.'],
      ['How long does waxing last?', 'Usually three to six weeks, depending on the area and how fast your hair grows. A Brazilian typically lasts four to six weeks.'],
      ['Does waxing hurt?', 'There’s a quick sting as each section is removed, and it eases within seconds. Your first wax is usually the most uncomfortable; with regular appointments most clients find it gets easier.'],
      ['How often should I get waxed?', 'Every four to six weeks for most areas. Staying on a regular rhythm keeps hair growth in sync, so each wax is smoother and quicker.'],
      ['Can I wax if I use retinol or Accutane?', 'Please tell me before your appointment. Retinoids and isotretinoin (Accutane) make skin more fragile, so the area may need a break from those products, or waxing may need to wait. Don’t stop a prescribed medication without asking your doctor.'],
      ['What should I avoid after waxing?', 'For 24 hours, avoid heat, saunas, hot baths, intense exercise, tight clothing and heavy lotions on the area. Exfoliate gently after 48 hours to help prevent ingrown hairs.'],
      ['Is waxing for all genders?', 'Yes. Face and body waxing are for everyone. Male Brazilian waxing isn’t offered at this time.'],
    ],
  },

  // ── Facial detail pages ────────────────────────────────────────────────
  facials: {
    'dermaplaning-facial': {
      title: 'Dermaplaning Facial in Rancho Cucamonga | Grace Zen House',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$130, or $150 with a nourishing mask"],
        ["How it feels", "A light scraping or tickling sensation. Painless."],
        ["Downtime", "None"],
        ["Results", "Smoother, brighter skin immediately. Peach fuzz grows back soft, over about a month."],
        ["How often", "Every four weeks"],
        ["Best for", "Rough or dry texture, peach fuzz, smoother makeup, a pre-event glow"],
        ["Not suitable", "Active acne, rosacea, sunburn, or Accutane in the past six months. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during a dermaplaning facial',
      steps: [
        'A double cleanse and a close skin analysis, so I can check dermaplaning suits your skin today.',
        'Dermaplaning: a sterile blade glides over the skin at a careful angle, lifting dead skin cells and peach fuzz.',
        'An enzyme treatment dissolves remaining buildup and preps the skin.',
        'Gentle extractions where pores are congested.',
        'Finishing products and SPF. Add a customized nourishing mask for $20 if you like.',
      ],
      description:
        'Dermaplaning facial in Rancho Cucamonga: removes peach fuzz and dead skin for smoother, brighter skin. Includes extractions and enzyme. $130. Book online.',
      sections: [
        {
          id: 'vs-shaving',
          h2: 'Is dermaplaning the same as shaving?',
          html: `
            <p class="answer">No. Both use a blade, but they do different jobs. Shaving cuts hair at the surface. Dermaplaning is a professional exfoliation: a licensed esthetician holds a sterile blade at a careful angle to lift away dead skin cells and fine peach fuzz together, as part of a full facial.</p>
            <div class="table-scroll">
            <table class="compare">
              <caption>Dermaplaning vs shaving at a glance</caption>
              <thead><tr><th scope="col"></th><th scope="col">Dermaplaning</th><th scope="col">Shaving</th></tr></thead>
              <tbody>
                <tr><th scope="row">What it removes</th><td>Dead skin cells and vellus hair (peach fuzz)</td><td>Hair only</td></tr>
                <tr><th scope="row">Who does it</th><td>A licensed esthetician</td><td>You, at home</td></tr>
                <tr><th scope="row">The tool</th><td>A sterile blade, held at a precise angle</td><td>A razor</td></tr>
                <tr><th scope="row">What’s included</th><td>Double cleanse, skin analysis, enzyme, extractions, finishing products</td><td>Usually nothing else</td></tr>
                <tr><th scope="row">The result</th><td>Smoother texture, a brighter look, makeup and serums go on more evenly</td><td>Smooth for a day or two</td></tr>
                <tr><th scope="row">Thicker regrowth?</th><td>No: peach fuzz grows back the same</td><td>No: that’s a myth for both</td></tr>
              </tbody>
            </table>
            </div>`,
        },
        {
          id: 'vs-microdermabrasion',
          h2: 'Dermaplaning or microdermabrasion?',
          html: `
            <p>Both exfoliate, in different ways. Dermaplaning works with a blade and also removes peach fuzz, which makes it a favorite before events and for smoother makeup. <a href="${facial('microdermabrasion')}">Microdermabrasion</a> uses a diamond tip and gentle suction and is better suited to texture, sun damage and mild acne scarring, usually as a series. Not sure? Book a <a href="${facial('custom-facial')}">Custom Facial</a> and we’ll decide together.</p>`,
        },
      ],
      faq: [
        ['Will my peach fuzz grow back thicker or darker?', 'No. Vellus hair (peach fuzz) grows back with the same texture and color. Removing it with a blade doesn’t change the hair follicle.'],
        ['Does dermaplaning hurt?', 'No. Most clients describe a light scraping or tickling sensation. There’s no downtime.'],
        ['How often can I get dermaplaning?', 'About every four weeks, in step with your skin’s natural renewal cycle.'],
        ['Is dermaplaning good before an event?', 'Yes. It gives an instant glow and a smoother base for makeup. Book it a few days before, so your skin has settled.'],
        ['Can I get dermaplaning with acne?', 'Not during active breakouts or with rosacea-prone skin. The Acneic Skin Facial is a better choice until breakouts calm down.'],
        ['How long does a dermaplaning facial take?', 'About 90 minutes, including the double cleanse, skin analysis, enzyme treatment, extractions and finishing products.'],
        ["Which is better, a hydrofacial or dermaplaning?", "They do different jobs. Dermaplaning removes dead skin and peach fuzz for smoothness and makeup that goes on evenly. A hydrofacial focuses on deep cleansing, extractions and hydration for congested or dehydrated skin. Both include extractions here."],
        ["Can I do dermaplaning at home?", "At-home razors can remove peach fuzz, but a professional dermaplaning facial adds a skin analysis, a sterile blade held at the right angle, an enzyme, extractions and finishing products. Done at home, nicks and irritation are more likely."],
        ["What are the downsides of dermaplaning?", "It isn’t suitable for active acne or rosacea, skin can be more sun-sensitive for a few days, and peach fuzz grows back over about a month, so results need upkeep. Wear SPF afterwards."],
        ["Should women remove peach fuzz?", "Only if you want to. Peach fuzz is completely normal. Many clients remove it because makeup sits more smoothly and skin looks brighter."],
      ],
    },

    microdermabrasion: {
      name: 'Microdermabrasion Facial',
      title: 'Microdermabrasion Facial in Rancho Cucamonga, CA',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$150"],
        ["How it feels", "A gentle vacuum and a light, sandpaper-like sensation"],
        ["Downtime", "None. Skin may look slightly pink for a few hours."],
        ["Results", "Smoother and brighter after one session; texture, sun damage and mild scarring improve over a series."],
        ["How often", "A series of 4–6, every 2–4 weeks, then monthly"],
        ["Best for", "Dull skin, sun damage, age spots, mild acne scarring, uneven texture"],
        ["Not suitable", "Active rosacea, very sensitive skin, open breakouts, sunburn, or Accutane in the past six months. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      moreSections: [
        {
          id: 'vs-dermaplaning',
          h2: 'Microdermabrasion vs dermaplaning',
          html: `
            <p class="answer">Both are professional exfoliation facials. Microdermabrasion resurfaces texture with a diamond tip and gentle suction; dermaplaning uses a blade and also removes peach fuzz.</p>
            ${table('Microdermabrasion and dermaplaning at a glance', ['', 'Tool', 'Best for', 'Time · price'], [
              ['microdermabrasion', facial('microdermabrasion'), 'Microdermabrasion', 'Diamond tip with gentle suction', 'Texture, sun damage, age spots, mild acne scarring', '90 min · $150'],
              ['dermaplaning-facial', facial('dermaplaning-facial'), 'Dermaplaning Facial', 'Sterile blade', 'Peach fuzz, rough dry skin, smoother makeup', '90 min · $130'],
            ], 'microdermabrasion')}
            <p>Neither is suited to active rosacea. For redness, look at the <a href="${facial('sensitive-skin-facial')}">Sensitive Skin Facial</a> instead.</p>`,
        },
      ],
      description:
        'Diamond-tip microdermabrasion facial with Circadia products in Rancho Cucamonga. Smoother texture and a more even tone. $150. Book online today.',
      stepsLabel: 'What to expect, step by step',
      sections: [
        {
          id: 'series',
          h2: 'How many microdermabrasion sessions do you need?',
          html: `
            <p class="answer">For texture, sun damage or mild scarring, a series of 4–6 treatments spaced 2–4 weeks apart works best, followed by a monthly facial to maintain results.</p>
            <p>One session already leaves skin smoother and brighter, so it’s also a good one-off before an event. Each facial takes about 90 minutes and pairs microdermabrasion with Circadia’s antioxidant Cocoa Enzyme treatment.</p>`,
        },
      ],
      faq: [
        ['How often should I get microdermabrasion?', 'For best results, a series of 4–6 treatments spaced 2–4 weeks apart, followed by monthly maintenance.'],
        ['Is microdermabrasion safe for all skin types?', 'Yes, when performed by a trained professional. The intensity is customized to your skin’s tolerance. It isn’t recommended for active rosacea or very sensitive skin.'],
        ['Does microdermabrasion hurt?', 'No. You’ll feel a gentle vacuum and a light, sandpaper-like sensation as the diamond tip passes over your skin.'],
        ['Is there downtime?', 'No. Skin can look slightly pink for a few hours. Use gentle skincare, avoid heat and direct sun, and wear SPF.'],
        ['What’s the difference between microdermabrasion and dermaplaning?', 'Microdermabrasion uses a diamond tip and suction to resurface texture; dermaplaning uses a blade and also removes peach fuzz. Both brighten skin, and I can help you choose.'],
        ["How much does a microdermabrasion facial cost?", "$150 for a 90-minute microdermabrasion facial with Circadia products and a Cocoa Enzyme treatment."],
        ["Does microdermabrasion remove blackheads?", "It exfoliates the surface and helps loosen buildup, but it isn’t an extraction. For blackheads, the Hydrofacial and Acneic Skin Facial include extractions."],
        ["How long do microdermabrasion results last?", "The smoothness and glow from one session last a few weeks. Longer-term changes to texture, sun damage and mild scarring come from a series of 4–6 treatments, then monthly maintenance."],
        ["Is one session of microdermabrasion worth it?", "Yes, for a smoother, brighter look before an event. For texture or scarring, plan on a series."],
        ["What are the disadvantages of microdermabrasion?", "Skin can look pink for a few hours and be more sun-sensitive for a few days, deeper concerns need a series, and it isn’t suitable for active rosacea, open breakouts or very sensitive skin."],
      ],
    },

    // Keyword: "custom facial" (720/mo US). Also covers first-timers and men.
    'custom-facial': {
      title: 'Custom Facial in Rancho Cucamonga | $150 | Grace Zen House',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$150"],
        ["How it feels", "Relaxing: cleansing, massage and a mask. Extractions, if needed, feel like brief pressure."],
        ["Downtime", "None. Skin can look a little pink for an hour or so after extractions."],
        ["Results", "Fresher, brighter skin straight away; texture and congestion improve with regular visits."],
        ["How often", "Every four weeks"],
        ["Best for", "First facials, men and women, and skin with more than one concern"],
        ["Check first", "On Accutane or a prescription retinoid, recent injectables, or sunburn? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      before: 'Come as you are. If you use retinoids or exfoliating acids, pause them for about three days before, and tell me about any allergies or medications when you book.',
      after: 'Let your skin rest from makeup for the rest of the day, keep it hydrated, and wear SPF. I’ll suggest one or two simple changes for your home routine.',
      moreSections: [
        {
          id: 'custom-or-targeted',
          h2: 'Custom Facial or a targeted facial?',
          html: `
            <p>If you already know your main concern, a targeted facial goes deeper on it. If you have more than one concern, or you’re new to facials, the Custom Facial is the safer choice.</p>
            ${table('Pick by your main concern', ['', 'Main concern', 'Time · price'], [
              ['custom-facial', facial('custom-facial'), 'Custom Facial', 'Unsure, or several concerns at once', '90 min · $150'],
              ['acneic-skin-facial', facial('acneic-skin-facial'), 'Acneic Skin Facial', 'Breakouts and congestion', '90 min · $110'],
              ['sensitive-skin-facial', facial('sensitive-skin-facial'), 'Sensitive Skin Facial', 'Redness, itchiness, reactive skin', '90 min · $115'],
              ['hydrafacial', facial('hydrafacial'), 'Hydrofacial', 'Dehydration, dullness, clogged pores', '90 min · $150'],
              ['beyond-botox-facial', facial('beyond-botox-facial'), 'Beyond Botox Facial', 'Fine lines and firmness', '120 min · $200'],
              ['brightening-facial-with-led', facial('brightening-facial-with-led'), 'Brightening Facial with LED', 'Dull, uneven tone', '90 min · $180'],
            ], 'custom-facial')}`,
        },
      ],
      description:
        'A custom facial tailored to your skin after a thorough analysis, for men and women. 90 minutes with professional products in Rancho Cucamonga. $150.',
      sections: [
        {
          id: 'what-custom-means',
          h2: 'What makes a facial “custom”?',
          html: `
            <p class="answer">A custom facial is built around your skin on the day, not a set menu. It starts with a conversation and a close skin analysis, and then I choose the cleansing, exfoliation, treatment and mask your skin needs.</p>
            <p>Skin changes with the season, your stress levels, your cycle and your routine, so the same person might get a calming, hydrating facial in winter and a deeper clarifying one in summer. I work with Circadia and Hale &amp; Hush, so there’s a professional product for almost every concern.</p>`,
        },
        {
          id: 'includes',
          h2: 'What a Custom Facial can include',
          html: `
            <ul>
              <li><strong>Double cleanse and skin analysis</strong>, always</li>
              <li><strong>Exfoliation or an enzyme</strong> chosen for your skin type</li>
              <li><strong>Extractions</strong> if congestion needs them</li>
              <li><strong>A treatment mask</strong>: hydrating, calming, clarifying or brightening</li>
              <li><strong>Facial massage</strong>, and finishing products with SPF</li>
            </ul>
            <p>You leave with simple advice for home and a suggestion for what to book next time, if anything.</p>`,
        },
        {
          id: 'repeat',
          h2: 'For best results, hit repeat',
          html: `
            <p>Facials lift away the top layer of old, dead skin, which encourages fresh cells to the surface. That turnover takes about a month, so coming in every four weeks keeps your skin on a steady, healthy rhythm, and each facial builds on the last.</p>`,
        },
      ],
      faq: [
        ['Is a custom facial good for a first facial?', 'Yes, it’s the one I recommend most. You don’t need to know what your skin needs; I’ll work it out with you during the skin analysis.'],
        ['Is the Custom Facial for men too?', 'Yes. It’s designed for men and women, and works around a beard.'],
        ['How long does a custom facial take?', 'About 90 minutes.'],
        ['How often should I get a custom facial?', 'Every four weeks is ideal, in step with your skin’s natural renewal cycle.'],
        ['Can I ask you to focus on something specific?', 'Of course. Mention it when you book, or tell me when you arrive: breakouts, dryness, dullness, redness or simply relaxation.'],
        ["What type of facial makes you look younger?", "For fine lines and firmness, the Beyond Botox Facial and the Firming Peptide Facial do the most. For a fresher, brighter look, a Custom Facial or the C Peptide Facial. If you’re unsure, book the Custom Facial and I’ll recommend what to try next."],
      ],
    },

    // Keyword: "beyond botox facial" (90/mo US), "anti-aging facial".
    'beyond-botox-facial': {
      title: 'Beyond Botox Facial in Rancho Cucamonga | Grace Zen House',
      glance: [
        ["Time", "120 minutes"],
        ["Price", "$200"],
        ["How it feels", "Light scraping during dermaplaning; the gel peel may tingle briefly. The firming mask is the restful part."],
        ["Downtime", "None. Skip intense workouts for about four hours."],
        ["Results", "Smoother, firmer-looking skin right after; results build with regular treatments."],
        ["How often", "Every four weeks, or before an important event"],
        ["Best for", "Early to moderate signs of aging, without needles"],
        ["Not suitable", "Active acne or rosacea, sunburn, Accutane in the past six months, or injectables in the past two weeks. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      moreSections: [
        {
          id: 'vs-injections',
          h2: 'Beyond Botox Facial vs Botox injections',
          html: `
            ${table('A facial and an injectable are different things', ['', 'Beyond Botox Facial', 'Botox injections'], [
              ['-', '', 'Needles', 'None', 'Yes'],
              ['-', '', 'Who performs it', 'A licensed esthetician', 'A licensed medical provider'],
              ['-', '', 'How it works', 'Exfoliation and peptides for smoother, firmer-looking skin', 'Temporarily relaxes the targeted muscles'],
              ['-', '', 'What it also does', 'Removes peach fuzz, smooths texture, adds hydration and glow', 'Focuses on expression lines'],
              ['-', '', 'Results', 'Cosmetic, and build with regular treatments', 'Wear off over a few months'],
            ])}
            <p>Many people use both. If you’re having injectables, tell me your dates so we can space the facial safely.</p>`,
        },
        {
          id: 'compare',
          h2: 'Which anti-aging facial is right for you?',
          html: antiAgingTable('beyond-botox-facial'),
        },
      ],
      description:
        'A needle-free anti-aging facial: dermaplaning, a gel-based peel and a peptide firming mask for smoother, firmer-looking skin. 120 min, $200. Book online.',
      sections: [
        {
          id: 'is-it-botox',
          h2: 'Is the Beyond Botox Facial actually Botox?',
          html: `
            <p class="answer">No. There are no injections and no neurotoxins. It’s a professional anti-aging facial that uses exfoliation and peptides to help skin look smoother, firmer and more lifted, with no needles and no downtime.</p>
            <p>Results are cosmetic and build with regular treatments, which is why many clients book it monthly or before an important event.</p>`,
        },
        {
          id: 'steps',
          h2: 'Three steps, one 120-minute treatment',
          html: `
            <ol class="steps">
              <li><span><strong>Dermaplaning</strong> removes dead skin cells, peach fuzz and debris, so everything that follows can work more deeply.</span></li>
              <li><span><strong>A gel-based peel</strong> exfoliates and rebalances the skin, softens the look of fine lines, clears congestion and adds hydration.</span></li>
              <li><span><strong>The Firming Peptide mask</strong> boosts microcirculation and oxygen delivery and supports collagen and elastin, for a healthy, youthful glow.</span></li>
            </ol>`,
        },
      ],
      faq: [
        ['How long does the Beyond Botox Facial take?', 'About 120 minutes.'],
        ['Is there downtime?', 'No. Avoid high-intensity workouts for about four hours afterwards, drink plenty of water and use gentle products.'],
        ['Who is it best for?', 'Adults with early to moderate signs of aging who want a non-invasive option for smoother, firmer-looking skin.'],
        ['What’s the difference from the Firming Peptide Facial?', 'The Beyond Botox Facial adds dermaplaning and a gel-based peel before the peptide mask, so it exfoliates more and smooths texture as well as firming. The Firming Peptide Facial focuses on lifting and firming, with lymphatic drainage massage.'],
        ['How should I prepare?', 'Avoid alcohol and heavy meals the night before, and skip exfoliating products and retinoids for a few days, because the treatment includes dermaplaning.'],
        ["Does a “Botox facial” really work?", "It works as a facial, not as Botox. Dermaplaning, a gel-based peel and a peptide mask leave skin smoother, brighter and firmer-looking straight away. It won’t relax muscles the way injections do."],
        ["How long do the results last?", "The smooth, lifted glow lasts from several days to a couple of weeks. With monthly treatments, results build and last longer."],
      ],
    },

    // Keywords: "circadia swich" (110/mo US), "chemical peel alternative", "chemical peel" (80 local).
    'swich-treatment': {
      title: 'SWiCH Treatment: Chemical Peel Alternative | Grace Zen House',
      glance: [
        ["Time", "About 90 minutes"],
        ["Price", "$165 per treatment; 2-week follow-up with LED $90"],
        ["How it feels", "[How SWiCH feels on the skin: confirm with Grace]"],
        ["Downtime", "It isn’t designed to make your skin peel."],
        ["Results", "Brighter, tighter-looking skin, building over the series"],
        ["How often", "A 3-part series, each with a 2-week follow-up, then monthly facials"],
        ["Best for", "Aging skin that wants peel-like renewal without peeling"],
        ["Check first", "Sunburn, Accutane, or recent waxing or injectables on the face? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during a SWiCH treatment',
      steps: [
        'A double cleanse and skin analysis.',
        'The SWiCH treatment is applied and left to work while you rest.',
        'Calming finishing products and SPF.',
        'Before you leave, we book your 2-week SWiCH follow-up with LED.',
      ],
      before: 'Pause retinoids, exfoliating acids and scrubs for about three days before, and avoid sunburn or waxing on the face that week. Tell me about any medications when you book.',
      after: 'Keep your routine gentle and hydrating until your follow-up, wear SPF every day, and avoid saunas, hot yoga and other exfoliants for a few days.',
      moreSections: [
        {
          id: 'compare',
          h2: 'SWiCH vs other anti-aging facials',
          html: antiAgingTable('swich-treatment'),
        },
      ],
      description:
        'Circadia SWiCH in Rancho Cucamonga: a chemical peel alternative that renews aging skin without damaging it. Best as a 3-part series. $165. Book online.',
      sections: [
        {
          id: 'vs-peel',
          h2: 'SWiCH vs a traditional chemical peel',
          html: `
            <p class="answer">A traditional chemical peel works by deliberately injuring the top layers of skin so they peel away. Circadia’s SWiCH takes the opposite approach: it switches on the skin’s natural repair mechanisms without causing damage.</p>
            <div class="table-scroll">
            <table class="compare">
              <caption>SWiCH compared with a traditional chemical peel</caption>
              <thead><tr><th scope="col"></th><th scope="col">SWiCH</th><th scope="col">Traditional chemical peel</th></tr></thead>
              <tbody>
                <tr><th scope="row">How it works</th><td>Stimulates the skin’s own renewal and repair</td><td>Controlled injury with acids</td></tr>
                <tr><th scope="row">Designed to peel?</th><td>No</td><td>Yes, often for several days</td></tr>
                <tr><th scope="row">Best for</th><td>The look and feel of aging skin: brightness, firmness, renewal</td><td>Varies with peel strength</td></tr>
                <tr><th scope="row">How it’s done</th><td>A 3-part series, with a 2-week follow-up facial with LED</td><td>Single or repeated peels</td></tr>
              </tbody>
            </table>
            </div>`,
        },
        {
          id: 'series',
          h2: 'How the SWiCH series works',
          html: `
            <ol class="steps">
              <li><span><strong>Your first SWiCH treatment</strong> ($165, about 90 minutes). Book this first, before any follow-ups.</span></li>
              <li><span><strong>A 2-week SWiCH follow-up with LED</strong> ($90). It brightens and tightens, completes the first treatment and prepares your skin for the next. We book it at the end of your first visit.</span></li>
              <li><span><strong>Repeat</strong> for a three-part series, then maintain with monthly facials.</span></li>
            </ol>`,
        },
      ],
      faq: [
        ['What is the Circadia SWiCH treatment?', 'SWiCH is Circadia’s signature treatment and an alternative to chemical peels. It boosts the look and feel of aging skin by supporting the skin’s natural repair processes instead of damaging it.'],
        ['Will my skin peel after SWiCH?', 'It isn’t designed to make your skin peel. That’s the main difference from a traditional chemical peel.'],
        ['How many SWiCH treatments do I need?', 'It works best as a three-part series, with a two-week follow-up facial with LED.'],
        ['How much does SWiCH cost?', 'Each SWiCH treatment is $165, and the two-week follow-up facial with LED is $90.'],
        ['Do you offer traditional chemical peels?', 'Not at the moment. SWiCH is my alternative for clients who want peel-like renewal without the peeling.'],
        ["Is a SWiCH facial worth it?", "If you want the renewal of a peel without the peeling and downtime, yes. It works best as the full three-part series with follow-ups."],
      ],
    },

    // Keywords: "firming facial", "peptide facial", "collagen facial".
    'firming-peptide-facial': {
      title: 'Firming Peptide Facial in Rancho Cucamonga | Grace Zen House',
      glance: [
        ["Time", "120 minutes"],
        ["Price", "$165"],
        ["How it feels", "Very relaxing, with a long lymphatic drainage massage and a mask while you rest"],
        ["Downtime", "None"],
        ["Results", "A firmer, more lifted look straight after; maintained with regular facials and peptides at home"],
        ["How often", "Every four weeks"],
        ["Best for", "Loss of firmness at the jawline, cheeks and neck. Suits all skin types, including sensitive."],
        ["Check first", "Had injectables recently? Tell me the date so we can plan the massage. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      moreSections: [
        {
          id: 'compare',
          h2: 'Firming Peptide vs Beyond Botox and other anti-aging facials',
          html: antiAgingTable('firming-peptide-facial'),
        },
      ],
      description:
        'A firming peptide facial for lifted-looking skin along the jawline, cheeks and neck, with lymphatic drainage massage. 120 minutes, $165. Book online.',
      sections: [
        {
          id: 'peptides',
          h2: 'What peptides do in a facial',
          html: `
            <p class="answer">Peptides are short chains of amino acids, the building blocks of proteins such as collagen. In a professional firming facial they’re paired with antioxidants and massage to help skin look firmer, smoother and more lifted.</p>
            <p>This facial focuses on the areas that show a loss of firmness first: the jawline, cheeks and neck. Lymphatic drainage massage supports circulation and helps the skin look less puffy, and the firming mask works while you rest.</p>`,
        },
      ],
      faq: [
        ['Is the Firming Peptide Facial good for sensitive skin?', 'Yes. It suits all skin types, including sensitive skin.'],
        ['How long does it take?', 'About 120 minutes, with plenty of time for massage and the mask.'],
        ['Will I see results straight away?', 'Most clients notice skin looks firmer and more lifted right after the facial. Regular treatments and a peptide-rich home routine help maintain it.'],
        ['Firming Peptide or Beyond Botox?', 'Choose Firming Peptide for lifting and firming with a longer massage. Beyond Botox adds dermaplaning and a gel-based peel for more exfoliation and smoothing.'],
        ["Do peptides actually change your face?", "They change how skin looks and feels: firmer, smoother and more lifted. They don’t change your bone structure, and the effect is maintained with regular facials and peptides at home."],
        ["What is the best facial for aging skin over 50?", "The Firming Peptide Facial for lifting and firmness, or the Beyond Botox Facial if you also want smoother texture. Both suit mature skin."],
        ["Are there downsides to peptides?", "Peptides are well tolerated by most skin, including sensitive skin. The main downside is that results are gradual and need consistency."],
      ],
    },

    // Keywords: "vitamin c facial", "peptide facial".
    'c-peptide-facial': {
      title: 'Vitamin C Facial in Rancho Cucamonga | C Peptide | $175',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$175"],
        ["How it feels", "Relaxing; the vitamin C enzyme can feel warm or tingly for a moment."],
        ["Downtime", "None. Skin may look slightly pink for a short while."],
        ["Results", "Brighter, fresher-looking skin right away; tone evens out with regular visits and daily SPF."],
        ["How often", "Every four weeks"],
        ["Best for", "Dull, sun-damaged or pigmented skin"],
        ["Check first", "This facial contains vitamin A. If you’re pregnant or breastfeeding, tell me when you book and I’ll suggest an alternative. Also mention Accutane, retinoids or a vitamin C sensitivity."],
      ],

      stepsLabel: 'What happens during the C Peptide Facial',
      steps: [
        'A double cleanse and skin analysis.',
        'A vitamin C enzyme infuses several forms of vitamin C to brighten, tighten and exfoliate.',
        'Peptides paired with vitamin A, with antioxidants, stem cells and botanicals, to encourage fresh, firm-looking skin.',
        'Finishing serums and SPF, plus advice on keeping vitamin C in your routine at home.',
      ],
      moreSections: [
        {
          id: 'compare',
          h2: 'C Peptide vs the other brightening facials',
          html: brighteningTable('c-peptide-facial'),
        },
      ],
      description:
        'The C Peptide Facial combines multiple forms of vitamin C, peptides and vitamin A to brighten, firm and renew dull or sun-damaged skin. 90 min, $175.',
      sections: [
        {
          id: 'vitamin-c',
          h2: 'A vitamin C facial with peptides',
          html: `
            <p class="answer">The C Peptide Facial is a vitamin C facial for dull, tired or sun-damaged skin. An enzyme infuses the skin with several forms of vitamin C to brighten, tighten and exfoliate, and peptides paired with vitamin A encourage fresh, firm-looking skin.</p>
            <p>Antioxidants, stem cells and botanicals round it out, so it suits regular maintenance as well as a pre-event glow.</p>`,
        },
      ],
      faq: [
        ['Who is the C Peptide Facial for?', 'Dull, sun-damaged or pigmented skin, and anyone who wants brighter, firmer-looking skin. It suits all skin types.'],
        ['How should I prepare?', 'Avoid retinoids for two days before your appointment.'],
        ['What should I do afterwards?', 'Wear SPF every day and keep using a vitamin C serum at home to maintain the glow.'],
        ['C Peptide or Brightening Facial with LED?', 'Both brighten. C Peptide focuses on vitamin C and peptides for brightness and firmness; the Brightening Facial adds berry antioxidants and LED red light therapy.'],
        ["How often should you get a vitamin C facial?", "About every four weeks, with a vitamin C serum and SPF at home in between."],
        ["Are there downsides to vitamin C on the face?", "Strong vitamin C can tingle or irritate very sensitive skin. In a professional facial the strength is chosen for your skin, and I’ll adjust if you’re sensitive."],
        ["Retinol or vitamin C for mature skin?", "Both help, in different ways: vitamin C brightens and protects by day, and retinol renews overnight. The C Peptide Facial combines vitamin C with vitamin A."],
      ],
    },

    // Keywords: "led facial", "led light therapy facial", "led facial benefits".
    'brightening-facial-with-led': {
      title: 'LED Facial in Rancho Cucamonga | Brightening + Red Light',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$180"],
        ["How it feels", "Painless. The LED is a gentle, warm glow, and your eyes are covered."],
        ["Downtime", "None"],
        ["Results", "Radiance straight away; collagen support builds with regular sessions."],
        ["How often", "Every four weeks"],
        ["Best for", "Tired, dull or aging skin that needs energy and glow"],
        ["Check first", "Light-sensitive conditions (including photosensitive epilepsy) or medication that makes you sensitive to light. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during an LED facial',
      steps: [
        'A double cleanse and skin analysis.',
        'The Raspberry Enzyme Mask lifts dull buildup.',
        'Australian super-berry antioxidants to brighten and even out tone.',
        'LED red light therapy while you rest, with your eyes protected.',
        'Finishing products and SPF.',
      ],
      before: 'Pause retinoids and exfoliating acids for two days before. If you take medication that makes you sensitive to light, tell me when you book.',
      after: 'Wear SPF daily, keep your skincare gentle for 24 hours, and avoid saunas and very hot showers for the rest of the day.',
      moreSections: [
        {
          id: 'compare',
          h2: 'LED facial vs the other brightening facials',
          html: brighteningTable('brightening-facial-with-led'),
        },
      ],
      description:
        'A brightening LED facial in Rancho Cucamonga: raspberry enzyme, Australian super-berries and red light therapy for radiant, energized skin. 90 min, $180.',
      sections: [
        {
          id: 'what-led-does',
          h2: 'What does LED red light do in a facial?',
          html: `
            <p class="answer">Red LED light is a gentle, non-invasive light therapy. It’s used to support collagen and elastin and give tired skin renewed energy and luminosity. It uses no UV, so it doesn’t tan or burn, and you simply relax while it works.</p>`,
        },
        {
          id: 'three-layers',
          h2: 'How this facial brightens',
          html: `
            <ul>
              <li><strong>Raspberry Enzyme Mask</strong> lifts away dull buildup and helps even out the look of pigmentation and damage.</li>
              <li><strong>Australian super-berries</strong> deliver antioxidants that brighten and lighten.</li>
              <li><strong>LED red light therapy</strong> finishes the treatment to energize the skin.</li>
            </ul>`,
        },
      ],
      faq: [
        ['Does LED light therapy hurt?', 'No. It’s painless. Your eyes are protected and you simply rest under the light.'],
        ['Is an LED facial safe for everyone?', 'For most people, yes. Tell me if you take medication that makes you sensitive to light, or have a light-sensitive condition.'],
        ['How long does it take?', 'About 90 minutes.'],
        ['Can I add LED to another service?', 'Yes. LED can be added to a waxing service for $10.'],
        ["Does LED light therapy really work on the face?", "Red LED light is widely used in professional skincare to support collagen and calm the skin. Expect a fresh, radiant look after one facial; firmness builds gradually with regular sessions."],
        ["How long does red light take to tighten skin?", "Firming is gradual, over weeks of regular sessions rather than one visit. Monthly LED facials and good home care help it build."],
        ["Can you overdo red light therapy?", "In a facial the session is timed for you, so there’s no risk of overdoing it. Tell me about any light-sensitive condition or medication first."],
      ],
    },

    // Keywords: "oxygen facial", "oxygen facial benefits" (320/mo US).
    'oxygen-rx-facial': {
      title: 'Oxygen Facial in Rancho Cucamonga | Oxygen RX | $155',
      glance: [
        ["Time", "120 minutes"],
        ["Price", "$155"],
        ["How it feels", "Cool, calm and soothing"],
        ["Downtime", "None"],
        ["Results", "Calmer, clearer, luminous skin straight away"],
        ["How often", "Every four weeks"],
        ["Best for", "Redness, rosacea, acne, inflamed or sensitive skin, and a pre-event glow"],
        ["Check first", "On Accutane or acne medication? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during an oxygen facial',
      steps: [
        'A gentle double cleanse and skin analysis, with extra care for redness or breakouts.',
        'The skin is prepared so it can take in the treatment.',
        'The Oxygen RX treatment introduces oxygen into the skin to calm, clarify and brighten.',
        'A soothing mask while you rest.',
        'Finishing products and SPF.',
      ],
      before: 'No special prep is needed. If you have rosacea, tell me your usual triggers when you book, and mention any acne medication you use.',
      after: 'Keep skincare gentle for 24 hours, avoid heat, hot showers and intense exercise for the rest of the day, and wear SPF. Skin should look calm and clear straight away.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Oxygen facial vs hydrofacial',
          html: `<p>Both give a glow. The difference is what your skin is dealing with: choose Oxygen RX for redness and inflamed breakouts, and the hydrofacial for congestion and dehydration.</p>${glowTable('oxygen-rx-facial')}`,
        },
      ],
      description:
        'Oxygen RX facial in Rancho Cucamonga: oxygen is infused into the skin to calm redness, help clear breakouts and leave a glass-like glow. 120 min, $155.',
      sections: [
        {
          id: 'benefits',
          h2: 'Oxygen facial benefits',
          html: `
            <p class="answer">An oxygen facial introduces a controlled amount of oxygen into the skin. The Oxygen RX is nourishing and reparative: it helps calm the ruddy look of acne and rosacea, brightens, hydrates, and leaves skin looking clear and luminous, almost like glass.</p>
            <ul>
              <li>Purifying, clarifying action that helps clear breakouts</li>
              <li>Calms the look of redness</li>
              <li>Brightens and softens the look of sun damage</li>
              <li>Supports collagen, circulation and cell turnover</li>
              <li>Antioxidant support and deep hydration</li>
            </ul>`,
        },
      ],
      faq: [
        ['Is an oxygen facial good for rosacea?', 'Yes. The Oxygen RX is one of my go-to facials for redness, rosacea, and inflamed or sensitive skin.'],
        ['Is it good for acne?', 'Yes. The oxygen-rich environment has a purifying, clarifying action that helps clear breakouts and calm inflammation.'],
        ['How long does the Oxygen RX facial take?', 'About 120 minutes.'],
        ['Is it good before an event?', 'Yes. It’s a favorite for a big-event glow because skin looks calm, clear and luminous straight away.'],
        ["Hydrofacial or oxygen facial: which is better?", "Neither is better overall. Choose the Oxygen RX for redness, rosacea and inflamed breakouts; choose the hydrofacial for congestion, blackheads and dehydration."],
        ["How long do oxygen facial results last?", "The calm, luminous look lasts several days. With monthly visits, skin stays clearer and calmer between treatments."],
        ["What should I avoid after an oxygen facial?", "For the rest of the day, skip heavy makeup, saunas, hot showers and intense exercise, and wear SPF outdoors."],
      ],
    },

    // Keywords: "sensitive skin facial", "facial for sensitive skin".
    'sensitive-skin-facial': {
      title: 'Sensitive Skin Facial in Rancho Cucamonga | $115',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$115"],
        ["How it feels", "Gentle and comfortable. I check in with you throughout."],
        ["Downtime", "None"],
        ["Results", "Calmer, more comfortable skin after one visit; a stronger skin barrier over regular visits"],
        ["How often", "Every four weeks"],
        ["Best for", "Red, reactive, itchy or easily irritated skin"],
        ["Check first", "List any allergies or ingredients you react to when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during the Sensitive Skin Facial',
      steps: [
        'A gentle cleanse and a skin analysis, including a chat about what usually makes your skin react.',
        'Mild exfoliation that refreshes without stripping.',
        'A calming Hale & Hush treatment to soothe redness, itchiness and irritation.',
        'Deep hydration to support the skin barrier, then SPF.',
      ],
      before: 'Pause retinoids and exfoliating acids for about three days before, and list any allergies or ingredients you react to when you book.',
      after: 'For 48 hours, stick to gentle, fragrance-free products, avoid hot water, heat and exfoliants, and wear a mineral SPF outdoors.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Sensitive Skin Facial vs Oxygen RX vs Custom Facial',
          html: calmTable('sensitive-skin-facial'),
        },
      ],
      description:
        'A calming facial for sensitive, red or reactive skin, using Hale & Hush products to soothe irritation and support the skin barrier. 90 minutes, $115.',
      sections: [
        {
          id: 'hale-hush',
          h2: 'A facial made for sensitive skin',
          html: `
            <p class="answer">This restorative facial uses Hale &amp; Hush, a professional line made for sensitive and reactive skin. It calms inflammation, redness and itchiness, adds gentle exfoliation and deep hydration, and helps strengthen the skin so it’s less likely to react in future.</p>
            <p>If you’ve had a facial that left you red and blotchy, this is the one to try. Everything is chosen for comfort, and I check in with you throughout.</p>`,
        },
      ],
      faq: [
        ['Is exfoliation safe for sensitive skin?', 'Gentle exfoliation is. This facial uses a mild approach that refreshes the skin without stripping it.'],
        ['I have rosacea. Which facial should I book?', 'The Sensitive Skin Facial or the Oxygen RX Facial. Both focus on calming redness. Tell me about your rosacea when you book.'],
        ['I have allergies. Is that OK?', 'Yes. Please list any allergies or ingredients you react to when you book, and I’ll plan around them.'],
        ['How long does it take?', 'About 90 minutes.'],
        ["Can I get a facial if I have sensitive skin?", "Yes. Choose a facial made for it: the Sensitive Skin Facial uses Hale & Hush products and gentle techniques, and I check in with you throughout."],
        ["Which facial is best for sensitive skin?", "The Sensitive Skin Facial for reactive or itchy skin, and the Oxygen RX Facial for redness with breakouts. Avoid dermaplaning and microdermabrasion while skin is reactive."],
      ],
    },

    // Keywords: "acne facial", "facial for acne".
    'acneic-skin-facial': {
      title: 'Acne Facial in Rancho Cucamonga | Acneic Skin Facial $110',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$110"],
        ["How it feels", "Relaxing overall; extractions feel like brief pressure."],
        ["Downtime", "Little. Extracted spots may look red for a few hours, and some clients see a small breakout in the first few days."],
        ["Results", "Less congestion within days; clearer skin with regular monthly facials"],
        ["How often", "Every four weeks"],
        ["Best for", "Normal to oily skin with breakouts and congestion"],
        ["See a dermatologist first", "Severe, cystic or painful acne. On Accutane or a retinoid? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during an acne facial',
      steps: [
        'A double cleanse and skin analysis to see what kind of congestion you have.',
        'Exfoliation to loosen dead skin and soften clogged pores.',
        'Careful extractions where they’ll help, never forced.',
        'A clarifying Hale & Hush treatment to calm and balance oil.',
        'Light, non-comedogenic hydration and SPF.',
      ],
      before: 'Try not to pick or squeeze breakouts in the days before. Tell me about any acne medication or retinoid you use when you book, so I can adjust the treatment.',
      after: 'Hands off for 24 hours, skip heavy makeup for the rest of the day, change your pillowcase, and use a light, non-comedogenic SPF. Some clients see a small breakout in the first few days as congestion clears.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Which facial is best for acne?',
          html: breakoutTable('acneic-skin-facial'),
        },
      ],
      description:
        'An acne facial for normal to oily, breakout-prone skin. Hale & Hush products to clarify, balance oil and help clear congestion. 90 minutes, $110.',
      sections: [
        {
          id: 'how-it-helps',
          h2: 'How an acne facial helps',
          html: `
            <p class="answer">The Acneic Skin Facial is designed for normal to oily skin that breaks out. Using Hale &amp; Hush products, it detoxifies and clarifies the skin, helps balance oil production, reduces congestion and evens out the look of skin tone.</p>
            <p>Regular facials, about every four weeks, keep congestion from building up again. Between visits, I’ll suggest a simple home routine that doesn’t over-dry your skin.</p>`,
        },
      ],
      faq: [
        ['Is this facial for severe or cystic acne?', 'For severe, cystic or painful acne, please see a dermatologist first. Facials can complement medical treatment, and I’m happy to work alongside it.'],
        ['I’m on acne medication. Can I still have a facial?', 'Tell me what you’re using when you book, especially retinoids or isotretinoin (Accutane), so I can adjust the treatment and keep your skin comfortable.'],
        ['What about breakouts on my back?', 'Book the Customized Back Facial, designed for back acne and congestion.'],
        ['How often should I come?', 'Every four weeks works well for most breakout-prone skin.'],
        ["Can I get a hydrofacial with active acne?", "For red, inflamed breakouts, the Acneic Skin Facial or Oxygen RX Facial is a better choice. The hydrofacial suits congestion and blackheads more than active acne."],
        ["Do facials remove blackheads?", "Yes. Exfoliation softens them and careful extractions clear them. Regular facials stop them building up again."],
      ],
    },

    // Keywords: "brightening facial", "facial for dull skin".
    'triple-berry-brightening': {
      title: 'Brightening Facial in Rancho Cucamonga | Triple Berry',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$155"],
        ["How it feels", "Gentle and relaxing"],
        ["Downtime", "None"],
        ["Results", "Brighter, more hydrated skin straight away"],
        ["How often", "Every four weeks"],
        ["Best for", "Dry, dull or dehydrated skin, sun damage and uneven tone"],
        ["Check first", "Allergic to any fruit or berry ingredients? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during the Triple Berry Facial',
      steps: [
        'A double cleanse and skin analysis.',
        'Gentle exfoliation to clear dull, dry buildup.',
        'A treatment rich in Riberry, Muntries and Pepperberries for brightness and antioxidant care.',
        'Deep hydration and SPF to finish.',
      ],
      before: 'Pause retinoids and exfoliating acids for two days before your appointment.',
      after: 'Wear SPF every day to protect the brightness, and keep your skin well hydrated. Rebook in about four weeks.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Triple Berry vs the other brightening facials',
          html: brighteningTable('triple-berry-brightening'),
        },
      ],
      description:
        'Triple Berry Brightening Facial: Australian Riberry, Muntries and Pepperberries for bright, hydrated skin. Great for dull, sun-damaged skin. 90 min, $155.',
      sections: [
        {
          id: 'berries',
          h2: 'Why berries brighten',
          html: `
            <p class="answer">Riberry, Muntries and Pepperberries from Australia are packed with antioxidants and have calming, anti-inflammatory properties. In this facial they give dry, dehydrated, lackluster skin instant brightness and hydration.</p>
            <p>It’s especially good for aging or sun-damaged skin and uneven pigmentation, and gentle enough to repeat every four weeks.</p>`,
        },
      ],
      faq: [
        ['Triple Berry or the Brightening Facial with LED?', 'Both brighten with Australian berries. The Triple Berry Facial focuses on brightness and deep hydration; the Brightening Facial with LED adds a raspberry enzyme and red light therapy for more firming.'],
        ['Does it help with dark spots?', 'It helps the look of hyperpigmentation and sun damage, and works best as part of a regular routine with daily SPF.'],
        ['How often can I have it?', 'Every four weeks.'],
        ["What does “brightening” mean in skincare?", "Brightening means helping skin look more radiant and even-toned by clearing dull buildup and supporting the look of dark spots. It isn’t bleaching and doesn’t change your natural skin tone."],
      ],
    },

    // Keywords: "back facial", "back facial benefits" (110/mo US).
    'customized-back-facial': {
      title: 'Back Facial in Rancho Cucamonga | Customized | $155',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$155"],
        ["How it feels", "You lie face down; it feels much like a back treatment with massage. Extractions feel like brief pressure."],
        ["Downtime", "None. Extracted spots may look red for a few hours."],
        ["Results", "Smoother, clearer-looking skin; breakouts settle best with monthly visits."],
        ["How often", "Every four weeks for breakouts; otherwise as needed"],
        ["Best for", "Back acne, congestion, pigmentation, and before backless outfits"],
        ["Check first", "Sunburn on your back, self-tanner, or Accutane? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during a back facial',
      steps: [
        'You lie face down, comfortably draped, and your back is cleansed.',
        'A skin analysis to see what your back needs: breakouts, pigmentation or dryness.',
        'Deep-cleansing exfoliation, with extractions where pores are clogged.',
        'A nourishing mask, then hydration to finish.',
      ],
      before: 'Shower as normal, and skip self-tanner, body scrubs and retinoid body products for two days before.',
      after: 'Wear loose, breathable clothing for the rest of the day, avoid hot tubs and heavy sweating for 24 hours, and shower soon after workouts to keep pores clear.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Back facial or an acne facial?',
          html: breakoutTable('customized-back-facial'),
        },
      ],
      description:
        'A customized back facial in Rancho Cucamonga: deep-cleansing exfoliation and a nourishing mask for back acne, pigmentation or aging skin. 90 min, $155.',
      sections: [
        {
          id: 'benefits',
          h2: 'Back facial benefits',
          html: `
            <p class="answer">A back facial gives the hard-to-reach skin on your back the same deep cleanse and care as your face. It helps clear congestion and breakouts, softens rough texture and evens out the look of pigmentation.</p>
            <ul>
              <li>Deep-cleansing exfoliation for clogged pores and back acne</li>
              <li>A nourishing mask for smoother, softer skin</li>
              <li>Customized for acne, pigmentation or aging skin</li>
              <li>A favorite before weddings, holidays and backless outfits</li>
            </ul>`,
        },
      ],
      faq: [
        ['Is the back facial for men too?', 'Yes. It’s popular with men, especially for back breakouts.'],
        ['When should I book before an event?', 'A week or two before gives any congestion time to settle, so your skin looks its smoothest on the day.'],
        ['How long does it take?', 'About 90 minutes.'],
        ['How often should I get a back facial?', 'For ongoing breakouts, every four weeks. Otherwise, whenever your skin needs a reset.'],
      ],
    },

    // Keywords: "hydrofacial" (70 local), "hydrofacial near me" (20 local). Not a branded HydraFacial®.
    hydrafacial: {
      title: 'Hydrofacial in Rancho Cucamonga | $150 | Grace Zen House',
      glance: [
        ["Time", "90 minutes"],
        ["Price", "$150"],
        ["How it feels", "Gentle and relaxing; extractions feel like brief pressure, and the Hydrojelly mask is cool and soothing."],
        ["Downtime", "None. Go straight back to your day."],
        ["Results", "A visible glow and clearer pores straight away; best kept up with monthly visits."],
        ["How often", "Every four weeks, or a few days before an event"],
        ["Best for", "Congested, dull or dehydrated skin, and uneven tone"],
        ["Check first", "Active rosacea flare, sunburn, or Accutane? Tell me when you book. Pregnant or breastfeeding? Tell me when you book and check with your doctor; I’ll adjust the products or suggest a gentler option."],
      ],

      stepsLabel: 'What happens during a hydrofacial',
      steps: [
        'A double cleanse, then a skin analysis to set the treatment for your skin today.',
        'The hydro facial system exfoliates and floods the skin with hydration.',
        'An enzyme treatment loosens buildup, followed by extractions where pores are congested.',
        'A cooling Hydrojelly mask to soothe and lock in moisture.',
        'Finishing products and SPF. Your skin is ready for the day straight away.',
      ],
      moreSections: [
        {
          id: 'benefits-list',
          h2: 'Hydrofacial benefits',
          html: `
            <ul>
              <li><strong>Deep, gentle cleansing</strong> that clears congested pores without harsh scrubbing</li>
              <li><strong>Hydration</strong> for tight, dehydrated skin, sealed in with a Hydrojelly mask</li>
              <li><strong>A brighter, more even look</strong> where hyperpigmentation dulls the skin</li>
              <li><strong>Smoother texture</strong> and better absorption of your skincare at home</li>
              <li><strong>No downtime</strong>, so it fits before an event or on a lunch break</li>
            </ul>`,
        },
        {
          id: 'compare',
          h2: 'Hydrofacial vs other glow facials',
          html: glowTable('hydrafacial'),
        },
      ],
      description:
        'A hydrofacial in Rancho Cucamonga: cleanse, exfoliate, extract and hydrate in one 90-minute treatment, finished with a Hydrojelly mask. $150. Book online.',
      sections: [
        {
          id: 'what-is',
          h2: 'What is a hydrofacial?',
          html: `
            <p class="answer">A hydrofacial is a deep-cleansing, hydrating facial that uses a hydro-dermabrasion system to cleanse, exfoliate, extract and infuse hydration in a single treatment. It’s gentle, relaxing and has no downtime.</p>
            <p>Mine includes a double cleanse, skin analysis, the hydro facial system, an enzyme, extractions, a Hydrojelly mask and finishing products. It’s great for aging skin, hyperpigmentation, congestion and dehydration.</p>`,
        },
        {
          id: 'vs-oxygen',
          h2: 'Hydrofacial or Oxygen RX?',
          html: `
            <p>Choose the hydrofacial for a deep clean, extractions and hydration, especially if your skin is congested or dull. Choose the <a href="${facial('oxygen-rx-facial')}">Oxygen RX Facial</a> if redness, rosacea or inflamed breakouts are your main concern. Both leave a glow that’s ideal before an event.</p>`,
        },
      ],
      faq: [
        ['Is this a HydraFacial®?', 'No. It’s a hydrofacial using a professional hydro facial system, not the branded HydraFacial® machine. It follows the same cleanse, extract and hydrate approach.'],
        ['Is there downtime after a hydrofacial?', 'No. Use gentle skincare for 24 hours, avoid heavy makeup, and wear SPF.'],
        ['How often should I get a hydrofacial?', 'Every four weeks for regular maintenance, or a few days before an event for a glow.'],
        ['How long does it take?', 'About 90 minutes.'],
        ["Is a hydrofacial worth it?", "If your skin is congested, dull or dehydrated, yes: you see a cleaner, brighter, plumper look straight away with no downtime. Results last longest with regular monthly visits."],
        ["What are the disadvantages of a hydrofacial?", "The glow is temporary without regular visits, extracted areas can look pink for a few hours, and it isn’t the best choice during an active rosacea flare (the Oxygen RX Facial suits that better)."],
        ["What is the best age for a hydrofacial?", "There isn’t one. It suits adult skin at any age, from congested skin in your twenties to drier, mature skin."],
      ],
    },
  },

  // ── Waxing detail pages ────────────────────────────────────────────────
  waxing: {
    'brazilian-wax': {
      h1: 'Brazilian & Bikini Wax',
      title: 'Brazilian & Bikini Wax in Rancho Cucamonga | From $25',
      glance: [
        ["Price", "Brazilian $60 · bikini $50 · bikini line $25"],
        ["How it feels", "A quick sting with each section that fades in seconds; it gets easier with regular waxing."],
        ["Downtime", "Some redness or small bumps for up to a day. Avoid heat, exercise and sex for 24 hours."],
        ["Results", "Smooth for four to six weeks"],
        ["How often", "Every four to six weeks"],
        ["Hair length", "About ¼ inch, two to three weeks after shaving"],
        ["Check first", "On Accutane or retinoids, or sunburned? Tell me first. Waxing in pregnancy is common, but skin can be more sensitive, so let me know."],
      ],
      description:
        'Discreet Brazilian and bikini waxing in Rancho Cucamonga: gentle wax, a private room, smooth for 4–6 weeks. Bikini line $25, Brazilian $60. Book online.',
      stepsLabel: 'What to expect at your appointment',
      sections: [
        {
          id: 'which',
          h2: 'Brazilian vs bikini wax: which do you need?',
          html: `
            <div class="table-scroll">
            <table class="compare">
              <caption>Intimate waxing options</caption>
              <thead><tr><th scope="col">Service</th><th scope="col">What’s removed</th><th scope="col">Price</th></tr></thead>
              <tbody>
                <tr><th scope="row">Bikini line</th><td>Hair along the bikini line only, what shows outside a swimsuit</td><td>$25</td></tr>
                <tr><th scope="row">Bikini</th><td>A fuller clean-up of the bikini area (no butt strip)</td><td>$50</td></tr>
                <tr><th scope="row">Brazilian</th><td>All hair, front to back. Leave a strip or triangle if you prefer.</td><td>$60</td></tr>
              </tbody>
            </table>
            </div>
            <p>All three can be booked from the <a href="/services/waxing-services/">waxing menu</a>. Add a calming Hydrojelly mask for $20 (or $15 with a bikini line wax).</p>`,
        },
        {
          id: 'first-time',
          h2: 'Your first Brazilian wax',
          html: `
            <p>First times come with questions, and that’s completely normal. Here’s what helps:</p>
            <ul>
              <li><strong>Let it grow.</strong> Hair should be about ¼ inch long, around two to three weeks after shaving.</li>
              <li><strong>Exfoliate the day before,</strong> and skip caffeine and alcohol on the day.</li>
              <li><strong>Privacy is a given.</strong> A private room, disposable garments, and the same practitioner every time.</li>
              <li><strong>It gets easier.</strong> The first wax is usually the most uncomfortable. With regular appointments, regrowth tends to be finer and waxing quicker.</li>
            </ul>`,
        },
        {
          id: 'how-long',
          h2: 'How long does a Brazilian wax last?',
          html: `
            <p class="answer">Most clients stay smooth for four to six weeks. Booking every four to six weeks keeps hair growth in a regular cycle, so each appointment is smoother and quicker.</p>
            <p>To help prevent ingrown hairs, exfoliate gently from two or three days after your wax, and wear breathable cotton underwear.</p>`,
        },
      ],
      faq: [
        ['Does a Brazilian wax hurt?', 'There’s a quick sting with each section, which fades within seconds. Gentle wax and a quick technique keep it as comfortable as possible, and it gets easier with regular appointments.'],
        ['Can I get a Brazilian wax on my period?', 'Yes, with a tampon or menstrual cup. Skin can be more sensitive around your period, so some clients prefer to book the week after.'],
        ['How often should I get a Brazilian?', 'Every four to six weeks. Waiting much longer means starting the regrowth cycle over again.'],
        ['What’s the difference between a bikini wax and a Brazilian?', 'A bikini wax ($50) cleans up the bikini area, and a bikini line wax ($25) removes only what shows outside a swimsuit. A Brazilian ($60) removes all hair, front to back, unless you’d like a strip left.'],
        ['Do you offer male Brazilian waxing?', 'Not at this time. Men are welcome for back, chest, stomach and brow waxing.'],
        ['What should I avoid after a Brazilian?', 'For 24 hours, avoid hot baths, steam rooms, exercise, tight clothing and sexual activity. Exfoliate gently after two or three days.'],
        ["How do I prepare for a Brazilian wax?", "Let hair grow to about ¼ inch, exfoliate the day before, skip caffeine and alcohol on the day, and wear loose clothing. Arrive clean; disposable garments are provided."],
      ],
    },

    'eyebrow-waxing': {
      title: 'Eyebrow Waxing in Rancho Cucamonga | $20 | Grace Zen House',
      glance: [
        ["Price", "$20"],
        ["How it feels", "A quick sting with each strip"],
        ["Downtime", "Slight pinkness for about an hour"],
        ["Results", "A clean, defined shape for weeks"],
        ["How often", "Every four to six weeks"],
        ["Hair length", "Two to three weeks of growth since tweezing or waxing"],
        ["Not suitable", "Accutane or retinoids on the brow area, a recent peel, or sunburn: waxing may need to wait."],
      ],

      moreSections: [
        {
          id: 'compare',
          h2: 'Eyebrow waxing vs threading vs tweezing',
          html: `
            ${table('Three ways to shape brows', ['', 'How it works', 'Good for'], [
              ['-', '', 'Waxing', 'Warm wax lifts many hairs at once, including fine ones', 'A clean, defined shape that lasts weeks, done in minutes'],
              ['-', '', 'Threading', 'A twisted cotton thread pulls out rows of hair', 'Some people on retinoids, whose skin is too fragile for wax'],
              ['-', '', 'Tweezing', 'One hair at a time', 'Touch-ups at home between appointments'],
            ])}
            <p>I shape brows with wax. If you’re on a retinoid or Accutane, tell me before booking and we’ll decide together whether waxing should wait.</p>`,
        },
      ],
      description:
        'Precise eyebrow waxing and shaping in Rancho Cucamonga, matched to your face shape and natural brow growth. Just $20 at a private studio. Book online.',
      stepsLabel: 'How I shape your brows',
      sections: [
        {
          id: 'how-often',
          h2: 'How often should you wax your eyebrows?',
          html: `
            <p class="answer">Every four to six weeks for most people. That keeps the shape clean without over-thinning, and gives new hairs time to grow long enough for the wax to grip.</p>
            <p><strong>Growing your brows out?</strong> If you’ve been plucking or over-shaping, let them grow for a few weeks before your first wax. More hair gives us more to shape, and the result looks fuller and more natural.</p>`,
        },
        {
          id: 'men',
          h2: 'Eyebrow shaping for men',
          html: `
            <p>For men, the aim is usually invisible: clean between the brows, strays removed from the edges, no obvious arch. Your brows just look tidier. It’s quick, and a good add-on to a <a href="${facial('custom-facial')}">facial</a> or <a href="/services/waxing-services/#men">back wax</a>.</p>`,
        },
        {
          id: 'pair',
          h2: 'Pair it with',
          html: `
            <ul>
              <li><strong>Upper lip, chin or cheeks</strong>: $10 each</li>
              <li><strong>Full face wax</strong>: $50 (nose, cheeks, chin and upper lip)</li>
              <li><strong>A calming Hydrojelly mask</strong>: $15</li>
              <li><strong>A facial</strong>, for a full reset. See all <a href="/services/facial-treatments/">facials</a>.</li>
            </ul>`,
        },
      ],
      faq: [
        ['Does eyebrow waxing hurt?', 'Just a quick sting with each strip, and it’s over in seconds. Some pinkness for an hour or so afterwards is normal.'],
        ['How much is an eyebrow wax?', '$20. Add a calming Hydrojelly mask for $15.'],
        ['Can I wax my eyebrows if I use retinol or Accutane?', 'Please tell me first. Retinoids and isotretinoin (Accutane) make the skin more fragile and more likely to lift, so waxing may need to wait. Don’t stop a prescribed medication without asking your doctor.'],
        ['How long should my brows grow before waxing?', 'About two to three weeks after tweezing or your last wax, so the hairs are long enough for the wax to grip.'],
        ['Do you shape men’s eyebrows?', 'Yes. Brow shaping is for all genders, with a clean, natural look for men.'],
        ["Is it better to wax or pluck your eyebrows?", "Waxing is quicker, removes fine hairs too and gives a cleaner shape that lasts weeks. Tweezing is handy for touch-ups between appointments."],
        ["What is the 48-hour rule after waxing?", "Give freshly waxed skin a day or two to settle: avoid heat, saunas, direct sun, exfoliants and makeup on the area."],
        ["What are the downsides of eyebrow waxing?", "Some pinkness for about an hour, and it isn’t suitable if you use retinoids or Accutane on that area, as skin can lift."],
      ],
    },

    // Keyword: "full body wax".
    'full-body-wax': {
      title: 'Full Body Wax in Rancho Cucamonga | $300 | Grace Zen House',
      glance: [
        ["Price", "$300, customizable"],
        ["Includes", "Brazilian, butt, underarms, half legs, back, full arms and belly"],
        ["How it feels", "A quick sting with each section that fades in seconds"],
        ["Downtime", "Some redness for a few hours. Avoid heat, saunas and tight clothing for 24 hours."],
        ["Results", "Usually smooth for three to six weeks"],
        ["Hair length", "About ¼ inch everywhere"],
        ["Check first", "On Accutane or retinoids, or sunburned? Tell me first. Pregnant? Let me know; skin can be more sensitive."],
      ],

      benefits: [
        'Smooth from head to toe in one appointment',
        'Usually three to six weeks of smoothness',
        'No daily shaving, stubble or razor bumps',
        'Regrowth often comes back finer with regular waxing',
      ],
      stepsLabel: 'What happens during a full body wax',
      steps: [
        'We confirm the areas you’d like, including anything to add or swap.',
        'Each area is cleansed and a pre-wax oil applied to protect the skin.',
        'Warm wax is applied in small sections and quickly removed, one area at a time.',
        'A soothing lotion calms the skin, and we talk through aftercare.',
      ],
      before: 'Let hair grow to about ¼ inch, exfoliate the day before, and skip caffeine and alcohol on the day. Wear loose, comfortable clothes.',
      after: 'For 24 hours, avoid heat, saunas, hot baths, intense exercise, tight clothing and heavy lotions. Exfoliate gently after 48 hours to help prevent ingrown hairs.',
      description:
        'Full body wax in Rancho Cucamonga: Brazilian, butt, underarms, half legs, back, full arms and belly in one session for $300. Gentle wax, private room.',
      sections: [
        {
          id: 'included',
          h2: 'What’s included in a full body wax',
          html: `
            <div class="table-scroll">
            <table class="compare">
              <caption>Full body wax ($300) compared with booking each area</caption>
              <thead><tr><th scope="col">Area</th><th scope="col">On its own</th></tr></thead>
              <tbody>
                <tr><th scope="row">Brazilian</th><td>$60</td></tr>
                <tr><th scope="row">Full butt</th><td>$30</td></tr>
                <tr><th scope="row">Underarms</th><td>$25</td></tr>
                <tr><th scope="row">Half legs</th><td>$45</td></tr>
                <tr><th scope="row">Back</th><td>Half $35 · full from $90</td></tr>
                <tr><th scope="row">Full arms</th><td>$45</td></tr>
                <tr><th scope="row">Belly</th><td>from $30</td></tr>
              </tbody>
            </table>
            </div>
            <p>Want full legs, chest or face waxing as well? Mention it when you book and we’ll confirm the details and price before your appointment.</p>`,
        },
        {
          id: 'plan',
          h2: 'Planning a full body wax',
          html: `
            <ul>
              <li><strong>Timing:</strong> book a few days before a holiday or wedding, so any redness has settled.</li>
              <li><strong>Hair length:</strong> about ¼ inch everywhere, roughly two to three weeks after shaving.</li>
              <li><strong>On the day:</strong> exfoliate the day before, skip caffeine and alcohol, and wear loose, comfortable clothes.</li>
              <li><strong>Afterwards:</strong> avoid heat, saunas, intense exercise and tight clothing for 24 hours.</li>
            </ul>`,
        },
      ],
      faq: [
        ['What does a full body wax include?', 'A Brazilian, full butt, underarms, half legs, back, full arms and belly, for $300.'],
        ['Can I customize my full body wax?', 'Yes. Mention any areas you’d like to add or swap when you book, and the final details are confirmed before your appointment.'],
        ['Is a full body wax available for men?', 'Men are welcome for body waxing. Male Brazilian waxing isn’t offered at this time, so let me know when you book and we’ll plan the areas.'],
        ['How long will I stay smooth?', 'Usually three to six weeks, depending on the area and how fast your hair grows.'],
        ["Does a full body wax include the bikini area?", "Yes. A full Brazilian is included, along with the butt, underarms, half legs, back, full arms and belly."],
      ],
    },
  },

  // ── Reiki ──────────────────────────────────────────────────────────────
  // Local volumes are small (reiki 30, reiki healing 20, reiki rancho cucamonga 10).
  // National: what is reiki 22,200 · usui reiki 1,300 · reiki benefits 720 ·
  // what does reiki do 590 · distance reiki 390 · distance reiki healing 390 · remote reiki 90.
  reikiHub: {
    title: 'Reiki in Rancho Cucamonga | Usui Reiki & Distance Reiki',
    description:
      'Usui Reiki healing in Rancho Cucamonga with a certified Reiki Master: in-studio sessions ($111) or Distance Reiki from home ($88). Book online.',
    kicker: 'Usui Reiki in Rancho Cucamonga',
    sections: [
      {
        id: 'what-is-reiki',
        h2: 'What is Reiki?',
        html: `
          <p class="answer">Reiki is a gentle Japanese energy-healing practice. A practitioner places their hands lightly on or just above the body with the intention of guiding the flow of healthy energy, to help you relax deeply, ease stress and tension, and feel more balanced.</p>
          <p><strong>Usui Reiki</strong>, the most widely practiced form, comes from the teachings of Mikao Usui in Japan in the early 1920s. I’m a certified Usui Reiki Master. The energy isn’t mine: it flows <em>through</em> the practitioner to you.</p>`,
      },
      {
        id: 'benefits',
        h2: 'Reiki benefits',
        html: `
          <p>Reiki is about rest. Clients most often describe:</p>
          <ul>
            <li>Feeling deeply calm, often for the first time in weeks</li>
            <li>Less stress, worry and physical tension</li>
            <li>Calmer sleep and a clearer mind afterwards</li>
            <li>A sense of being lighter and more balanced</li>
          </ul>
          <p>Reiki complements, and doesn’t replace, medical or mental-health care. If you’re being treated for a condition, keep following your doctor’s advice.</p>`,
      },
      {
        id: 'session',
        h2: 'What happens in a Reiki session',
        html: `
          <ol class="steps">
            <li><span><strong>We talk first</strong> about what’s on your mind and anything you’d like the session to focus on.</span></li>
            <li><span><strong>You lie down fully clothed</strong> on a treatment table in a quiet, dimly lit room.</span></li>
            <li><span><strong>Hands rest lightly</strong> on or just above the body, moving slowly through the main energy centers.</span></li>
            <li><span><strong>You rest.</strong> Many people feel warmth or tingling; many simply fall asleep.</span></li>
            <li><span><strong>We check in</strong> at the end, and you take a moment before heading back into your day.</span></li>
          </ol>
          ${reikiTable(null)}`,
      },
      {
        id: 'skin-and-stress',
        h2: 'Why a skincare studio offers Reiki',
        html: `
          <p>Stress shows on the skin. I trained in both disciplines so I can care for your skin and your nervous system at the same studio, with the same calm, one-on-one attention. Some clients come only for Reiki; others alternate it with their monthly <a href="/services/facial-treatments/">facial</a>.</p>`,
      },
    ],
    faq: [
      ['What does Reiki feel like?', 'Most people feel deeply relaxed. Some notice warmth, tingling or gentle waves of calm; others simply drift off. There’s no right way to feel.'],
      ['Do I stay clothed during Reiki?', 'Yes. You lie down fully clothed on a treatment table in a quiet, dimly lit room.'],
      ['How long is a Reiki session?', 'An in-studio session is about an hour. Distance Reiki sessions are 30 minutes.'],
      ['How often should I get Reiki?', 'There’s no fixed rule. Some clients come monthly as part of their self-care; others book when life feels heavy. We’ll find a rhythm that suits you.'],
      ['Is Reiki religious?', 'No. Reiki isn’t tied to any religion or belief system, and you don’t need to believe in it for a session.'],
      ['Can Reiki replace medical treatment?', 'No. Reiki is a relaxation practice that complements medical and mental-health care, never a replacement for it.'],
    ],
  },

  reiki: {
    reiki: {
      title: 'Reiki Healing Session in Rancho Cucamonga | $111',
      glance: [
        ["Time", "About an hour"],
        ["Price", "$111"],
        ["How it feels", "Deeply relaxing. You stay fully clothed; hands rest lightly on or just above the body, with no pressure."],
        ["Afterwards", "You may feel calm or sleepy; plan a quiet evening if you can."],
        ["How often", "Monthly, or whenever life feels heavy"],
        ["Best for", "Stress, tension, poor sleep, and anyone curious to try Reiki"],
        ["Good to know", "Reiki complements medical and mental-health care; it doesn’t replace it. If you’re pregnant, just let me know when you book."],
      ],

      moreSections: [
        {
          id: 'compare',
          h2: 'In-person Reiki or Distance Reiki?',
          html: reikiTable('reiki'),
        },
      ],
      description:
        'In-person Usui Reiki healing in Rancho Cucamonga with a certified Reiki Master. Relax fully clothed in a quiet, private room. About an hour, $111.',
      sections: [
        {
          id: 'prepare',
          h2: 'How to prepare for your Reiki session',
          html: `
            <ul>
              <li><strong>Wear comfortable clothes.</strong> You stay fully dressed, so choose something you can lie down in easily.</li>
              <li><strong>Eat lightly</strong> beforehand, and try not to rush to your appointment.</li>
              <li><strong>Tell me what’s on your mind</strong> (stress, sleep, tension, a hard season) when you book, and I’ll shape the session around it.</li>
            </ul>`,
        },
        {
          id: 'after',
          h2: 'After your session',
          html: `
            <p>Give yourself a quiet evening if you can. Drink some water, rest, and notice how you feel over the next day or two. Many clients say they sleep especially well that night.</p>`,
        },
      ],
      faq: [
        ['Is it OK if I fall asleep during Reiki?', 'Completely. Many clients do, and the session still works just as well.'],
        ['Does Reiki hurt?', 'No. Hands rest lightly on or just above the body. There’s no pressure or massage.'],
        ['How long is the session?', 'About an hour, in a quiet, private treatment room.'],
        ['Can I get Reiki if I’m new to it?', 'Yes. Most clients are new to Reiki. I’ll explain everything before we start, and you can ask questions at any point.'],
        ["What are the risks of Reiki?", "Reiki is gentle and non-invasive, with no physical manipulation. Some people feel tired or emotional afterwards. It complements, and never replaces, medical or mental-health care."],
        ["Why do I feel strange after Reiki?", "Feeling sleepy, light-headed, emotional or unusually calm is common after deep relaxation. Drink water, rest, and it usually settles within a day."],
        ["What are the five Reiki principles?", "The Usui Reiki precepts: just for today, do not anger; do not worry; be grateful; work honestly; and be kind to every living thing."],
      ],
    },
    'distance-reiki': {
      title: 'Distance Reiki Healing Session | 30 min | Grace Zen House',
      glance: [
        ["Time", "30 minutes"],
        ["Price", "$88"],
        ["Where", "At home, or anywhere quiet you can lie down undisturbed"],
        ["How it feels", "The same as in-person Reiki: warmth, tingling, or simply deep rest"],
        ["Afterwards", "Rest for a few minutes and drink some water. We follow up afterwards."],
        ["Best for", "Busy schedules, limited mobility, or living outside Rancho Cucamonga"],
        ["Good to know", "Reiki complements medical and mental-health care; it doesn’t replace it."],
      ],

      before: 'Choose a quiet spot where you can lie down for 30 minutes, silence your phone, and use the bathroom beforehand. Loose, comfortable clothes help.',
      after: 'Stay lying down for a few minutes when the session ends, drink some water, and keep the rest of your evening gentle if you can. Notice how you feel over the next day.',
      moreSections: [
        {
          id: 'compare',
          h2: 'Distance Reiki vs in-person Reiki',
          html: reikiTable('distance-reiki'),
        },
      ],
      description:
        'Distance Reiki healing from a certified Usui Reiki Master. Receive a 30-minute remote Reiki session from home, wherever you are. $88. Book online.',
      sections: [
        {
          id: 'what-is',
          h2: 'What is distance Reiki?',
          html: `
            <p class="answer">Distance Reiki, also called remote or distant Reiki, is a Reiki session you receive without being in the same room as the practitioner. At an agreed time, you lie down somewhere quiet at home, and I send Reiki to you using intention and the Reiki distance symbols.</p>
            <p>Reiki practitioners understand the energy to work regardless of where you are, because it isn’t limited by time or physical space. Many clients find a session at home even more relaxing than travelling to a studio.</p>`,
        },
        {
          id: 'does-it-work',
          h2: 'Does distance Reiki work?',
          html: `
            <p>Experiences vary, as they do with in-person Reiki. Clients often describe warmth, tingling, gentle waves of calm, or simply the deepest rest they’ve had in a while. Like all Reiki, it’s a relaxation practice that complements, and doesn’t replace, medical or mental-health care.</p>`,
        },
      ],
      faq: [
        ['Where do I need to be for distance Reiki?', 'Anywhere quiet where you can lie down undisturbed for 30 minutes, such as your bed, sofa or a comfortable spot on the floor.'],
        ['Can I book distance Reiki if I live outside California?', 'Yes. Distance Reiki can be received from anywhere. Book a time that suits your time zone; appointments are scheduled in Pacific Time.'],
        ['What should I do during the session?', 'Silence your phone, close your eyes and simply relax. You don’t need to do anything else.'],
        ['How long is a distance Reiki session?', '30 minutes, for $88.'],
        ["Why might I cry during Reiki?", "Deep relaxation can let emotions surface, and tears are a common, normal release. You’re in a safe space, and we can talk it through at the follow-up."],
        ["Can Reiki bring up past trauma?", "Strong emotions can come up when you deeply relax. If you’re working through trauma, keep working with your therapist; Reiki can sit alongside that care, not replace it."],
        ["What should I avoid after Reiki?", "Try not to rush straight into a busy or stressful activity. Drink water, eat lightly, and give yourself a quiet evening if you can."],
        ["How often should I have distance Reiki?", "Some clients book monthly as self-care; others book during a stressful stretch. There’s no fixed rule."],
      ],
    },
  },

  // ── About / Contact / Pricing / Services ───────────────────────────────
  about: {
    title: 'About Grace | Esthetician & Reiki Master in Rancho Cucamonga',
    description:
      'Meet Grace, a licensed esthetician and certified Usui Reiki Master who runs Grace Zen House, a private facial, waxing and Reiki studio in Rancho Cucamonga.',
    kicker: 'Licensed esthetician &amp; Reiki Master in Rancho Cucamonga',
    story: {
      h2: 'From Salient Beauty to Grace Zen House',
      html: `
        <p>If you’ve booked with me before, you may know the studio as <strong>Salient Beauty</strong>. It’s now <strong>Grace Zen House</strong>: the same practitioner, the same studio at 7365 Carnelian St, Suite 222A, and the same treatments. The new name reflects what the studio has always been about: skin care and calm, together.</p>
        <p>Today the menu covers fourteen <a href="/services/facial-treatments/">facials</a>, from the <a href="${facial('custom-facial')}">Custom Facial</a> to the <a href="${facial('beyond-botox-facial')}">Beyond Botox Facial</a>; gentle <a href="/services/waxing-services/">waxing</a> from <a href="${wax('eyebrow-waxing')}">brows</a> to <a href="${wax('brazilian-wax')}">Brazilian</a>; and <a href="/services/reiki/">Usui Reiki</a>, in the studio or as <a href="/services/reiki-services/distance-reiki/">Distance Reiki</a>. Every price is on the <a href="/pricing/">pricing page</a>.</p>`,
    },
  },

  contact: {
    title: 'Contact & Directions | Grace Zen House, Rancho Cucamonga',
    description:
      'Grace Zen House, 7365 Carnelian St, Suite 222A, Rancho Cucamonga, CA 91730, in the Exchange Professional Center. By appointment. (626) 806-5016.',
    kicker: 'Contact &amp; directions',
    directions: {
      h2: 'Finding the studio',
      html: `
        <p>The studio is in the <strong>Exchange Professional Center</strong> at 7365 Carnelian St, near the corner of Carnelian St and Base Line Rd in Rancho Cucamonga (Alta Loma). Look for <strong>Suite 222A</strong>.</p>
        <p><mark class="todo">[Parking and which floor Suite 222A is on: confirm with Grace]</mark></p>`,
    },
  },

  pricing: {
    title: 'Facial & Waxing Prices in Rancho Cucamonga | Grace Zen House',
    description:
      'Prices for every treatment at Grace Zen House, Rancho Cucamonga: facials $110–$200, waxing $10–$300, Reiki $88–$111. Book any service online.',
    kicker: 'Facial, waxing &amp; Reiki prices',
  },

  services: {
    title: 'Facials, Waxing & Reiki in Rancho Cucamonga | Services',
    description:
      'All services at Grace Zen House in Rancho Cucamonga: 14 professional facials, waxing for all genders, and Usui Reiki in the studio or from home.',
    kicker: 'Facials, waxing &amp; Reiki services',
  },

  // ── FAQ page ───────────────────────────────────────────────────────────
  faqPage: {
    title: 'FAQ: Booking, Facials, Waxing & Reiki | Grace Zen House',
    description:
      'Answers on booking, payment, gift cards, your first visit and services at Grace Zen House, a private facial, waxing and Reiki studio in Rancho Cucamonga.',
    kicker: 'Questions &amp; answers',
    h1: 'Good to know before you visit.',
    groups: [
      {
        id: 'booking',
        h2: 'Booking &amp; payment',
        items: [
          ['How do I book an appointment?', 'Use any Book button on this site to pick a service and time in Square. Online bookings are requests: Grace confirms each one personally. You can also call (626) 806-5016.'],
          ['How far ahead do I need to book?', 'Online bookings need at least 24 hours’ notice and can be made up to 90 days ahead. For something sooner, call and I’ll see what I can do.'],
          ['When are appointments available?', 'Visits are by appointment only, mostly in the evenings. The available times show when you book online.'],
          ['Do I need to pay a deposit?', 'No deposit is needed to book.'],
          ['How can I pay?', 'By card, including Apple Pay and Google Pay.'],
          ['What is your cancellation policy?', '[Cancellation and rescheduling policy: confirm with Grace]'],
          ['Do you sell gift cards?', 'Yes. Gift cards can be bought online through Square, using the Gift cards link at the bottom of every page, and used for any treatment.'],
        ],
      },
      {
        id: 'visit',
        h2: 'Your visit',
        items: [
          ['Where is the studio?', 'Grace Zen House is at 7365 Carnelian St, Suite 222A, Rancho Cucamonga, CA 91730, in the Exchange Professional Center near the corner of Carnelian St and Base Line Rd.'],
          ['Where do I park?', '[Parking and how to find Suite 222A: confirm with Grace]'],
          ['Is Grace Zen House the same as Salient Beauty?', 'Yes. Salient Beauty is now Grace Zen House: the same Grace, the same studio and the same services.'],
          ['Who will I see?', 'Grace, every time. She’s a licensed esthetician and certified Usui Reiki Master, and the studio is just her.'],
          ['What should I tell you before my first visit?', 'Any skin concerns, allergies, medications (especially retinoids or Accutane), pregnancy, and anything you’d like to focus on. Add it to your booking or mention it when you arrive.'],
        ],
      },
      {
        id: 'services',
        h2: 'Services',
        items: [
          ['Do you offer hair services?', 'No. Grace Zen House offers facials, waxing and Reiki only.'],
          ['Are men welcome?', 'Yes. Facials and waxing are for all genders. Male Brazilian waxing isn’t offered at this time.'],
          ['Which facial should I start with?', 'The Custom Facial ($150, 90 minutes). It’s tailored on the day after a skin analysis.'],
          ['Do you offer chemical peels?', 'Not traditional chemical peels. The SWiCH Treatment is Circadia’s alternative to a chemical peel: it supports the skin’s natural renewal without the peeling and downtime.'],
          ['Do you offer lash lifts, brow lamination, tinting or sugaring?', 'Not at the moment. Brow shaping is done by waxing.'],
          ['What is Distance Reiki?', 'A 30-minute Reiki session you receive from home, wherever you are. We agree a time, you lie down somewhere quiet, and Grace sends Reiki remotely.'],
        ],
      },
    ],
  },

  // ── Privacy policy ─────────────────────────────────────────────────────
  privacy: {
    title: 'Privacy Policy | Grace Zen House',
    description:
      'How Grace Zen House handles your information when you visit this website, book through Square, or contact the studio by phone, email or Instagram.',
    updated: 'December 10, 2026',
    html: `
      <p>This policy explains what information Grace Zen House (“I”, “the studio”) collects through this website and how it’s used. Questions? Email <a href="mailto:salientbeauty@icloud.com">salientbeauty@icloud.com</a> or call (626) 806-5016.</p>
      <h2 class="detail__h2">This website</h2>
      <p>This site doesn’t use cookies, contact forms or advertising trackers. The web host keeps standard server logs (such as IP address and pages requested) for security and reliability. If privacy-friendly analytics are enabled, they count visits and booking-button clicks without cookies and without identifying you.</p>
      <h2 class="detail__h2">Booking and payment</h2>
      <p>Appointments and gift cards are handled by Square. When you book or pay, you share your details (such as name, phone, email and payment information) with Square, under <a href="https://squareup.com/us/en/legal/general/privacy" target="_blank" rel="noopener">Square’s privacy notice</a>. I use your booking details only to manage your appointment and contact you about it.</p>
      <h2 class="detail__h2">Health and skin information</h2>
      <p>Anything you share about your skin, allergies or medications is used only to keep your treatment safe and suited to you. It isn’t sold or shared for marketing.</p>
      <h2 class="detail__h2">Contacting the studio</h2>
      <p>If you call, text, email or message on Instagram, your message is used only to reply to you.</p>
      <h2 class="detail__h2">Your choices</h2>
      <p>You can ask to see, correct or delete the information the studio holds about you. California residents have rights under the CCPA/CPRA; the studio doesn’t sell or share personal information. Contact me using the details above.</p>`,
  },
};
