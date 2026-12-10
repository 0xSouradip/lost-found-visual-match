/**
 * CENTRALIZED SITE CONFIGURATION
 * Edit all copy, colors, team members, FAQs, and image swap-in paths here.
 *
 * IMAGE SWAP GUIDE:
 * To replace any painterly SVG illustration with your own image, place your file
 * in `client/public/images/` and set `imageSrc: './images/your-file.jpg'`
 * on the corresponding section below. Leave `imageSrc: null` to use the built-in
 * soft painterly SVG landscape.
 */

export const THEME_COLORS = {
  light: {
    bg: '#FAF7F2',
    bgElevated: '#FFFFFF',
    bgMuted: '#F2ECE1',
    primary: '#1B4332',
    primaryHover: '#133124',
    accent: '#D97757',
    text: '#1E2421',
    textMuted: '#5C6660',
    border: '#E4DDD0',
  },
  dark: {
    bg: '#131715',
    bgElevated: '#1B211E',
    bgMuted: '#232B27',
    primary: '#74B495',
    primaryHover: '#8CC4A9',
    accent: '#E28C6E',
    text: '#F0EDE6',
    textMuted: '#A4AEA8',
    border: '#2C3530',
  },
};

export const SITE_CONFIG = {
  brand: {
    name: 'Lost & Found',
    tagline: 'Visual Match',
    blurb:
      'Multimodal item recovery built for campuses and communities. Match photos and plain-text descriptions without exposing personal contact details.',
    repoUrl: 'https://github.com/0xSouradip/lost-found-visual-match',
    liveUrl: 'https://0xsouradip.github.io/lost-found-visual-match/',
  },

  nav: {
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Workspace', href: '#workspace' },
      { label: 'Features', href: '#features' },
      { label: 'Team', href: '#team' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaLabel: 'Start Visual Search',
    ctaHref: '#workspace',
  },

  hero: {
    eyebrow: 'CALM MULTIMODAL RECOVERY',
    headline: 'Find what went missing by how it actually looks.',
    supporting:
      'Describe an item in plain words or drop a quick photo. Shared CLIP embeddings rank found items across visual appearance, time, and campus zone—no keyword guesswork.',
    primaryCta: 'Start Visual Search',
    secondaryLink: 'Browse found items →',
    trustBadges: [
      'CLIP ViT-B/32 Vector Search',
      'Zero Phone Numbers Shared',
      'Instant Demo & Local SQLite',
    ],
    // Swap with './images/hero-landscape.jpg' if you add a custom image
    imageSrc: null,
    imageAlt: 'Soft painterly hills under a warm morning sky',
    previewCard: {
      title: 'Live Match Queue',
      badge: '94% top match',
      rows: [
        { item: 'Navy Insulated Bottle', zone: 'Main Library', score: '94%', status: 'Visual + Zone' },
        { item: 'Matte Black Earbuds Case', zone: 'Science Block', score: '87%', status: 'Embedding' },
        { item: 'Canvas Tote + Keyring', zone: 'Student Union', score: '79%', status: 'Time + Color' },
      ],
    },
  },

  logoStrip: {
    label: 'POWERED BY OPEN MULTIMODAL INFRASTRUCTURE',
    items: [
      'CLIP ViT-B/32 Embeddings',
      'Cosine Similarity Ranking',
      'React 18 + Vite',
      'SQLite Vector Store',
      'Express Upload API',
      'WCAG Accessible UI',
      'Masked Handoff Codes',
      'Time & Zone Decay',
    ],
  },

  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    heading: 'Three quiet steps from lost report to verified handoff.',
    subheading:
      'Designed to feel effortless when you are stressed about losing something important.',
    steps: [
      {
        number: '01',
        title: 'Snap or describe',
        description:
          'Finders upload a photo with one private verification question. Owners search using a photo, plain text, or both.',
        imageSrc: null,
        imageAlt: 'Illustrated sunrise hills representing uploading a photo or description',
        variant: 'dawn',
      },
      {
        number: '02',
        title: 'Blended visual ranking',
        description:
          'Our engine scores visual similarity alongside category, color, time proximity, and campus zone—never relying on exact tags.',
        imageSrc: null,
        imageAlt: 'Illustrated layered valley representing multimodal vector ranking',
        variant: 'valley',
      },
      {
        number: '03',
        title: 'Private handoff code',
        description:
          'Answer the finder’s secret check to unlock a masked handoff code. No phone numbers or personal emails are ever exposed.',
        imageSrc: null,
        imageAlt: 'Illustrated calm dusk sky representing secure private handoff',
        variant: 'dusk',
      },
    ],
  },

  workspace: {
    eyebrow: 'LIVE INTERACTIVE WORKSPACE',
    heading: 'Try the visual matching engine right here.',
    subheading:
      'Switch between browsing open found items, posting a found report, or running a multimodal lost-item search.',
  },

  features: {
    eyebrow: 'CAPABILITIES',
    heading: 'Built like a real campus utility, not a toy demo.',
    items: [
      {
        title: 'Text-to-image matching',
        description: 'Search found photos using natural phrases like “navy bottle with cat sticker”.',
        href: '#workspace',
      },
      {
        title: 'Transparent score bars',
        description: 'Every candidate shows separate Visual, Attribute, Time, and Location scores.',
        href: '#workspace',
      },
      {
        title: 'Privacy-first listings',
        description: 'Exact storage spots and finder identities stay hidden until a claim is verified.',
        href: '#trust',
      },
      {
        title: 'Masked handoff codes',
        description: 'Approved claims issue a one-time desk code so no phone numbers are exchanged.',
        href: '#trust',
      },
      {
        title: 'Offline static fallback',
        description: 'Runs against SQLite locally or gracefully switches to 20 interactive demo items.',
        href: '#workspace',
      },
      {
        title: 'Keyboard & screen-reader ready',
        description: 'High-contrast tokens, clear focus rings, and accessible form controls throughout.',
        href: '#faq',
      },
    ],
  },

  trustSections: [
    {
      id: 'trust',
      eyebrow: 'PRIVACY BY DEFAULT',
      heading: 'Proof of ownership before any contact happens.',
      body: 'Public lost-and-found boards often leak personal phone numbers or let anyone claim an unattended item. Here, every found listing carries a private question set by the finder—such as what is written inside a notebook or on a sticker.',
      bullets: [
        'Finder answers are stored privately and never shown in public feeds.',
        'Wrong guesses are rejected cleanly without revealing the answer.',
        'Approved claims generate a masked handoff code for the campus desk.',
      ],
      imageSrc: null,
      imageAlt: 'Painterly mountain ridge with floating verification status chips',
      variant: 'meadow',
      chips: [
        { label: '✓ Claim #LF-842 Verified', tone: 'primary' },
        { label: '🔒 Phone Numbers Masked', tone: 'accent' },
      ],
    },
    {
      id: 'ranking-trust',
      eyebrow: 'EXPLAINABLE AI RANKING',
      heading: 'See why a match surfaced, down to the percent.',
      body: 'Instead of a black-box score, the ranking pipeline blends 512-dimensional CLIP embeddings with structured pre-filters and time/location decay. You see immediately whether a match came from visual look, color, or proximity.',
      bullets: [
        'Weighted blend: visual similarity, attributes, time, and campus zone.',
        'Broaden or narrow filters anytime without re-uploading your photo.',
        'Works equally well for photo-only, text-only, or hybrid queries.',
      ],
      imageSrc: null,
      imageAlt: 'Painterly coastal horizon with floating ranking breakdown chips',
      variant: 'coast',
      chips: [
        { label: '94% Visual Similarity', tone: 'primary' },
        { label: '91% Library Zone Match', tone: 'accent' },
      ],
    },
  ],

  aiShowcase: {
    eyebrow: 'VISUAL MATCH ASSISTANT',
    heading: 'Plain language in, ranked visual matches out.',
    subheading:
      'Even if you never took a photo of your lost item, describing its wear, color, and stickers is enough to locate it.',
    chatMock: {
      userPrompt:
        '“Left a scratched navy metal water bottle with a small white cat sticker near the Main Library around 3 PM.”',
      assistantReply: 'Top 2 visual matches ranked by CLIP + zone proximity:',
      candidates: [
        { name: 'HydroFlask Navy 24oz', zone: 'Main Library', total: '94%', visual: '96%', location: '92%' },
        { name: 'Slate Steel Thermos', zone: 'Science Block', total: '76%', visual: '81%', location: '62%' },
      ],
    },
    testimonial: {
      quote:
        '“I didn’t have a photo of my laptop sleeve, just a description of the brass zipper and coffee stain. It ranked first out of twenty items in under a second.”',
      author: 'Campus Beta Tester',
      role: 'Undergraduate Library Patron',
      badge: 'Verified Recovery · 42 mins',
    },
  },

  team: {
    eyebrow: 'THE ENGINEERING TEAM',
    heading: 'Built by students who wanted lost-and-found to feel human.',
    subheading:
      'A multidisciplinary student team combining multimodal AI, frontend craft, accessibility, and practical engineering.',
    members: [
      {
        name: 'Souradip Ghosh',
        role: 'Lead Engineer & AI Architect',
        photo: 'team/souradip.jpg',
        photoPosition: '78% 25%',
        bio: '19-year-old student with a Pure Science background and a deep passion for technology, distributed systems, and applied AI. Architected the CLIP vector search engine, blended ranking model, and full-stack system architecture.',
        skills: 'CLIP Embeddings · Multimodal Ranking · Full-Stack',
        github: 'https://github.com/0xSouradip',
        email: 'mailto:ghoshsouradip02@gmail.com',
      },
      {
        name: 'Angshu Sarkar',
        role: 'Frontend Engineer',
        photo: 'team/angshu.jpg',
        photoPosition: 'center 20%',
        bio: 'Computer science student and creative frontend developer. Built modular interactive React components, design token synchronization, visual score breakdown displays, and responsive state handling.',
        skills: 'React · Design Tokens · Visual Scoring HUD',
        github: 'https://github.com/0xSouradip/lost-found-visual-match',
        email: 'mailto:sarkarangshu04@gmail.com',
      },
      {
        name: 'Sneha Mukherjee',
        role: 'Frontend Engineer',
        photo: 'team/sneha.png',
        photoPosition: 'center 15%',
        bio: 'Tech student focusing on modern UI/UX engineering, WCAG accessibility standards, user flow optimization, and intuitive claim & verification security workflows.',
        skills: 'UI/UX Workflows · WCAG Accessibility · Claim Verification',
        github: 'https://github.com/0xSouradip/lost-found-visual-match',
        email: 'mailto:snehamukherjee387@gmail.com',
      },
      {
        name: 'Ambrish Singh',
        role: 'Mechanical Engineering Student',
        photo: 'team/ambrish.jpg',
        photoPosition: 'center 58%',
        bio: 'Mechanical engineering student contributing to the Lost & Found Visual Match team with engineering perspective, product testing, and real-world campus deployment insights.',
        skills: 'Mechanical Engineering · Product Testing · System Design',
        github: 'https://github.com/i0ambrish',
        email: null,
      },
    ],
  },

  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    heading: 'Everything you need to know.',
    items: [
      {
        q: 'How can a text description match a photo without keywords?',
        a: 'Both photos and text descriptions are encoded into the same CLIP vector space. When you type "navy bottle with cat sticker", the embedding sits close to photos of navy bottles with stickers—even if the finder never typed those words.',
      },
      {
        q: 'Do I need to run a backend server to test the website?',
        a: 'No. When hosted statically (such as on GitHub Pages or Vercel), the app automatically switches to an interactive demo mode preloaded with 20 sample items so you can test browsing, reporting, searching, and claiming immediately.',
      },
      {
        q: 'How do I run the full CLIP + SQLite backend locally?',
        a: 'Install dependencies with `npm run install:all`, optionally seed sample items with `npm run seed`, and run `npm run dev`. The Express server handles image uploads, local CLIP inference, and SQLite storage.',
      },
      {
        q: 'Are phone numbers or personal emails shared when someone claims an item?',
        a: 'Never. Public listings hide finder contact details and exact storage locations. Once a claimant answers the finder’s verification question correctly, they receive a masked handoff code for safe pickup.',
      },
      {
        q: 'What happens if someone guesses the verification question wrong?',
        a: 'The claim is rejected without revealing the expected answer, preventing brute-force guessing or social engineering.',
      },
      {
        q: 'Can I customize the colors, copy, and illustrations?',
        a: 'Yes. All editable text, theme colors, team profiles, and image swap-in paths live in a single file: client/src/config/siteConfig.js.',
      },
      {
        q: 'Does the site support dark mode?',
        a: 'Yes. It launches in a calm, warm light theme by default, with an accessible sun/moon toggle in the top navigation bar that persists your preference.',
      },
      {
        q: 'Can this be deployed to Vercel or GitHub Pages?',
        a: 'Yes. The React + Vite frontend in the client/ folder builds into static assets ready for Vercel, Netlify, or GitHub Pages with zero configuration changes.',
      },
    ],
  },

  ctaBanner: {
    eyebrow: 'READY TO TEST IT',
    heading: 'Every lost item deserves a calm path back.',
    supporting:
      'Run a visual search on the live demo dataset or post a found item in under thirty seconds.',
    primaryLabel: 'Open Visual Search',
    primaryHref: '#workspace',
    secondaryLabel: 'View Source on GitHub',
    secondaryHref: 'https://github.com/0xSouradip/lost-found-visual-match',
    imageSrc: null,
  },

  footer: {
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'How it works', href: '#how-it-works' },
          { label: 'Live Workspace', href: '#workspace' },
          { label: 'Visual Ranking', href: '#features' },
          { label: 'Privacy & Handoff', href: '#trust' },
        ],
      },
      {
        title: 'Team',
        links: [
          { label: 'Souradip Ghosh', href: 'https://github.com/0xSouradip' },
          { label: 'Angshu Sarkar', href: '#team' },
          { label: 'Sneha Mukherjee', href: '#team' },
          { label: 'Ambrish Singh', href: 'https://github.com/i0ambrish' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'GitHub Repository', href: 'https://github.com/0xSouradip/lost-found-visual-match' },
          { label: 'Live GitHub Pages', href: 'https://0xsouradip.github.io/lost-found-visual-match/' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
    ],
  },
};
