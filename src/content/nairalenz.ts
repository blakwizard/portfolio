import type { CaseStudy } from "./types";

export const nairalenz: CaseStudy = {
  slug: "nairalenz",
  title: "NairaLenz",
  eyebrow: "Exploration · Dec 2026",
  pitch: "Upload a Nigerian bank statement. Answer a few questions. See where your naira really went.",
  meta: { role: "Product design, front-end build", timeline: "1 week · Dec 2026", type: "Self-initiated" },
  live: "https://nairalenz.vercel.app",
  github: "https://github.com/blakwizard/nairalenz",
  hero: { src: "/media/nl-flow-poster.webp", video: "/media/nl-flow.mp4", alt: "Trying a demo statement: unlock with the password, read every line, then the statement is deleted", aspect: 16 / 10 },
  tryIt: "Everything above works in the live demo, on two made-up statements. Nothing real is uploaded.",
  next: { title: "Meeting to Tickets", slug: "meeting-to-tickets" },
  sections: [
    {
      id: "overview",
      nav: "Overview",
      eyebrow: "Overview",
      blocks: [
        {
          t: "p",
          text: "NairaLenz reads a bank statement, cleans up every line, and asks you about the ones it can’t read. Then it shows you the real picture: what actually came in and went out once your own transfers are taken out, who you pay, and the small charges you never noticed.",
        },
        {
          t: "p",
          muted: true,
          text: "I designed 30+ screens and states in Figma, then built a working demo in Next.js. It runs on two made-up statements, so anyone can click through the whole flow.",
        },
      ],
    },
    {
      id: "problem",
      nav: "The problem",
      eyebrow: "The problem",
      blocks: [
        {
          t: "p",
          text: "A while ago, there was a trend online. Everyone was downloading their OPay statement and looking at how much had come in and gone out. A friend of mine did the same. The totals were huge, far more money than she felt she’d ever had.",
        },
        {
          t: "p",
          text: "She’s a data analyst, so she went through it line by line. A large part of that money was her own, moving between her accounts. It went out of one bank, into another, and sometimes back again. Every move counted as money in on one statement and money out on the other.",
        },
        {
          t: "p",
          text: "That conversation was one of the sparks for NairaLenz. Four things get in the way:",
        },
        {
          t: "list",
          items: [
            { title: "Your own money looks like income and spending.", text: "Most people I know use two or three accounts. Every transfer between them inflates both totals." },
            { title: "Small charges hide in plain sight.", text: "Stamp duty, SMS alerts and transfer fees come in amounts like ₦50 and ₦10.75. Nobody adds them up." },
            { title: "The lines are unreadable, and most money goes to people.", text: "A rent payment shows up as NIP/GTB/CHIDI EZE NWANKWO/TRF TO CHIDI/0712. No app can guess what a transfer to a person was for." },
            { title: "The file feels risky to share.", text: "Statements arrive as password-locked PDFs carrying your full account history. Handing that to a new app is a big ask." },
          ],
        },
        { t: "p", muted: true, text: "The problem is real. The people and the statements in this demo are fictional." },
        { t: "principle", text: "A bank statement shows money in and money out. It doesn’t show how much of it was real." },
      ],
    },
    {
      id: "who",
      nav: "Who it’s for",
      eyebrow: "Who it’s for",
      blocks: [
        {
          t: "personas",
          items: [
            {
              name: "Tobi Adeleke, 29",
              role: "Salary earner in Lagos (hypothetical)",
              line: "Paid on the 25th, broke by the 20th. Sends money to her landlord, her mum, a weekly thrift group and a few friends. Banks with GTBank and uses Kuda as a second account.",
              question: "“Where did my money go?”",
            },
          ],
        },
        { t: "p", muted: true, text: "To trust it, she needs proof that it read everything, and proof that her statement is gone." },
      ],
    },
    {
      id: "solution",
      nav: "The solution",
      eyebrow: "The solution",
      title: "Take out what isn’t real. Sort what’s clear. Ask about the rest. Then delete the file.",
      blocks: [
        {
          t: "p",
          text: "NairaLenz first finds the money that only moved between your own accounts and leaves it out of the totals, with the reason shown. Then it sorts the lines it is sure about: bank charges, airtime, POS withdrawals and food. For transfers to people, it asks you. Each question is grouped by person and pattern, so one tap labels every payment in that group.",
        },
      ],
    },
    {
      id: "flow",
      nav: "User flow",
      eyebrow: "User flow",
      title: "From a locked PDF to a clear picture",
      blocks: [
        {
          t: "flow",
          lanes: [
            { title: "Trust", steps: "Intro → privacy promise → upload → locked? → unlock with the bank’s password" },
            { title: "Read", steps: "Read the pages → balances add up? → pass, or a page is missing → statement deleted" },
            { title: "Clarify", steps: "First read → is this your own account? → questions, biggest money first → all clear" },
            { title: "Understand", steps: "Money Pulse → category → payment → change it, and the Pulse updates" },
            { title: "Keep", steps: "Export PDF or CSV → save labels with a code → next statement starts with your labels" },
          ],
        },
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
              title: "Count real money only",
              context:
                "The day after every payday, Tobi sends ₦60,000 from her GTBank account to her own Kuda account. She also received ₦150,000 from Emeka and passed it to Samuel the next day. On the statement, all of it looks like spending. Add one reversed transfer, and ₦350,000 over three months makes her look richer and more wasteful than she is.",
              decision:
                "The first read asks “Is this your own account?” when it sees her own name at Kuda. Once she confirms, those transfers and the money she passed on leave the totals. They still appear on the Money Pulse in their own “Left out” row, each with its reason.",
              tradeoff: "One extra question before the insights, and one more row on the main screen.",
              principle: "The real number is smaller than the statement says, and the app should say why.",
            },
            {
              title: "Show the deletion, don’t just promise it",
              context: "Every finance app says it takes privacy seriously. Users have no way to check that line.",
              decision:
                "Deletion is a visible step in the reading progress. The last step reads “Statement deleted · 14:27 · nothing kept”, and the privacy promise comes before the upload screen.",
              tradeoff: "An extra screen before the first upload, and a promise the real build has to keep to the minute.",
              principle: "Trust is something you show, at the moment it matters.",
            },
            {
              title: "Prove nothing was dropped",
              context: "If one page fails to read, every insight after it is wrong, and the user would never know.",
              decision:
                "After reading, the balance check shows the real numbers: opening ₦268,415.30, plus money in, minus money out, equals the closing ₦431,888.74. When it fails, it says which pages are likely missing.",
              tradeoff: "A screen of arithmetic most people will skim. The ones who read it are the ones who need it.",
              principle: "The maths is the proof.",
            },
            {
              title: "Ask about money, not about rows",
              context: "Tobi’s three-month statement has 151 lines. Five groups of transfers, worth ₦700,500, can’t be sorted without her.",
              decision:
                "Unclear transfers are grouped by person and pattern, and ordered by naira value. The meter measures how much money is still unclear. Five answers take the picture from 0% to 100% clear.",
              tradeoff: "A small transfer can sit unlabelled at the bottom. I chose that over asking 151 questions.",
              principle: "Ask the fewest questions that explain the most money.",
            },
            {
              title: "Suggest only with a reason",
              context: "A wrong guess about family money feels worse than no guess at all.",
              decision:
                "The app suggests a label only when the statement gives a reason, and shows that reason. Folasade Adeleke shares Tobi’s surname and the note says “MUMMY”, so it suggests Family support. For Bolanle’s weekly ₦10,000, Savings/Thrift comes first but is not selected.",
              tradeoff: "Fewer suggestions, so a few more taps.",
              principle: "A guess you can’t check is a guess you can’t trust.",
            },
            {
              title: "One focus per screen",
              context:
                "Halfway through, I explored merging the privacy promise, the upload and the password into one screen, based on how Plaid and Moneyview handle consent and locked files.",
              decision: "I kept them apart. Each screen asks for one thing: agree, pick a file, enter a password.",
              tradeoff: "Two extra screens on the way in.",
              principle: "Fewer screens is not the same as less effort.",
            },
            {
              title: "Remember the answers, not the file",
              context: "Labels are the hard part. Asking the same five questions every month would kill the habit.",
              decision:
                "Labels can be saved with a phone number or email and a one-time code. The statement file never is. When Tobi uploads December and January, 16 of 104 lines are sorted from her labels, and there is one new question: ₦75,000 to Ngozi.",
              tradeoff: "Saving needs an account, so it’s optional and comes after the insights, never before.",
              principle: "The second statement should take a minute.",
            },
          ],
        },
        {
          t: "media",
          media: { src: "/media/nairalenz-intro.webp", alt: "NairaLenz intro: a raw statement line cleans itself into Chidi · Rent, and a Money Pulse card fills in", aspect: 1440 / 900, position: "50% 50%" },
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
              title: "Clarify the unclear",
              text: "One question per person, with the raw lines behind it. One tap labels the group, with undo, skip and remember for next time.",
              media: { src: "/media/nl-clarify-poster.webp", video: "/media/nl-clarify.mp4", alt: "Answering five questions as the picture goes from 0% to 100% clear", aspect: 16 / 10 },
            },
            {
              title: "Money Pulse",
              text: "Money in and out, what’s left over, where it went, the people you pay, the small charges and the payday curve.",
              media: { src: "/media/nl-pulse-poster.webp", video: "/media/nl-pulse.mp4", alt: "Switching months on the Money Pulse, then drilling into Food delivery and one Chowdeck payment", aspect: 16 / 10 },
            },
            { title: "Upload and unlock", text: "PDF, Excel or CSV from nine Nigerian banks and fintechs. Locked PDFs open with the bank’s password, used once and never saved." },
            { title: "Reading, step by step", text: "Real counts at every step and a live feed of lines being cleaned. It ends with the statement deleted." },
            { title: "Drill down", text: "A category, its payments, then one payment with the raw line. Change a category and the Pulse updates behind the panel." },
            { title: "Export", text: "A one-page summary PDF and a 151-row CSV. Hide the account number, or share to WhatsApp." },
            { title: "Second statement", text: "Sign in, upload, and there is only one new question." },
            { title: "Light and dark, phone and desktop", text: "Both themes come from the same tokens as the Figma file." },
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
            { title: "The statement’s totals are not your totals.", text: "Taking out your own transfers changes the story more than any chart does." },
            { title: "Trust is a feature.", text: "The deletion step and the balance check took as much design time as the charts." },
            { title: "The user knows what the data can’t say.", text: "The best thing the app does is ask a good question." },
          ],
        },
      ],
    },
  ],
};
