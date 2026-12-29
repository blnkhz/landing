// All copy for the page lives here, so edits don't mean touching components.
import Out from './components/ExternalLink'

// Sections that can be switched off without deleting them.
export const sections = {
  experience: false,
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/blnkhz/',
  studio: 'https://latestagehumanism.com',
  losien: 'https://losien.to',
  losien_features: 'https://losien.to/features',
  plotter: 'https://blnkhz.github.io/plotter-tools',
  briking: 'https://brik.ing',
  plotka: 'https://plotka.app',
  puff: 'https://puff.blnkhz.me',
  glittor: 'https://glittor.blnkhz.me/',
  glittor_text: 'https://glittor.blnkhz.me/glitter-text/',
  glittor_blinkies: 'https://glittor.blnkhz.me/blinkie-maker/',
  briking_ios:
    'https://apps.apple.com/us/app/brik-ing-brick-breaker/id6835135466',
  defy: 'https://defyallchallenges.com',
  lowpoly: 'https://lowpolyescapes.blnkhz.me/world?env=hub',
}

// `kind` sits in the left column; `links` are extra links after the summary.
// `press` (optional) is a list of { outlet, lang, title, href } shown under the project;
// lang is the headline's language, for screen readers.
// `image` (optional) sits to the right of the summary; `still` replaces it for reduced motion.
export const projects = [
  {
    name: 'losien.to',
    href: links.losien,
    kind: 'web + iOS · at latestagehumanism.com',
    summary:
      "somewhere along the way, social media stopped being somewhere I wanted to spend time. between the clickbait, rage bait, endless ads, and increasingly manufactured personas, I mostly checked out and haven't posted in three years. but I still miss the internet as a place for honest thoughts, odd observations, and glimpses into other people's lives, so I built my humble version of it. losien.to is an honest corner of the internet for thoughts that don't have anywhere else to go, from unsent letters and 2 a.m. realizations to everything you'd never put on LinkedIn. pin notes to physical locations, browse a map of what strangers are feeling, toss disappearing thoughts into the void, or start a local bulletin board. you can be a little weird here. no influencers, follower counts, algorithms, ads, or scraping posts to train AI. it's free to use (funded by stickers, merch, and optional tips later on), and nobody can pay for extra reach or boost their spot on the map. beta available as a web app with the waitlist open now; iOS app coming early 2027.",
    links: [{ label: 'take a look', href: links.losien_features }],
  },
  {
    name: 'brik.ing',
    href: links.briking,
    kind: 'game · web + iOS',
    // isNew: 'now on iOS',
    summary:
      "a brick breaking game with unconventional play modes. very annoying at times, mostly on purpose. best enjoyed on a work computer, with a meeting in the background that could have been an email. doodle, word games, minesweeper, secret messages, eCards, github contribution graph, infinite play, you name it. you can embed your custom levels on your site as well. started as a bad UI battle with the bad keyboard mode and grew quite a bit since. I wanted to play this on a phone too, outside of a browser, so I just released an iOS port as well. it's also free and has no ads.",
    links: [{ label: 'app store', href: links.briking_ios }],
  },
  {
    name: 'Plotka',
    href: links.plotka,
    kind: 'electron desktop app · macOS · Windows',
    summary:
      'I wanted a single app to take over my usual 3-app doodle-to-plot workflow and finally ditch a bloated and expensive Adobe subscription. along the way, I added other features I was missing from existing plotter apps; customizable moiré patterns, single-outline hershey text, parallel pen gothic/textura fonts and a maze generator from any svg outline or in-app doodle. probably my most vibe-coded project to date, but this one is meant to be a means to creativity, not an end.',
  },
  {
    name: 'puff',
    href: links.puff,
    kind: 'creative tool · web · three.js',
    summary:
      "another tool that's meant to replace a workflow, this time from doodle to 3D-like ASCII animation. it used to take Illustrator to smooth and inflate the doodle, then Blender for the ASCII shader. this one does both in the browser, and works with text, SVGs and 3D models too. I went a little overboard with the settings, so there's also a surprise me button. it exports GIFs, videos, embeds and a script that plays in your terminal.",
    image: {
      src: '/images/puff.gif',
      still: '/images/puff-still.png',
      width: 960,
      height: 540,
      alt: 'two spiky, balloon-like shapes made of ASCII characters, slowly turning from side to side',
    },
  },
  {
    name: 'glittor',
    href: links.glittor,
    kind: 'creative tool · web · WebGL',
    summary:
      "I needed a simple GIF tool with no sign-up, no watermark and no subscription. it turns photos into glitter GIF stickers, for anyone who misses the sparkly part of the old internet. you outline the subject by hand (no AI cutouts), pick a finish, then make it spin, wiggle or peel. finishes go from tastefully shiny to way too much glitter, and you can hide a message on the back. there's also a text version with word art, and a blinkie maker for messages that fit in 150 pixels. your photos never leave your browser. here's cat #2 sleeping (and, unbeknownst to him, modeling for losien.to glitter stickers) while getting turned into a glitter sticker.",
    image: {
      src: '/images/glittor.gif',
      still: '/images/glittor-still.png',
      width: 428,
      height: 480,
      alt: 'a sleepy tabby cat covered in losien.to stickers, cut out as a sticker with a glitter border, gently swaying',
    },
  },
]

