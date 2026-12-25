/**
 * presets.js — the Yojit Enterprises brand for the greeting-card engine.
 *
 * A brand is plain data: colours, logo, fonts and the words for each
 * occasion. The engine (card.js) holds nothing client-specific, so this
 * file is the only one to touch when the wording or colours change.
 *
 * Paths are relative to card.html (the site root), so they work whether
 * the site is served from its own domain or from a sub-path.
 */

const from = { en: 'Yojit Enterprises', mr: 'योजित एंटरप्रायझेस' }
const credit = { en: 'Created by Yojit Enterprises', mr: 'योजित एंटरप्रायझेस तर्फे' }
const copy = (en, mr) => ({
  en: { greet: en, fromLabel: 'Warm wishes from', from: from.en, credit: credit.en, scan: 'SCAN TO VISIT' },
  mr: { greet: mr, fromLabel: 'शुभेच्छुक', from: from.mr, credit: credit.mr, scan: 'स्कॅन करा' },
})

export const yojit = {
  id: 'yojit-enterprises',
  name: 'Yojit Enterprises',
  site: 'yojitenterprises.co.in',
  url: 'https://www.yojitenterprises.co.in',
  /** No social profile supplied yet; set e.g. 'instagram.com/…' to print one. */
  social: '',

  // The badge PNG has real transparency around the circle, so it is drawn
  // normally. Must be an explicit false: the engine treats a missing value
  // as true and would composite it with 'lighten'.
  logo: { src: 'images/logo/yojit-enterprises-logo.png', width: 512, height: 507, onDarkOnly: false },

  // Site navy (#012245) as the ground, the logo's brand yellow (#f2c230)
  // as the foil, with a real dark → light spread so it reads as metal.
  colors: {
    ink: '#012245',
    inkSoft: '#013871',
    accent: '#f2c230',
    accentDeep: '#c99a12',
    accentLight: '#ffe9a6',
    accentDark: '#7a5a06',
    paper: '#fbfcfd',
    lightGround: '#f4f1e8',
  },

  fonts: {
    href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&family=Baloo+2:wght@800&family=Manrope:wght@500;700&family=Mukta:wght@500;700&display=swap',
    display: { en: '"Playfair Display"', mr: '"Baloo 2"' },
    micro: { en: 'Manrope', mr: 'Mukta' },
    displayWeight: { en: 900, mr: 800 },
  },

  occasions: {
    birthday: copy('HAPPY BIRTHDAY', 'वाढदिवसाच्या हार्दिक शुभेच्छा'),
    anniversary: copy('HAPPY ANNIVERSARY', 'लग्नाच्या वाढदिवसाच्या शुभेच्छा'),
    diwali: copy('HAPPY DIWALI', 'दीपावलीच्या हार्दिक शुभेच्छा'),
    newyear: copy('HAPPY NEW YEAR', 'नववर्षाच्या हार्दिक शुभेच्छा'),
    festival: copy('SEASON GREETINGS', 'सणाच्या हार्दिक शुभेच्छा'),
  },
}

export const brands = { 'yojit-enterprises': yojit }
