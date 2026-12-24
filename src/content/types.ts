export type Media = {
  src: string;
  alt: string;
  /** sharper versions for bigger or denser screens; the browser picks one */
  srcSet?: string;
  /** looping MP4; src is then the poster */
  video?: string;
  /** width / height of the visible crop */
  aspect?: number;
  /** CSS object-position, e.g. "50% 45%" */
  position?: string;
  caption?: string;
};

export type Decision = {
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
  principle: string;
  /** when any decision has screens, they all show open, with the screens under the text */
  media?: Media[];
};

export type Block =
  | { t: "p"; text: string; muted?: boolean }
  | { t: "principle"; text: string }
  | { t: "list"; items: { title: string; text: string }[] }
  | { t: "media"; media: Media }
  | { t: "personas"; items: { name: string; role: string; line: string; question: string }[] }
  | { t: "flow"; lanes: { title: string; steps: string }[] }
  | { t: "decisions"; items: Decision[] }
  | { t: "features"; items: { title: string; text: string; media?: Media }[] }
  | { t: "takeaways"; items: { title: string; text?: string }[] };

export type Section = { id: string; nav: string; eyebrow: string; title?: string; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  pitch: string;
  meta: { role: string; timeline: string; type: string };
  live: string;
  /** link text when the project isn't a demo, e.g. a store listing */
  liveLabel?: string;
  liveCta?: string;
  /** left out for client work */
  github?: string;
  hero: Media;
  sections: Section[];
  /** heading of the last block, "Try it" by default */
  endLabel?: string;
  tryIt: string;
  next?: { title: string; slug: string };
};
