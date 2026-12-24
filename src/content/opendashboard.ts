import type { CaseStudy } from "./types";

/** Lossless exports from Figma at 1x, 2x and 3x of the 920px media width. */
const shot = (name: string) => ({
  src: `/media/od-${name}-1840.webp`,
  srcSet: [920, 1840, 2760].map((w) => `/media/od-${name}-${w}.webp ${w}w`).join(", "),
});

const wide = 960 / 560;
const screen = 960 / 683;

export const opendashboard: CaseStudy = {
  slug: "opendashboard",
  title: "Opendashboard",
  eyebrow: "Client work · 2025",
  pitch: "Adding AI to a live workspace without making it feel like a second product.",
  meta: { role: "Product designer", timeline: "May to Jul 2025", type: "Client project, web and mobile" },
  live: "https://opendashboard.app/auth/sign-in",
  liveLabel: "Sign-in page",
  liveCta: "Open the sign-in page",
  hero: { ...shot("hero"), alt: "A Catchup session with sources on the left, a summary in the middle and a podcast episode playing on the right", aspect: wide },
  endLabel: "See the product",
  tryIt: "Opendashboard needs an account, so the link opens its sign-in page. The names and content in the screens above are sample data.",
  next: { title: "Price History Tracker", slug: "price-history-tracker" },
  sections: [
    {
      id: "overview",
      nav: "Overview",
      eyebrow: "Overview",
      blocks: [
        { t: "p", text: "Opendashboard is a workspace that keeps pages, databases, notes, email and workflows in one place. The product was already live when I joined. The client wanted an AI assistant, a mobile version and a set of new features." },
        { t: "p", muted: true, text: "I worked on 11 modules in two months, designed them in Figma and walked the developers through every flow." },
      ],
    },
    {
      id: "start",
      nav: "Where it started",
      eyebrow: "Where it started",
      title: "Strong references, and no design file",
      blocks: [
        { t: "p", text: "The brief was a list of features, with screenshots of products the client liked. ChatGPT for long research tasks. NotebookLM for turning documents into a podcast. Notion for choosing sources." },
        { t: "p", text: "The product itself had no Figma file. It was built with shadcn/ui, and the only record of how a screen was put together was the code. It also wasn’t responsive, so there was no mobile version to learn from." },
        { t: "principle", text: "Every new feature had a strong reference from somewhere else. My job was to make them all belong here." },
      ],
    },
    {
      id: "decisions",
      nav: "Key decisions",
      eyebrow: "Key decisions",
      blocks: [
        {
          t: "decisions",
          items: [
            {
              title: "Rebuild what exists before adding to it",
              context: "Developers had components in code. I had nothing to design with. The client had chosen shadcn/ui to keep the product simple.",
              decision: "I rebuilt those components in Figma first, then designed every new feature from the same set.",
              tradeoff: "I gave up the chance to introduce a new look. The new screens are as plain as the old ones.",
              principle: "A new feature should look like it was always there.",
              media: [{ ...shot("system"), alt: "Colour, type and spacing sheets from the Figma file", aspect: 3840 / 2120, caption: "Colour, type and spacing, from the product’s first Figma file" }],
            },
            {
              title: "Make the assistant part of the workspace",
              context: "The client’s reference for Catchup was NotebookLM. You add sources, and the AI turns them into a podcast you can question. I had never used it, so I learned how it worked first. My early layouts worked on their own but looked like a separate app inside this one.",
              decision: "I kept the three-column layout people may know from NotebookLM: sources, chat and studio. Everything inside it uses Opendashboard’s own components. Chats and Catchup sit behind one Assistant link, as two tabs.",
              tradeoff: "Three columns need room, so the workspace menu folds away while a session is open.",
              principle: "Borrow the layout people know. Keep the product they’re in.",
              media: [
                { ...shot("tabs"), alt: "The Assistant page inside the workspace, with Chats and Catchup as two tabs", aspect: screen, caption: "Chats and Catchup, behind one Assistant link" },
                { ...shot("session"), alt: "A new Catchup session with sources, chat and studio in three columns", aspect: wide, caption: "Inside a session: sources, chat and studio" },
              ],
            },
            {
              title: "Keep the audio playing",
              context: "An episode can run for almost 20 minutes. Leaving the page would have meant losing your place. The client left it to me to work out how people could keep listening while they worked.",
              decision: "I came up with a small player that follows you across the workspace. It shows the title, the progress, pause and close, and stays until you close it. I presented the idea and the client liked it.",
              tradeoff: "It covers a corner of every page while it plays.",
              principle: "Listening should fit around the work.",
              media: [{ ...shot("player"), alt: "The email settings page with a small player in the bottom corner, still playing a Catchup episode", aspect: screen, caption: "The episode keeps playing while you work in Settings" }],
            },
            {
              title: "Turn tables into cards on mobile",
              context: "Most of the product is tables. On a phone, a table scrolls sideways and hides most of each row.",
              decision: "On mobile, each row becomes a card. A note shows its title, summary, database, author and last edit without scrolling sideways.",
              tradeoff: "You see fewer records at once, and comparing one column across many rows is harder.",
              principle: "On a small screen, one readable record beats ten cut-off ones.",
              media: [{ ...shot("notes"), alt: "The same two notes shown as table rows on desktop and as cards on mobile", aspect: 960 / 607, caption: "The same notes, on desktop and on mobile" }],
            },
          ],
        },
      ],
    },
    {
      id: "features",
      nav: "Features",
      eyebrow: "Features",
      blocks: [
        {
          t: "features",
          items: [
            {
              title: "Chat with your team in the room",
              text: "Mention a teammate or the assistant in the same conversation, and choose which sources and tools the AI can use.",
              media: { ...shot("chat"), alt: "Typing @ in a chat opens a list with the AI assistant and the four people in it", aspect: screen },
            },
            {
              title: "Job",
              text: "For longer research. The summary, the steps the AI took and the sources it read sit in three tabs, so you can check the work and stop it at any point.",
              media: { ...shot("job"), alt: "The Executions tab of a job, listing each search and each page the AI read", aspect: screen },
            },
            {
              title: "Talk to the podcast",
              text: "Interactive mode lets you ask the AI hosts a question out loud.",
              media: { ...shot("talk"), alt: "Interactive mode, with the episode’s waveform and a Stop speaking button", aspect: wide },
            },
            {
              title: "Publish it",
              text: "Choose which episodes are public and which stay private, then share them on one page.",
              media: { ...shot("publish"), alt: "The Publish Studio window, with a public or private switch for each episode", aspect: wide },
            },
            {
              title: "Go live",
              text: "Host a session that guests can join from a link, even without an account. They can listen, chat and raise a hand to speak.",
              media: { ...shot("live"), alt: "A live session seen by a guest, with the host and nine guests listed", aspect: 960 / 613 },
            },
            {
              title: "Email sequences",
              text: "Turn one email into a campaign, add follow-ups, and set how long to wait between them.",
              media: { ...shot("email"), alt: "Three scheduled emails in a column, with a one-day wait and a three-day wait between them", aspect: screen },
            },
            { title: "Search", text: "Everything in the workspace, with a tab for each type of content." },
            { title: "Lead generation", text: "Find people and companies, filter them, and save the search." },
            { title: "Social media", text: "Plan posts for every connected account on one calendar." },
            { title: "Integrations", text: "Connect tools like Gmail and Google Drive from one page." },
          ],
        },
      ],
    },
    {
      id: "handoff",
      nav: "Handoff",
      eyebrow: "Handoff",
      blocks: [
        { t: "p", text: "A Figma file alone would have left the developers to work out how 11 modules connect. I walked them through each flow, explained why it worked that way, and asked them to challenge anything that was technically wrong or could be better. They told me it made the build easier." },
        { t: "p", text: "In those talks, the plan was to use the same mobile patterns for the features that existed before I joined. It was a one-time contract and my part ended at handoff, so I can’t say how that turned out. I don’t have usage numbers either." },
        { t: "principle", text: "A handoff works when people can disagree with it." },
      ],
    },
    {
      id: "takeaways",
      nav: "Takeaways",
      eyebrow: "Key takeaways",
      blocks: [
        {
          t: "takeaways",
          items: [
            { title: "Start from what’s already built.", text: "Rebuilding the components first is what let 11 modules look like one product." },
            { title: "A reference is a starting point.", text: "NotebookLM gave me the layout. The player came from asking what happens when you leave the page." },
            { title: "Save the versions you replace.", text: "I worked over the same screens after each round of feedback. I can explain why the early layouts failed, but I can’t show them." },
          ],
        },
      ],
    },
  ],
};
