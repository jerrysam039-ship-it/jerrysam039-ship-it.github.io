export const articles = [
  {
    slug: 'building-connected-web-systems',
    title: 'Building Connected Web Systems Like Network Infrastructure',
    description:
      'How Cyril Sham J applies network engineering principles—layering, routing, latency budgets, and topology—to modern React, WebGL, and GSAP web experiences.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readingTime: '4 min read',
    category: 'ARCHITECTURE / SYSTEMS',
    author: 'Cyril Sham J',
    sections: [
      {
        heading: 'Why Websites Break When Treated as Isolated Pages',
        paragraphs: [
          'Most websites are assembled as disconnected templates: a hero section dropped above a card grid, a modal bolted onto a gallery, and a third-party script appended at the end. When traffic grows or interaction becomes richer, those seams show up as layout shifts, dropped frames, and brittle navigation.',
          'Studying network engineering alongside computer science at Loyola College of Arts and Science, Mettala changed how I approach frontend engineering. In a network, you never design a router or switch in isolation—you design an end-to-end path where every hop has a clear responsibility, predictable latency, and a fallback when a link degrades.'
        ]
      },
      {
        heading: 'Designing With Layers and Latency Budgets',
        paragraphs: [
          'When I architect a web platform such as Annu Domain Exports, AET Salem, or Loyola Media Hub, I separate the experience into explicit layers: semantic HTML and structured data at the foundation, responsive layout and typography next, and interactive WebGL or GSAP motion as a progressive enhancement layer on top.',
          'This layered model directly protects Core Web Vitals. Search engines and assistive technologies receive complete, readable HTML immediately without waiting for JavaScript hydration, while heavy 3D shaders and Three.js scenes load asynchronously so Largest Contentful Paint stays fast and Interaction to Next Paint stays responsive.'
        ]
      },
      {
        heading: 'Motion as Topology, Not Decoration',
        paragraphs: [
          'Cinematic motion only works when it communicates spatial relationships. Using Lenis smooth scrolling synchronized with GSAP ScrollTrigger allows sections to transition like connected nodes in a topology—guiding attention from identity to architecture, projects, and contact without disorienting the visitor.',
          'At the same time, respecting prefers-reduced-motion is non-negotiable. Just as a resilient network gracefully falls back to a lower-bandwidth route under congestion, a well-engineered interface must remain crisp, legible, and navigable when motion is reduced or JavaScript is unavailable.'
        ]
      },
      {
        heading: 'Closing Thoughts',
        paragraphs: [
          'Whether configuring VLANs and routing tables or building React and Three.js interfaces, the goal is the same: clarity of flow, reliability under load, and purposeful connections between every part of the system.'
        ]
      }
    ]
  }
];