export const funProjects = [
  {
    name: 'defyallchallenges.com',
    href: links.defy,
    kind: 'scrollytelling · three.js',
    summary:
      "the (actually true) story of how a ~3-trillion-dollar company mass produced merch for my website (almost two decades ago); I collect t-shirts from the not-so-bad old days of tech and found a 2008 Microsoft Visual Studio one for $3. unbelievable deal, bought it instantly. it had a domain on the back that wouldn't load anything and was surprisingly still available, so I made another purchase shortly after. I built a three.js scrollytelling site, posted it on Hacker News and the internet liked it waaaay more than I expected.",
    links: [
      {
        label: '#1 on Show HN, #13 on the Hacker News front page',
        href: 'https://news.ycombinator.com/item?id=50799160',
      },
    ],
    press: [
      {
        outlet: 'GIGAZINE · JP 🇯🇵',
        lang: 'ja',
        title:
          '500円のテック系TシャツにプリントされたMicrosoftの期限切れドメインを登録して復活させた体験談',
        href: 'https://gigazine.net/news/20261209-microsoft-2007-campaign-url-revived/',
      },
      {
        outlet: 't3n · DE 🇩🇪',
        lang: 'de',
        title: 'Alte Microsoft-Webseite von Entwicklerin registriert',
        href: 'https://t3n.de/news/alte-microsoft-webseite-von-entwicklerin-registriert-1777940/',
      },
      {
        outlet: 'Root.cz · CZ 🇨🇿',
        lang: 'cs',
        title: 'Softwarová sklizeň (9. 12. 2026)',
        href: 'https://www.root.cz/clanky/softwarova-sklizen-9-12-2026/',
      },
      {
        outlet: 'GeekNews · KR 🇰🇷',
        lang: 'ko',
        title: '$3 티셔츠에서 발견한 죽은 Microsoft URL을 등록했습니다',
        href: 'https://news.hada.io/topic?id=38585',
      },
    ],
  },
  {
    name: 'low poly escapes',
    href: links.lowpoly,
    kind: 'WebXR · three.js · Apple Vision Pro',
    summary:
      "I'm a curious early adopter and got the Apple goggles on release week back in 2024. I love the built in immersive environments but couldn't resist building my own, so I made ~15 of them. one of them is the abyss, an environment in which you keep falling. others include jungles, deserts, beaches and outer space. if you're on a computer, the controls also work with a keyboard and dragging + tapping if you're on a phone.",
  },
]

export const about = {
  heading: 'XP',
  lede: "Seven years of building things for the web. I gravitate towards user interfaces, design systems, and accessibility, but I'm just as comfortable working on the API that makes it all happen.",
  body: (
    <>
      I've built inside the microservice maze of a big blue cloud provider and
      been one of the first engineers at an early-stage startup. I also used to
      mentor developer candidates, back in the pre-covid era when bootcamps
      weren't frowned upon yet. currently, I'm building an honest, unoptimized
      place on the internet.
    </>
  ),
  facts: [
    [
      'now',
      <>
        <Out href={links.studio}>latestagehumanism.com</Out>, building{' '}
        <Out href={links.losien}>losien.to</Out>
      </>,
    ],
    ['based', 'Los Angeles, CA'],
    ['speaks', 'English, Hungarian & (some) Spanish'],
  ],
}

export const jobs = [
  {
    when: '2025 – now',
    current: true,
    company: 'latestagehumanism.com',
    href: links.studio,
    role: 'Software engineer · Los Angeles',
    summary: (
      <>
        Building <Out href={links.losien}>losien.to</Out>, a place to leave a
        thought where you&apos;re standing. No feed, no followers, no algorithm.
      </>
    ),
  },
  {
    when: '2023 – 2025',
    company: 'Startups',
    role: 'Full stack software engineer',
    summary:
      'One of the first engineers on a marketing product with POS integration. Set up the front-end architecture and was a key contributor to its design system.',
  },
  {
    when: '2019 – 2023',
    company: 'Big blue cloud provider',
    role: 'Full stack software engineer',
    summary:
      'Internal tools and client-facing apps across a sprawling microservice ecosystem, with a focus on accessibility, internationalisation and the internal design system.',
  },
  {
    when: '2018 – 2019',
    company: 'Coding bootcamp',
    role: 'Software developer mentor · Budapest',
    summary:
      "Mentored 60+ students through Hungary's first coding bootcamp, from zero to their first developer job.",
  },
]

export const toolkit = [
  [
    'build',
    [
      'React',
      'React Native',
      'TypeScript',
      'Next.js',
      'Node.js',
      'Python',
      'GraphQL',
      'Playwright',
    ],
  ],
  [
    'craft',
    [
      'Design systems',
      'Accessibility',
      'Motion',
      'Three.js / WebGL',
      'Core Web Vitals',
      'Figma',
    ],
  ],
  ['ai', ['Agentic coding', 'Claude Code', 'Cursor', 'MCP', 'LLM APIs']],
]

export const hobbies = [
  { label: '3D modeling' },
  { label: 'Illustration' },
  { label: 'Pen plotting', href: links.plotka },
  { label: 'Lino printing' },
  { label: 'Creative coding' },
]

export const hobbiesNote = '(probably) always making something.'
