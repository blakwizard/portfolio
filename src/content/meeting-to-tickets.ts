import type { CaseStudy } from "./types";

export const meetingToTickets: CaseStudy = {
  slug: "meeting-to-tickets",
  title: "Meeting to Tickets",
  eyebrow: "Exploration · Dec 2026",
  pitch: "An AI review board that turns client calls into decisions and tickets, and asks before it guesses.",
  meta: { role: "Concept, design, front-end", timeline: "2 weeks · Dec 2026", type: "Self-initiated" },
  live: "https://meeting-to-tickets.vercel.app",
  github: "https://github.com/blakwizard/meeting-to-tickets",
  hero: { src: "/media/mtt-hero-poster.webp", video: "/media/mtt-hero.mp4", alt: "The agent reads the call, then a date conflict is resolved by splitting it into two deliverables", aspect: 16 / 10 },
  tryIt: "Everything above works in the live demo. Start from Meetings, or go straight to the Harvest call.",
  next: { title: "NairaLenz", slug: "nairalenz" },
  sections: [
    {
      id: "overview",
      nav: "Overview",
      eyebrow: "Overview",
      title: "What it does",
      blocks: [
        {
          t: "p",
          text: "Meeting to Tickets reads a client call and drafts what came out of it: decisions, action items and things the client still owes. It sorts them, links each one to the moment it was said, and flags the parts it can’t be sure about.",
        },
        { t: "p", muted: true, text: "I designed 17 screens around those uncertain moments and built the core flow in code, so it can be clicked through with sample data." },
      ],
    },
    {
      id: "problem",
      nav: "The problem",
      eyebrow: "The problem",
      title: "Summaries miss the part that matters",
      blocks: [
        {
          t: "p",
          text: "I’ve worked from Loom transcripts on agency projects and from Gemini notes at my day job. The summaries were fine. The problems came from what they missed: a deadline said two different ways, a client request that was really new work, a task nobody actually took.",
        },
        { t: "p", text: "The people who paid for it were the ones who weren’t on the call. They got a ticket without the reason behind it." },
        { t: "p", muted: true, text: "The problem is real. The product, the agency and the people in it are fictional." },
      ],
    },
    {
      id: "who",
      nav: "Who it’s for",
      eyebrow: "Who it’s for",
      title: "Four people, one call",
      blocks: [
        {
          t: "personas",
          items: [
            { name: "Tolu Adeyemi", role: "Account lead", line: "Runs 6–8 client calls a week and writes the tickets after.", question: "“Did they hear me say the launch might slip?”" },
            { name: "Ife Nwosu", role: "Junior designer", line: "Wasn’t on the call. Picks up the work days later.", question: "“Can I send this without reading the transcript again?”" },
            { name: "Dami Okafor", role: "Dev lead", line: "Needs a clear spec and hates surprises.", question: "“Why are we changing this copy, and in what tone?”" },
            { name: "Rachel Mensah", role: "Client, Harvest", line: "Only sees the recap email.", question: "“Is this blocked, and on whom?”" },
          ],
        },
      ],
    },
    {
      id: "solution",
      nav: "The solution",
      eyebrow: "The solution",
      title: "Draft what’s clear. Ask about the rest.",
      blocks: [
        {
          t: "p",
          text: "The agent drafts everything it’s confident about and stops at the rest. Every item links to the exact moment in the call. Nothing flagged reaches the client or Linear until a person decides.",
        },
      ],
    },
    {
      id: "flow",
      nav: "User flow",
      eyebrow: "User flow",
      title: "Every path through a call",
      blocks: [
        {
          t: "flow",
          lanes: [
            { title: "Add meeting", steps: "Link, recording or transcript → client clear? → matched, or pick a client or mark internal" },
            { title: "Agent reads it", steps: "Read and extract → readable? → results as they arrive, or ask for a transcript" },
            { title: "Review board", steps: "Decisions, actions and flags → needs attention? → resolve with evidence → ready to approve" },
            { title: "Approve", steps: "Risky item? → approve safe items in bulk, or one by one" },
            { title: "Send and share", steps: "Send tickets to the tracker → sent? → client recap and team handoff, or keep tickets and retry" },
          ],
        },
      ],
    },
    {
      id: "features",
      nav: "Features",
      eyebrow: "Features",
      title: "From a call to sent tickets",
      blocks: [
        {
          t: "features",
          items: [
            {
              title: "Resolve a flag",
              text: "The agent shows its read, cites the moments it used, and suggests a way forward. One click to accept, a real alternative, and undo.",
              media: { src: "/media/mtt-flag-poster.webp", video: "/media/mtt-flag.mp4", alt: "Opening the date conflict and splitting it into two deliverables", aspect: 16 / 10 },
            },
            {
              title: "Scope check",
              text: "A new request is checked against the signed SOW before it becomes work.",
              media: { src: "/media/mtt-scope-poster.webp", video: "/media/mtt-scope.mp4", alt: "Scope flag checked against the SOW, then a change request is drafted", aspect: 16 / 10 },
            },
            {
              title: "Send to Linear",
              text: "Items land in the right project, with a 30-second undo. Flagged items stay behind until someone decides.",
              media: { src: "/media/mtt-send-poster.webp", video: "/media/mtt-send.mp4", alt: "Sending 7 items to Linear and the rows turning into ticket IDs", aspect: 16 / 10 },
            },
            { title: "Review, with the hard parts first", text: "Decisions, action items and what the client owes are sorted for you. A date conflict, a missing owner and a possible scope change are pulled to the top." },
            { title: "Add a meeting", text: "Paste a Loom, Zoom or Meet link, a transcript, or a file. The client is matched from what you paste. Existing AI notes are checked against the call, not trusted." },
            { title: "Jump to the moment", text: "Every claim opens the transcript at the line it came from." },
            { title: "Client recap", text: "A draft email in the client’s tone. Anything still flagged stays out." },
            { title: "Team handoff", text: "One brief per person, with ten seconds of the client in their own words." },
            { title: "Light and dark, search and the workspace", text: "Both themes come from the same tokens as the Figma file. Search, the sidebar and the client pages work too." },
          ],
        },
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
            { title: "Uncertainty is the product.", text: "What the tool does when it isn’t sure mattered more than how well it summarises." },
            { title: "Design for the person who wasn’t there.", text: "Clips, briefs and links to the moment all came from asking what Ife would need." },
            { title: "Build it to find the gaps.", text: "Code showed details Figma hid, like how a resolved flag should look once it’s undone." },
          ],
        },
      ],
    },
  ],
};
