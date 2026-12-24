import type { CaseStudy } from "./types";

export const priceTracker: CaseStudy = {
  slug: "price-history-tracker",
  title: "Price History Tracker",
  eyebrow: "Chrome extension · Version 2 · Dec 2026",
  pitch: "Is this a good price, or should you wait?",
  meta: { role: "Product design and build (solo, with Claude)", timeline: "v1 Nov to Dec 2025 · v2 Dec 2026", type: "Live product, 83 weekly users on version 1" },
  live: "https://chromewebstore.google.com/detail/ffknacoblceabnceedmmedgmelimpneg",
  liveLabel: "Web Store",
  liveCta: "Add to Chrome",
  github: "https://github.com/blakwizard/price-history-tracker",
  hero: { src: "/media/pt-hero-poster.webp", video: "/media/pt-hero.mp4", alt: "Tracking a pair of headphones at $249, then coming back 47 days later to a good price of $199", aspect: 16 / 10 },
  tryIt: "It’s free, needs no account, and works on eight stores. The products and prices in the videos above are sample data.",
  next: { title: "Meeting to Tickets", slug: "meeting-to-tickets" },
  sections: [
    {
      id: "overview",
      nav: "Overview",
      eyebrow: "Overview",
      blocks: [
        { t: "p", text: "Price History Tracker is a Chrome extension. You open a product, press track, and it keeps checking the price for you. When the price drops to your number, it tells you. Once it has two weeks of history, it also tells you if today’s price is a good one." },
        { t: "p", muted: true, text: "I published version 1 in December 2025. A year later I audited it, found that many of its prices were wrong, and rebuilt it. I redesigned 17 screens in light and dark, then rewrote the extension and added email alerts." },
      ],
    },
    {
      id: "start",
      nav: "Where it started",
      eyebrow: "Where it started",
      title: "When does the price really drop?",
      blocks: [
        { t: "p", text: "In November 2025 I was on Jumia during Black Friday. Everything was on sale, and that was the one question I couldn’t answer. The page showed me today’s price. It couldn’t show me last month’s. So I built something that could." },
        { t: "p", text: "I wanted it to work on any store, for anyone. Google rejected that version: an extension can’t ask for every website, so I had to name the ones it supports. That made me choose. I focused on the stores Nigerians use, and added big names like Amazon and eBay as extras." },
        { t: "p", text: "It took a few more rejections before version 1 went live. I wrote one post on LinkedIn about it and moved on." },
        { t: "p", text: "A year later, 83 people were using it every week. 26% of them were in the United States and 23% in India. Jumia doesn’t sell in either country." },
        { t: "principle", text: "People I’d never met were relying on it. That was reason enough to check if it was right." },
      ],
    },
    {
      id: "audit",
      nav: "What I found",
      eyebrow: "What I found",
      title: "Version 1 was saving wrong prices",
      blocks: [
        { t: "p", text: "I ran version 1’s own code on test pages and compared what it saved with what the page said." },
        {
          t: "list",
          items: [
            { title: "A range became one number.", text: "₦4,500 to ₦5,200 was saved as 45,005,200." },
            { title: "It picked the wrong product.", text: "A ₦1,250,000 phone was saved as ₦3,500, the price of a case on the same page." },
            { title: "It mixed up currencies.", text: "US$45.10 was saved as Singapore dollars." },
            { title: "It went quiet.", text: "On Jumia, the store that gave me the idea, scheduled checks no longer found a price. The app never said so. All you saw was an old date." },
          ],
        },
        { t: "p", text: "The chart had its own problem. It drew a smooth curve between checks, so it showed prices that never existed." },
        { t: "media", media: { src: "/media/pt-compare.webp", alt: "Version 1 with a curved chart and a grid of stats, next to version 2 with a Good price verdict and a stepped chart", aspect: 16 / 10, caption: "Version 1 and version 2" } },
        { t: "principle", text: "A price tracker with wrong prices is worse than no tracker at all." },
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
              title: "Say “I don’t know” before guessing",
              context: "When version 1 couldn’t find a price, it took the first thing on the page that looked like one. That’s how the phone became ₦3,500.",
              decision: "Version 2 reads the product details stores publish in their own pages, then uses a reader written for that store. If both fail, it stops and says “Couldn’t read the price”.",
              tradeoff: "People will sometimes see an error where version 1 would have shown a number.",
              principle: "A missing price costs you a minute. A wrong one costs you money.",
            },
            {
              title: "Answer the question, then show the chart",
              context: "Version 1 showed a chart and a grid of stats. You still had to work out if the price was good.",
              decision: "The answer comes first: “Good price”, with the reason under it. “Lowest in 47 days. $30 below its usual price.” The chart sits below as proof, and moves in steps because that’s how prices move.",
              tradeoff: "It needs two weeks of history before it gives a verdict. Until then it says it’s too early to tell.",
              principle: "An answer you can trust is worth a two-week wait.",
            },
            {
              title: "Promise eight stores, not forty",
              context: "The old listing claimed more than 40 sites. Only seven store addresses had their own price reader. The rest were guesses.",
              decision: "I named eight stores and tested each one on live pages: Amazon, eBay, Walmart, Best Buy, Flipkart, Jumia, Konga and Slot. The other stores from version 1 still open, so nobody loses an item, but the app doesn’t promise them.",
              tradeoff: "Eight looks small next to forty.",
              principle: "Only promise what you’ve tested.",
            },
            {
              title: "Reach people away from their laptop",
              context: "A Chrome notification only helps if you’re at your computer.",
              decision: "I added email alerts, off by default. You confirm your address with a six-digit code, and every alert has a link to stop them. The server keeps your address and which items you’ve stopped. Your watchlist and price history stay in your browser.",
              tradeoff: "The extension still does the checking, so prices only update while Chrome is open. The app says this on the screen where you start tracking.",
              principle: "Ask for an email only when it does something for the person giving it.",
            },
            {
              title: "Update without breaking anyone",
              context: "If an update asks for access to a new site, Chrome can switch the extension off until the user agrees. Slot was new, and 83 people were already using version 1.",
              decision: "I made Slot optional. The extension asks for access only when you open a Slot page. Tracked items, targets and price history move over from version 1, and wrong prices are corrected on the next good read.",
              tradeoff: "Slot shoppers get one extra prompt.",
              principle: "The people already using it come before the feature you’re adding.",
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
              title: "Watchlist",
              text: "The best prices sit at the top. Each item shows when it was last checked, and opens to its full history.",
              media: { src: "/media/pt-watchlist-poster.webp", video: "/media/pt-watchlist.mp4", alt: "Opening the watchlist, then the price history of an air fryer", aspect: 16 / 10 },
            },
            {
              title: "Alerts",
              text: "In Chrome, and by email if you want them. The email says what changed and how it compares with the usual price.",
              media: { src: "/media/pt-alerts-poster.webp", video: "/media/pt-alerts.mp4", alt: "Turning on email alerts with a code, then getting a notification and an email when the price drops", aspect: 16 / 10 },
            },
            { title: "Track in one click", text: "A small badge on the product page shows it’s ready. Choose a 10% drop or your own price." },
            { title: "Honest states", text: "Too early to say, couldn’t read the price, store not supported. Each one says what to do next." },
            { title: "Your data", text: "Export your history as a CSV, or delete everything in one place." },
            { title: "Light and dark", text: "Follows your computer’s setting." },
          ],
        },
      ],
    },
    {
      id: "shipping",
      nav: "Shipping it",
      eyebrow: "Shipping it",
      blocks: [
        { t: "p", text: "Google rejected my first submission of version 2 within minutes. I had listed all eight store names in one sentence, and their rules count that as keyword spam. I rewrote the listing and sent it back the same evening." },
        { t: "p", text: "Version 2 went live on the Chrome Web Store the next day, 24 December 2026. I had left version 1 on my own laptop with two products in it. Both came through the update, and a fridge that version 1 had saved with a store banner as its photo got its real picture." },
        { t: "principle", text: "An update isn’t done until it works for someone who already had the old one." },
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
            { title: "Check what you’ve already shipped.", text: "Version 1 looked fine from the outside. Its mistakes only showed when I compared its numbers with the page." },
            { title: "Trust comes from the small lines.", text: "“Too early to say” and “Checked 12 min ago” do as much work as the chart." },
            { title: "Your users may not be who you pictured.", text: "I narrowed version 1 to Nigerian shoppers, and about half of its users were in the United States and India." },
          ],
        },
      ],
    },
  ],
};
