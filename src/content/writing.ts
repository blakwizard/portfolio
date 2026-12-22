export type Article = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  cover: { src: string; alt: string; aspect: number };
  body: ({ h: string } | { p: string })[];
};

export const articles: Article[] = [
  {
    slug: "what-fashion-designers-taught-me-about-product-design",
    title: "What Fashion Designers Taught Me About Product Design",
    date: "Aug 2026",
    readTime: "5 min read",
    summary:
      "The best products don't ask users to adopt new habits without a compelling reason. They respect existing workflows first, then improve them one thoughtful decision at a time.",
    cover: { src: "/media/writing-fashion.webp", alt: "Tape measure, fabric swatches, scissors and a tablet showing wireframes on a wooden table", aspect: 1288 / 893 },
    body: [
      { p: "Before Cuttoshape, most of my product thinking had been shaped by SaaS. Dashboards, admin panels, workflows built around the assumption that users would learn the software's structure and adapt to it. It's a reasonable assumption in B2B tools where onboarding is expected and users are somewhat captive." },
      { p: "Fashion designers broke that assumption immediately." },
      { h: "They weren't asking for a dashboard" },
      { p: "When I started designing Cuttoshape, I expected the usual discovery process: map the features, prioritize a roadmap, design the information architecture. What I found instead was a group of people who already had a business running — measurements taken a certain way, orders tracked in notebooks or spreadsheets or WhatsApp threads, pricing decisions made on instinct built from years of experience, customer relationships held together by memory and trust." },
      { p: "None of that was broken. It was just unsupported." },
      { p: "So the real question was never \"what features does a fashion business management tool need?\" It was \"how does this business actually run today, and where exactly does it strain?\" That's a completely different design brief. One assumes you're building the container people will pour their work into. The other assumes the work already has a shape, and your job is to stop getting in its way." },
      { h: "Observation before invention" },
      { p: "The turning point for me was spending real time on workflow mapping — not asking designers what they wanted a tool to do, but watching how measurements, orders, pricing, and customer relationships actually connected to each other in practice." },
      { p: "A measurement isn't just a number. It's tied to a specific customer, a specific style, sometimes a specific event they're dressing for. An order isn't a line item — it's a promise with a delivery date attached, often negotiated informally and remembered rather than recorded. Pricing isn't a fixed number in a table; it flexes based on fabric, relationship, and negotiation. These things were already connected in the designer's head. My job wasn't to invent that structure. It was to make the existing structure legible to software without flattening it." },
      { p: "That's a subtle but important distinction from most SaaS design, where you're often building the categories users will think in. Here, the categories already existed. Getting them wrong wasn't a matter of poor taxonomy — it was a matter of disrespecting how someone had already learned to run their business successfully, sometimes for years, before software ever entered the picture." },
      { h: "Respect the workflow, then improve it" },
      { p: "This led me to a point of view I now carry into every product decision: the best products don't ask users to adopt new habits without a compelling reason." },
      { p: "That sounds almost too obvious to state, but it's violated constantly. New tools show up asking users to re-enter data they already had somewhere else, to learn a new mental model for something they'd already solved for themselves, to change their process because the software's architecture made that the easier build. Every one of those asks has a cost, and that cost is paid by someone who was already busy running a business." },
      { p: "The alternative isn't to avoid improving anything — it's to sequence the improvement correctly. Respect the existing workflow first. Understand why it works the way it does, including the parts that look inefficient from the outside but exist for a real reason. Only then start improving it, one thoughtful decision at a time, rather than replacing the whole shape of the work in one release." },
      { p: "For Cuttoshape, that meant things like: keeping the language and structure of an order close to how designers already described one to a customer, rather than forcing it into generic e-commerce terminology. It meant letting pricing stay flexible rather than forcing a rigid price list a designer would resent working around. Small decisions, individually unremarkable, but each one a choice to bend toward the existing workflow instead of asking the workflow to bend toward the software." },
      { h: "Why this generalizes past fashion" },
      { p: "I don't think this lesson is specific to fashion, or even to SaaS. It's a pattern I now watch for in every domain: the people using a product were doing the work before the product existed, and they'll keep doing versions of that work regardless of what you build. The question is whether your product becomes part of the way they already move, or a separate system they have to maintain alongside their real process." },
      { p: "Designers spend a lot of energy imagining ideal workflows from scratch. Fashion designers taught me to spend that energy differently — observing the workflow that already exists, understanding why it's shaped the way it is, and finding the smallest, most respectful points of leverage to make it better." },
      { p: "That's a slower way to design. It's also the only way I trust anymore." },
    ],
  },
];
