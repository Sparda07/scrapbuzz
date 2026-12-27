# Scrap-Buzz: company website project notes

This file is the project's running memory. Every decision and every piece of work gets recorded here.
Last updated: 2026-12-27

---

## 1. What has been decided

### Company
- **Name:** Scrap-Buzz (final)
- **Logo:** final. An S built from six blocks with an ember-red lightning bolt in the middle
- **Domain:** already bought (brand kit sample: `scrap-buzz.com`; **confirm the exact domain**)
- **Core idea (in the owner's words):** when someone starts a business, they get every solution from one place: from the website to everything else, including brand strategy.

### Services (from the brand kit / Instagram post)
1. Custom software: built around how you work
2. CRM, ERP and inventory: customers, stock and accounts in one place
3. Websites: from a landing page to a full store
4. AI chat bots: answer customers on your site, day and night
5. Facebook marketing: page, content and ads
6. Instagram marketing: feed, stories and reels
- **New (2026-12-18):** brand strategy and "everything a new business needs". The full list is still to be settled.

### Final service list (in the owner's words, 2026-12-18)
1. CRM system building
2. Website building
3. Company apps
4. Social marketing
5. AI chat bots on websites
6. **Our own products** (still to be named; they will come later)

### Current status
- 1 client already has a finished website; work for 2 more clients is under way (useful for a portfolio or case studies)
- The company's main work starts on 1 January 2027
- **Deadline:** none fixed (it's our own company), but sooner is better. Quality comes first.

### Language and market (2026-12-18)
- **English only**
- Target: both Bangladeshi and international clients

### Website goals
- References: **stripe.com** and **elevenlabs.io**
- In an authentic way: take nothing from them and don't copy them exactly, but match their quality of work
- Should not look AI-made; customers should feel strongly drawn in
- **Minimal**, but with small animations
- Must be a proper, professional website

---

## 2. Brand system (source: brand kit)

- Brand files: `E:\scrap-buzz\brand\` (logo, emblem, icons, social, `source/sb-core.js`)
- `sb-core.js` holds the code that builds the logo, emblem and icons, and the website can reuse it.

### Colours: Glacier and Ember
| Name | Hex | Use |
|---|---|---|
| Glacier | `#EEF4F7` | Light background |
| Glacier 200 | `#DFE9EE` | Light surfaces and cards |
| White | `#FFFFFF` | Raised cards |
| Ink | `#0B1620` | Text and headings on light |
| Steel | `#56677A` | Muted text on light |
| Ember | `#FF3B2F` | Primary button, the bolt |
| Ember 600 | `#D92B21` | Red text and links on light |
| Night | `#08121B` | Dark background |
| Night 800 | `#122130` | Dark surfaces |
| Frost | `#EAF1F5` | Text on dark |
| Mist | `#8BA0B3` | Muted text on dark |
| Ember 400 | `#FF5247` | Ember on dark |

- Ratio: background 60% / Ink 30% / Ember 10%
- **Ember is used only** on the primary button, active states and the logo's bolt

### Type
- Headings: **Outfit** 600 (letter-spacing -0.02em)
- Body text: **Inter** 400/500/600
- Both from Google Fonts

### Motion (from the brand kit)
- Pulse: the emblem's loop for the hero (5.2 s)
- Assemble: the blocks fly in on page load and the bolt strikes
- Charging loader: loading state
- Breathe: hover on the navbar logo
- Only opacity, position, scale and dash animate. Everything stays still when the visitor has reduced motion turned on.

---

## 3. Open questions
- [x] Service list: settled (see above)
- [x] Customers: both local and international, English only
- [ ] Will prices be shown? (if so, in which currency)
- [ ] The names and details of our own products
- [ ] Can the client names and work be shown on the site?
- [ ] Website language: Bangla, English, or both
- [ ] How visitors get in touch (WhatsApp / form / phone / Messenger)
- [ ] Pages: one page or several
- [x] Technology: **Next.js** (the owner's choice, 2026-12-18)
- [x] There will be a blog page and an admin panel, so a database is needed
- [ ] How the admin panel is built (Payload CMS / Sanity / custom-built)
- [ ] Hosting
- [ ] The exact domain name
- [ ] Is there any past work or a portfolio to show?

---

## 4. Work log
- **2026-12-18:** Reviewed the brand folder and brand kit. Created this notes file. Started planning the website (brainstorming).
- **2026-12-18:** Settled the service list, the references (Stripe, ElevenLabs) and the deadline (before 1 Jan 2027).
- **2026-12-18:** Language: English only; target market: local and international. Deadline moved up to tomorrow (2026-12-19).
- **2026-12-18:** Installed the `taste-skill` plugin (marketplace Leonxlnx/taste-skill, v2.6.0). It has two skills: `design-taste-frontend` (design, build and browser check) and `taste-copywriting` (website copy).

- **2026-12-18:** Clarified the deadline: no fixed date, as soon as possible. Installed two more skills: the `emil` plugin (Emil Kowalski: animation, motion, polish and design-review skills) and `hallmark` (nutlope/hallmark, design rules for pages that "look made, not generated"; installed globally at `~/.agents/skills/hallmark`). The user asked whether Astro can be dynamic.
- **2026-12-18:** Decision: Next.js instead of Astro. Needs a blog plus an admin panel, so a database is needed.
- **2026-12-18:** Decision: **start with the landing page**; the admin panel and blog come later (the Payload/Sanity choice is still open). Added the getdesign MCP server (`https://getdesign.md/api/mcp`, user scope). It still needs sign-in: in a new session, run `/mcp` → getdesign → sign in.

- **2026-12-18:** Built **landing page v1** (Next.js 16.5, App Router, TypeScript, plain CSS). Design references: Framer (via a getdesign.md analysis) and Stripe/ElevenLabs. Only ideas were taken (huge tight headline, dark ground, pill buttons, working product samples); the colours, fonts and logo are all ours. Followed the hallmark rules and ran its checker (sloplint) with screenshots at 1280, 1440, 1920 and 375.
- **2026-12-18:** **Hero redone as a circuit** (the owner's idea, from the reference video ref.mp4, a Gcore site hero). The S sits like a chip in the middle of a faint circuit board. The pulse runs through the S; as it reaches each block, a red light leaves that block along its trace and the trace is drawn in behind it; the light lights up that service's icon (the node) at the end. Extra loose traces (the "scrap") go out with each block, and the bolt fires lines up and down. Once all six have fired, the whole circuit shows; it then fades and the loop repeats (7 s). Meaning: everything comes out of the S, and something big comes out of it. Headline and text centred above, the circuit full width below. On phones the circuit bleeds past the edges and the services show as a list underneath.
- **2026-12-18:** **The hero terms are now business terms**, and the icons were redrawn to match (on the brand kit grid: 8×8, 1.1 stroke, round ends; set in `lib/brand.ts` via `Object.assign(SB.ICONS, …)`). Business Automation (two connected steps), Customer Management (two people), Digital Presence (a globe), AI Customer Support (a headset), Performance Marketing (a rising chart), Brand & Content (a pen nib). The same icons sit inside the S. **New animation order (10 s loop):** the S pulse, then the light runs out along every line; once all the lines are done, the terms rise in one by one (0.45 s apart, in the order the pulse reached their blocks); the whole board holds, then fades and the loop repeats. Before its term arrives, each line ends at a faint dashed socket.
- **2026-12-18:** **The nav now has exactly 4 options: Services, Products, Blog and Contact** (Contact is the red pill). **New hero: AeroShards** (the owner's WebGPU glass-shard component, copied word for word to `components/aero/`). The shards use the brand colours: glass in night-800 `#122130` and light in ember `#FF3B2F`, on the night background. Settings: full width, glass, plus markers, 1300 shards, depth of field 0.75, vignette 0.3; the mouse pushes shards aside, a click sends a pulse, holding gathers them. The headline, line and two buttons sit centred over it, with a soft dark scrim behind the text. **The circuit animation moved to the section straight after the hero** (`#services`, "Everything a new business needs, in one place"). Added a **placeholder `/blog` page**. The nav and footer are shared components now (`components/SiteChrome.tsx`).
  - Technical note: the component was written for an older vgpu, but vgpu 0.6.0 accepts only *prepared* shaders. Our one change to the owner's code: each WGSL string is wrapped once in `prepareShader()` from `@vgpu/wgsl/prepare` (added as a direct dependency). Without WebGPU (older browsers, some phones) the shards remove themselves and the plain night background stays.
- **2026-12-18:** **New navbar: a floating glass pill** (the owner's reference image: a round logo at the left with the links beside it, but on glass). It is centred at the top, in dark glass (blur 18px, a thin light edge), with the S mark in a round frost disc, then Services, Products, Blog and Contact. **Border animation** (from the owner's reference video, a "border glow" button): a light runs round the pill's edge without stopping, with a white head and an ember tail and a soft bloom just outside; one lap takes 4.2 s. It is built with transform only: a conic beam rotates inside a 1px ring mask (`.nav-glow` in globals.css). With reduced motion it stops. **The hero text now sits at the bottom left**, the hero fills the whole first screen, and the dark scrim sits in the bottom-left corner (on phones it fades up from the bottom). The pill fits on phones too, so all 4 links show there.
- **2026-12-18:** **The services section is now a hub** (from the owner's reference video, an "integrations" hub), replacing the angular circuit. In the middle is the S as a glowing chip, with two ember rings breathing round it and ports on its left and right. Soft S-curved lines run out to **6 business terms** (inner ring), and from each term on to **the thing we build for it** (outer ring): Digital Presence → Websites, Customer Management → CRM, Business Automation → Company apps, AI Customer Support → AI chat bots, Performance Marketing → Ads, Brand & Content → Social posts. **Animation (7 s loop):** light (an ember beam with a frost core) leaves the S, runs to a term and lights it, then runs on to its deliverable and lights that; the six branches fire in turn, alternating left and right. A pause button is kept. On phones the S and the 6 terms fill the width and everything shows as a list underneath. Files: `components/ServiceHub.tsx`, `toolIcon()` + `HUB` in `lib/brand.ts`, `.hub-*` in globals.css. (`HeroEmblem.tsx` and `heroStage()` are no longer used; they are kept in case we want the circuit back.)
- **2026-12-19:** New sections after the hero (at first I removed the hero by mistake; **the owner wants the hero kept**, and it is back exactly as before). The new sections are modelled on the owner's reference video (a "Cloudlight" product page), with only the ideas taken: hairline rails at the container edges for the whole page and dashed lines between sections, so everything lines up on one grid.
  1. **Service cards (`#services`):** three cards on brand washes (steel blue, ember brown, slate). Each has a client "ask" chip and a small live UI.
     - Website: a page drawing itself, then the AI assistant answering.
     - CRM/ERP: orders with their status and a low-stock warning.
     - Social: posts dropping into the week, then "scheduled" and "ad live".
     - The cards rise one after another (48px, 120ms apart) and the UI inside comes alive once.
  2. **Module board:** 24 modules (Website, Store, Bookings, Payments, CRM parts, ERP parts, HR, AI bot, WhatsApp, Facebook, Instagram, Ads…) on a 3D tilted board that **lays flat as you scroll** (rotateX from --p).
  3. **Statement:** a big sentence whose **words light up one by one** as you scroll.
  4. **Website build (`#websites`):** 4 pillars, each with a small moving picture: Security (a shield with rings), UI design (a layout assembling), AI integration (chat bubbles), Speed (a filling bar). Underneath, a row of promises: SSL, daily backups, mobile first, search ready, you own the code. **The owner must confirm these promises.**
  5. **Social plan (`#social`):** one month drawn as a plan (Plan, Design, Publish, Ads, Report across weeks 1 to 4); **the bars grow as you scroll**. No numbers, so no invented metrics.
  6. **Client story (`#clients`):** PitStop 1216 (motorcycle service point, Mirpur, Dhaka). It has their **real homepage screenshot** (`public/work/pitstop1216.jpg`, captured from the site), and both the picture and the name link to https://pitstop1216.com/ in a new tab. It lists what we built: booking, shop, used bikes. **There is no quote yet**: a slot says "A quote from PitStop 1216 goes here". Their real words are needed; we did not invent any.
  7. Then the hub (`#hub`), the Switcher samples, One team, Work (item 1 is now PitStop 1216 with its screenshot and link), Products, Contact.
  - Files: `components/home/Sections.tsx` (all six sections), `components/home/Ic.tsx` (line icons), `components/ScrollFx.tsx` (sets --p on [data-scroll], transform and opacity only, reduced motion means finished state). The AeroShards hero files are kept but no longer used.

- **2026-12-19:** **The new sections were redesigned in our own style** (owner feedback: "I only asked for the animation and scroll animation, you copied it exactly; make it more authentic"). Removed: the rails at the container edges, every dashed line between sections, the dashed outlines on slots, and the reference's layouts (centred heads, 3 equal tinted cards, coloured tile board, Gantt). **Kept from the reference: only the motion ideas** (cards rising on reveal, things tilting flat as you scroll, words lighting up, a line filling). New look, all ours:
  1. **Services:** each head has the claim on the left and the reason on the right. A **bento** below it: Websites (wide, the site mock rising out of the card's bottom edge), CRM/ERP (orders and a stock warning), and Social full width, with **a month calendar filling up** with posts, ads and the monthly report. The brand icons sit in ember keys.
  2. **Modules as a keyboard:** 24 keycaps on staggered rows like a real keyboard. It is tilted back and sits up as you scroll. **The lit keys get "typed" one after another** (Website, Orders, Inventory, Payroll, AI chat bot, Instagram, Analytics), with a press and an ember glow.
  3. **Statement:** left aligned, with an ember bolt mark. The words light up as you scroll, and "one system" is in ember.
  4. **Website build:** the heading and promises stay pinned on the left (sticky) while 4 tiles pass on the right, in two columns with the right one stepped down.
  5. **Social:** 5 steps (Plan, Create, Publish, Boost, Report) on one line that **fills as you scroll and lights each step as it reaches it**. It is vertical on phones.
  6. **PitStop 1216:** a large screenshot that is tilted and lays flat as you scroll. Below it, an info bar: the linked name, the place, what we built as chips, and the quote slot.
  - Files: `components/home/Sections.tsx` (rewritten) and the "Home sections (v4)" block in globals.css. Checker: 0 FAIL.

- **2026-12-19:** **The testimonial is now a client strip** (from the owner's reference video: a line of text with company names drifting past, faded at the edges; our own words, colours and type). "Businesses already running on what we built", then the names in a slow loop that pauses on hover. **For now there is one name: PitStop 1216**, which opens https://pitstop1216.com/ in a new tab. It repeats to fill the strip; when there are more clients, add them to `CLIENTS` in `Sections.tsx`. **Removed:** the PitStop screenshot (in both the story and the Work section), the whole Work section, and the "Start a project" section that sat before the footer. **The contact form moved to its own page, `/contact`**; the Contact nav link and the "Start a project" buttons go there.

- **2026-12-19:** **Pushed to GitHub:** https://github.com/Sparda07/scrapbuzz (branch `main`). Not pushed: `node_modules`, `.next`, `.env*`, and the design-tool folder (`.hallmark`). The only Markdown file in the repo is PROJECT.md. Next step: deploy on Vercel (import the repo; the framework is detected as Next.js, the build command is `next build`, and no env vars are needed yet).

- **2026-12-20:** **"Pick a service" is now a turning card** (from the owner's reference video, a phone-browser promo; only the motion was taken). Each of the 5 services has its own card in its own colour: Websites in ember, CRM in blue, Company apps in teal, AI in steel, Social in warm brown. A card reads "Your website", "Your CRM", "Your team app", "Your AI assistant" or "Your social feed", with the service icon in a disc in the middle.
  - **The turn:** about every 4.2 s, the card turns on its axis until it is edge-on and goes; the next one comes round from the other side and settles.
  - **Around the card:** small screens for an example business (Example Bakery, Sample Clinic and so on) float round it at different depths, so they move at different speeds as it turns. They pop in one after another, each with a small round badge, and the whole scene sways slowly.
  - **The list on the left:** the 5 services. The active one opens with its line and a red bar that fills until the next turn; clicking or the arrow keys switch the card. It pauses on hover or focus and when off screen. With reduced motion there is no turning and no autoplay.
  - The note "Sample screens for an example business." sits under it.
  - Old: the 5 tabs with working samples (`Switcher.tsx`) were removed, with their CSS. New: `components/ServiceSpin.tsx` and `.spin*` in globals.css. Checker: 0 FAIL.

- **2026-12-20:** **The cards in "Pick a service" now have life inside them, each in the language of its service.** It starts when a card arrives:
  - **Website:** the globe turns and visitors circle it; a cursor taps "Order now" and the button presses in.
  - **CRM:** new leads fly in from every side into the disc, the "Call back" bell rings, and "Paid" pops onto the invoice.
  - **Company apps:** a ring of tasks round the disc ticks off one by one, the "done" tick pops, and "Reorder" nudges.
  - **AI:** waves spread from the assistant as it speaks; the answer card shows typing dots first, then the answer.
  - **Social:** likes float up out of the disc, and the ad's megaphone shakes.
  - Transform and opacity only; with reduced motion everything stays still. The code is `DiscFx` in `ServiceSpin.tsx`.

- **2026-12-20:** **The "Pick a service" cards now use real photographs** (the owner felt the icon discs were too plain). Each card is an example business:
  - **Website:** a bakery. The sourdough photo sits in the middle; the site screen shows a croissant photo and "Order now".
  - **CRM:** a motorcycle garage. A moped repair photo, with a booking, a paid invoice, and a "call back" screen with a workshop photo.
  - **Company apps:** a café. The espresso machine, with an order done and "beans running low" with a beans photo.
  - **AI:** a customer on their phone at night. The answer comes after typing dots, and the cake order goes to the team.
  - **Social:** a fabric boutique. The silk photo, with an Instagram post showing embroidered hangers.
  - The service icon is a badge on the edge of the photo, and the earlier motion (orbit, leads, task ring, waves, hearts) is kept.
  - **Photos:** 10 from Wikimedia Commons, stored in `public/spin/`. Every one is credited with a link, in the line under the card, as their licences require.
  - On phones only 2 small screens show and the thumbnails are hidden, so the photo stays clear.
- **2026-12-20:** **Each "Pick a service" card now shows the product itself, building and working** (the owner's idea: "on the website card, a well-designed website animating"). The photo discs are gone. The screens live in `components/SpinScreens.tsx`, and their timelines sit in the spin block of `globals.css`.
  - **Website:** the Example Bakery site puts itself together: nav, hero photo, headline, button, then "Baked today" with 3 items. The page scrolls, a cursor taps "Add" and the cart shows 1.
  - **CRM:** a leads board (New / Talking / Won). A "Scooter service" lead walks across to Won, the sales bars grow, and "Invoice 1042 paid" pops up.
  - **Company apps:** "Today's orders" for a café. Orders are ticked off one by one, the progress bar fills, and "Beans running low, reorder sent" appears.
  - **AI:** a chat. The customer asks for a cake, the typing dots show, the assistant answers, and "Order sent to the team" appears.
  - **Social:** an Instagram-style feed. The post gets a like with floating hearts, then the feed scrolls to a reel that plays.
  - Two small chips float beside each card on desktop (for example, "Secure checkout"); they are hidden on phones. The screens keep their last frame while the card turns away.
  - Photos kept: bread, croissant, cob, beans, hangers, silk (all credited). The rest were deleted.
- **2026-12-20:** A card nav (the owner's CardNav component) was tried in the header, then taken back out at the owner's request; **the navbar stays the floating glass pill** (S mark, Services / Products / Blog / Contact, running border light).
- **2026-12-20:** **Fixed: the floating notes beside the "Pick a service" cards were cut in half at the stage edge** on most laptop widths (the card and its notes needed about 680px; the stage is 682px at most and narrower below 1280px). The notes now sit closer to the card (120px out instead of 168px), and the stage is a size container: below 660px wide the whole scene is drawn at 90%, below 590px at 80%, below 530px at 72%. Checked at 970 to 1440px: every note keeps at least 18px from the edge, on every card and at both ends of the sway.
- **2026-12-20:** **Every link is now a real page address (`/services`, `/products`, `/blog`, `/contact`), never a `#` jump** (the owner's rule: "scrap-buzz/products", not "/#products").
  - New page **`/services`**: a heading ("Services", one line, "Start a project"), then Pick a service, the service cards, the module board, the website build, the social steps and the hub.
  - New page **`/products`**: the "Our own products are next" block as the page itself (its heading is the h1 there).
  - The nav and footer links, and the hero's "See our services" button, go to these pages. The home page keeps all its sections.
  - The hub, Pick a service and Products sections now live in `components/home/Shared.tsx`, so the home page and the new pages share them.
  - Fixed on the way: on phones the page-top space of the blog and the new pages was too small, so the heading slid under the nav.
  - **Rule:** no link uses `#`, ever. Even "Skip to content" is now a button (`components/SkipLink.tsx`) that moves focus to the page's content without changing the address.
- **2026-12-20:** **Products now lists 2 products** (on `/products` and in the home page's Products block; both use `ProductsSection` in `components/home/Shared.tsx`):
  - **Gifly**, marked **Live**: a free video downloader (Facebook, Instagram, X) and HD GIF maker. The card shows a screenshot of the real site (`public/products/gifly.jpg`, captured from https://g-ifly.vercel.app/) and a "Visit Gifly" button that opens the site in a new tab. **Since 2026-12-27 Gifly lives at https://gifly.scrap-buzz.com** (see the work log); the links in `Shared.tsx`, `SiteChrome.tsx` and `app/products/page.tsx` point there.
  - **Pharchem**, marked **Coming soon**: the bolt mark stands in for a picture, with one line, "Our next product. More about it here soon." **Still to fill in:** what Pharchem does, and a screenshot when it is ready.
  - The heading is now "Our own products" (was "Our own products are next").
- **2026-12-20:** **Product cards made smaller and given motion** (the owner: too big). Two equal columns, 880px wide at most (one column, 440px, on phones); 16:9 pictures, smaller type, one line each.
  - Gifly: the whole card is the link. On hover the card lifts 4px, an ember ring fades in, the screenshot zooms slowly and a sheen crosses it, and the arrow slides.
  - Pharchem: the bolt floats gently and two rings keep spreading out of it ("being made"). Everything stops with reduced motion.
- **2026-12-20:** **The home page is smooth again; phones were lagging because of the hero shards.** Measured: a phone-sized screen ran at about 25 fps. Now:
  - `HeroShards.tsx` picks a level per device. **Desktop:** pixel ratio 1.25, 900 shards, lighter depth blur. **Small laptop:** ratio 1, 560 shards. **Phone or touch screen:** ratio 0.85, 380 shards, no depth blur, no glow, no grain, no mouse effects.
  - It watches the first seconds; if frames run slower than about 45 fps, it steps down one level by itself.
  - The engine already stops drawing when the hero is off screen or the tab is hidden.
  - Results: the phone went from about 25 fps to well above 60. A desktop at 2x went from about 39 to about 60 after the step-down.
  - On phones the nav no longer blurs what is behind it (re-blurring the moving hero every frame was costly); its glass is denser instead.
  - `ScrollFx` now reads all positions first and then writes, and skips values that did not change, so scrolling lays the page out once per frame.
- **2026-12-22:** **New on `/services`, right under the page heading: a row of the five services that light up** (from the owner's reference, a Pinterest clip of stat cards that fill with soft colour on hover; we took only the motion, and use service names, never invented numbers). Built in `components/ServiceGlow.tsx`, styled under `.sg-` in `globals.css`.
  - Layout: one panel split by hairlines into 5 cards. Each card has the service name large at the top with its icon, then one line and "Ask about …" at the bottom; every card links to `/contact`.
  - On hover or keyboard focus the card fills with its own slow smoke: three soft radial blobs drift by transform only, and a soft white light leans toward the pointer. The words turn white and the icon tilts. Colours: Websites ember to orange, CRM blue, Company apps teal to mint, AI chat bots steel with a warm edge, Social warm brown to pink (tokens `--sg-*` in `:root`).
  - The blobs only animate while their card is lit.
  - Phones (no hover): the card in the middle of the screen lights up as you scroll. Two columns on tablets, one on phones.
  - Without scripts the colour simply shows. With reduced motion there is no drift, only a fade.
- **2026-12-22 (later):** **`/services` is now an explorer: pick a service and see a sample of our work** (owner's request). The home page is unchanged.
  - **Removed from `/services`:** the old sections (the hub, Pick a service, the service cards, the module keyboard, the website build and the social plan). They still show on the home page. The page is now: heading, the five glowing cards, footer. `ServiceGlow.tsx` was replaced by `components/ServiceExplorer.tsx`.
  - **How it works:** click a card (for example Websites). With a smooth move (the View Transitions API), that card goes to the top left and the other four drop into a list below it, in order. A preview panel opens beside it. Clicking another card in the list swaps the preview. The × button or Esc brings back the row of five. On phones the preview opens under the cards and the page scrolls to it.
  - **Each preview has two tabs:** the side customers see and the side the owner runs (the backend). Everything is animated with transform/opacity only and plays again on each switch. Everything is an example business, labelled "Sample screens for example businesses"; no real clients or numbers.
    - **Websites:** "Example Bakery" site (the page scrolls, Add on a croissant, the cart badge, an "Order 1042 placed" toast). Backend: an orders table, site health (SSL, backup, speed, uptime), a visitors sparkline, a server log.
    - **CRM:** a sales board where "Rahim Motors" walks from New to Won, plus the customer's timeline. Backend: an automation flow (form → CRM → WhatsApp → task) with a moving pulse, follow-ups for today, a leads chart.
    - **Company apps:** the staff phone app (shift, tasks ticking off, clock out) plus a manager view and a shift request that gets approved. Backend: stock levels (coffee beans low), cups by hour, a "what happened" feed.
    - **AI chat bots:** the chat widget on a bakery site (delivery question, cake order with typing dots, order sent to the team). Backend: what it knows (menu, hours, delivery, cake orders), chats by day, chats handed to a person.
    - **Social marketing:** an example.boutique profile (a post gets liked, a grid). Backend: the week's posting plan and a "Weekend sale" ad with budget and reach.
  - Files: `components/ServiceExplorer.tsx` (the cards, the move, the tabs) and `components/ServicePreviews.tsx` (the 10 screens). Styles are under `.sx-` and `.sxp-` in `globals.css`. Photos are from Wikimedia Commons and are credited under the panel. Reduced motion: the screens show their end state with no movement. The hover glow only applies on devices that can hover.
- **2026-12-22 (later):** **Soft light beams behind the `/services` heading** (owner's reference: React Bits Pro "Blurred Rays"; that is a paid component, so only the idea was taken and our own light CSS version was built). 11 soft vertical beams, mostly cool glacier and frost with two warm ember beams. They come in one by one, then each slowly widens, narrows and dims out of step with the others (7 to 10 s). **More motion added (owner's request):** each beam also sways slowly from side to side (neighbours go opposite ways, so the light seems to cross and part), and now and then a soft oval of brighter light runs down a beam, each on its own clock. Measured about 130 fps on desktop. They fade out toward the cards. Transform/opacity only, no canvas or WebGL. On phones only half the beams show. With reduced motion they stand still. Values live in `RAYS` in `app/services/page.tsx`, styles under `.rays` in `globals.css`.
- **2026-12-22 (later):** **New footer on every page** (owner's reference: a Pinterest clip of a black footer by Visuvate/Details.so, with a four-column hairline grid, a row of social tiles and a large logo in fog). We took the idea, not the layout, and made it ours:
  - **On top:** our S mark, large, lifting into place as the footer scrolls in (CSS scroll-driven; browsers without it show it still). Its lower part fades into the dark, and a soft ember light breathes up from the grid's top edge.
  - **Grid:** one rounded panel split by hairlines. **Row 1 has 4 tiles:** Email (live, `mailto:info@scrap-buzz.com`), WhatsApp, Instagram and Facebook (these 3 show "Link coming soon" and are not links until their addresses are added). A live tile fills with an ember tint from the bottom on hover, its icon turns ember and the arrow leans out. **Row 2 has 4 columns:**
    - Services: the 5 services, each linking to `/services?s=web|crm|apps|ai|social`, which opens that sample straight away;
    - Products: Gifly (Live, its site), Pharchem (Coming soon), All products;
    - Company: Blog, Start a project, Privacy policy, Terms and conditions;
    - Contact: the email, "Clients in Bangladesh and abroad. We work in English.", and a Start a project button.
    Links draw a hairline underneath on hover.
  - **Base:** the lockup, the one-line description, and "© year Scrap-Buzz. All rights reserved."
  - **Phones:** 2 columns on tablets; on small phones the tiles and columns stack one per row.
  - **New pages:** `/privacy` (what we collect, what we do not collect: no tracking cookies and no analytics, how we use and share it, data in the systems we build for clients, how long we keep it, your choices) and `/terms` (working with us is set by the written project agreement, samples are example businesses, our products, use of the site, links, liability). These are drafts written from what we know; a lawyer should check them.
  - **Also:** `/contact` now shows the real email. Contact details live in one file, `lib/contact.ts`. Footer styles are under `.foot-` and legal page styles under `.legal` in `globals.css`.
- **2026-12-25:** **Pages rebuilt for business owners, and the contact form now has a backend** (owner's request: "a business owner should understand what we do, what we can do for their business, and what they gain").
  - **Home:** the "One team, so the parts fit" light band is replaced by **"What we do for your business"** (`components/home/BusinessGoals.tsx`, styles `.biz-` and `.bg-`).
    - On the left, 5 problems in the owner's own words: "More customers should find us online", "Enquiries keep slipping through", "My team runs on paper and Excel", "Customers message when we are closed", "Not enough people know our name".
    - On the right, a panel for the chosen problem: **Today** (what it costs them), **What we build**, **What changes for you** (3 ticks), **Works with** (the other services), and "See a sample", which opens `/services?s=…`.
    - It moves on by itself every 7 s while on screen, with a thin ember line filling under the active problem. It stops as soon as the visitor touches it. It is keyboard-friendly (arrow keys), and with reduced motion it stays still.
    - Under it, three "one team" points: one plan, one team to call, every part connected.
  - **Products (`/products`):** a new page.
    - A hero: "Products we build and run", Try Gifly and Build a product with us buttons. On the right, the Gifly screenshot floats and leans toward the pointer (`components/Tilt.tsx`), the Pharchem card waits behind it with a light passing over it, and chips float round it (HD MP4, No sign-up, No watermark, GIF maker).
    - A **Gifly** section: the screenshot with tilt, Live, 4 features taken from Gifly's own site (HD downloads from Facebook, Instagram and X; GIF maker; phone, tablet or PC; free, no sign-up, no watermark), Visit Gifly, and "YouTube support is coming soon".
    - A **Pharchem** section: Coming soon, a "Tell me when it launches" email button, and a blueprint that keeps assembling itself, with an "In the works" bar.
    - A light invite band: "Have an idea for a product?" with Talk to us.
    - **Background (owner's request, 2026-12-25): light, slow waves.** The hero, Gifly and Pharchem now sit on one **light** background, `.pbg.light`. The `light` class turns the text dark (ink).
      - **Waves** (`components/WaveBackground.tsx`): a WebGL shader. The idea came from a 21st.dev "Waves" example the owner sent, made simpler.
        - **Colours (settled on 2026-12-26 after two rounds with the owner):** "the site's own colours, not too dark". From the tokens: glacier at the top, then glacier-200 mixed a little with the brand's steel blue `--tint-1` (up to 22% at the bottom). Now and then a thin, soft **ember** line runs along a wave. The first version was too pale, the second (mixed with mist) too grey and dark.
        - The edges between the shades drift like water. Glacier light ribbons follow them, each with a soft shadow just under it, so the folds read.
        - The quieter text (`--color-muted`) is a step darker inside `.pbg.light` (steel with 25% ink), so it stays easy to read.
        - No pointer effect. The owner asked for something simple, not showy.
      - **Performance:**
        - The waves are one screen tall and sticky, so they stay in view while the sections scroll past.
        - Drawn at half the CSS pixels, about 30 fps, paused off screen.
        - Reduced motion gets one still frame. Without WebGL, a CSS gradient in the same shades shows instead.
        - Measured in headless Chrome on the Intel GPU: about 140 fps at desktop size and at phone size.
      - **What stays dark:** the Pharchem card, the chips and the "In the works" blueprint. They are scoped back to dark tokens.
      - **Nav:** the nav pill gets a more solid background on this page only (`body:has(.pbg.light)`), so it stays a dark pill over the light top.
      - **Removed:** the earlier dark backgrounds (scanning light, glows and streaks; then liquid chrome, grid and sparks), and `LiquidChrome.tsx` with them.
  - **Blog:** "Coming soon" in large letters that rise in one by one, then a slow wave runs through them. Under it, "Notes for new businesses on …" with the topic word turning over (websites, CRM systems, company apps, AI chat bots, social marketing). Beside it, three post cards write themselves line by line.
  - **Contact:** a new page with "Tell us about your business" and `components/ContactPlanner.tsx`.
    - The form has 3 numbered parts: 1, what you need (6 tiles with icons); 2, about the business (name and what it does, plus when to start: as soon as possible, in 1 to 3 months, just exploring); 3, how to reach you (name, email, phone or WhatsApp, message).
    - A progress line along the top fills as the parts are done, and each part's number turns ember when it is done.
    - **Beside it, "Your plan so far":** the S in the middle with the 5 services round it. Each service picked lights up and a line of light runs out to it. A live summary reads back the choices, for example "Website + CRM system, for Rahim Motors, in 1 to 3 months". Then "What happens next" (reply by email, a short call, a written plan with price and timeline), then the email.
    - After sending, there is a thank-you screen.
    - The old `StartForm.tsx` was removed.
  - **Backend: `app/api/contact/route.ts`** (POST).
    - It checks the fields, ignores bots (a hidden field), refuses repeat posts from one address within 20 s, and emails the enquiry through **Resend**, with reply-to set to the customer.
    - **Set in Cloudflare** (Workers & Pages > scrap-buzz > Settings > Variables and Secrets): `RESEND_API_KEY` (required, as a secret), `CONTACT_TO` (default info@scrap-buzz.com) and `CONTACT_FROM` (a sender on a domain verified in Resend, such as `Scrap-Buzz <hello@scrap-buzz.com>`).
    - Without the key the form says it could not send and offers **"Send the same details by email"** (a mailto with everything filled in), so no enquiry is lost.
- **2026-12-27:** **Gifly moved to its own address: https://gifly.scrap-buzz.com** (owner's request).
  - **Why it stays on Vercel:**
    - Gifly (repo `Sparda07/GIfly`, local folder `E:\SaaS\links`, Vercel project `g-ifly`) uses a Vercel **Python** function (`api/resolve.py`, yt-dlp) for Facebook, Instagram and X downloads. That cannot run on Cloudflare Workers.
    - So only the address moved. The app, its code and its Vercel deploys are unchanged.
  - **What was done:**
    - In Vercel (g-ifly > Settings > Domains), `gifly.scrap-buzz.com` was added to Production.
    - In Cloudflare DNS, a CNAME `gifly` was added pointing to `0d5fa519aab4d07f.vercel-dns-017.com`, **DNS only** (proxy off, as Vercel asks). Vercel issued the SSL certificate.
    - The old `g-ifly.vercel.app` now redirects (308) to `gifly.scrap-buzz.com`, keeping the path.
    - The website's Gifly links (nav footer, home Products card, `/products`) now point to the new address.
  - **Checked:**
    - `https://gifly.scrap-buzz.com/` and `/contact` answer 200, and the page renders in Chrome.
    - `/api/resolve` (the Python function) answers. It gives 400 for an empty link, as it should; a real video download was not tried.
    - `http://` goes to `https://`, and the old address redirects.
  - **Notes for later:**
    - Clerk in Gifly is still a development instance, which works on any domain. A Clerk production instance needs a domain we own, and gifly.scrap-buzz.com now is one.
    - When the YouTube media worker is hosted, its `ALLOWED_ORIGIN` must include `https://gifly.scrap-buzz.com`.
    - `/favicon.ico` on Gifly answers 404; this was already so on the old address.
  - **Also noticed:**
    - Vercel still has a project **`scrapbuzz`** connected to `Sparda07/scrapbuzz`, left from the earlier Vercel plan. It builds every push and serves a second copy of this website at `scrapbuzz.vercel.app`.
    - The real site is on Cloudflare. **The owner chose to keep that Vercel project as it is** (2026-12-27).
- **2026-12-27:** **Hosting moved to Cloudflare** (owner's request: "go live today; Cloudflare is logged in"). Vercel is no longer the plan.
  - **Why Cloudflare:** the domain `scrap-buzz.com` is already on the owner's Cloudflare account (free plan). Its DNS only had the Zoho mail records (3 MX, SPF, DKIM, Zoho verification), so there was no old website to clash with and mail is untouched.
  - **How it runs:** as a Cloudflare **Worker** named `scrap-buzz`, built with the OpenNext adapter (`@opennextjs/cloudflare` 1.21.2, with `wrangler` 4.177). Next.js's own docs point to this for Cloudflare.
  - **Files added:**
    - `wrangler.jsonc`: the worker's name, `nodejs_compat`, static assets, the custom domains `scrap-buzz.com` and `www.scrap-buzz.com`, `CONTACT_TO` = info@scrap-buzz.com, logs on. `workers_dev` is off.
    - `open-next.config.ts`: every page is prerendered and nothing revalidates, so pages come from the worker's static assets. No R2 bucket is needed (R2 would ask for a card).
    - `public/_headers`: files under `/_next/static/` are cached for a year.
  - **Redirect:** `www.scrap-buzz.com` redirects (308) to `scrap-buzz.com`, in `next.config.mjs`.
  - **Scripts:**
    - `npm run preview` builds and runs the Cloudflare version locally.
    - `npm run deploy` builds and puts it live.
    - `.open-next` and `.wrangler` are ignored by git.
  - **Contact route:** now reads the visitor's address from Cloudflare's `cf-connecting-ip` header. Its notes say where to set the key in Cloudflare.
  - **Checked locally on Cloudflare's own runtime (wrangler dev):**
    - All 7 pages answer 200, an unknown page 404, and the www redirect 308.
    - The form API answers 422 for bad input and 503 without the key.
    - The products waves draw.
    - The worker is 910 KiB gzipped. The free limit is 3 MiB.
  - **LIVE: https://scrap-buzz.com** (deployed 2026-12-27 with `npm run deploy` from the owner's PC).
    - Wrangler was signed in to the owner's Cloudflare account with only the permissions a deploy needs: Workers, routes, zone read and SSL. Billing, email, D1 and the rest were left out.
    - Cloudflare made the DNS records and certificates for both domains itself.
    - **Auto deploy is on** (owner's yes, 2026-12-27): the repo is connected to the worker through Cloudflare Workers Builds. **Every push to `main` builds and goes live by itself.**
      - Build command `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`, root `/`.
      - Pushes to other branches (`update/...`) do not build, because preview builds are off.
      - On GitHub, the "Cloudflare Workers and Pages" app is installed on Sparda07 with access to **only** the `scrapbuzz` repo.
      - Builds and their logs: Cloudflare > Workers & Pages > scrap-buzz > Deployments.
      - `npm run deploy` from the PC still works for a deploy by hand.
    - **Contact form email (2026-12-27):**
      - `scrap-buzz.com` was added in Resend (account ismailankur229, region Tokyo, manual DNS setup; Auto configure was not used, so Resend has no access to Cloudflare).
      - DNS records added in Cloudflare, all DNS only: `send` CNAME `send.forge.rmta.net`, `rsend` CNAME `rsend-apne1.forge.rmta.net`, `resend._domainkey` TXT (DKIM) and `_dmarc` TXT `v=DMARC1; p=none;` (watch only). Resend's receiving record was left out because it would clash with Zoho; the Zoho records are untouched.
      - `CONTACT_FROM` = `Scrap-Buzz website <website@scrap-buzz.com>` is set in `wrangler.jsonc`, next to `CONTACT_TO`.
      - **The owner adds `RESEND_API_KEY` themselves**, as a Secret in Cloudflare (Workers & Pages > scrap-buzz > Settings > Variables and Secrets). The key file `resendapi.txt` sits in the project folder: it is kept out of git on this PC (`.git/info/exclude`) and was never committed.
      - **Works (tested 2026-12-27):** the owner added the key. A test enquiry sent through the live form on https://scrap-buzz.com/contact ("Website test, Website setup test (please ignore)", reply-to test@example.com) showed the thank-you message. Resend lists it as **Delivered** to info@scrap-buzz.com.
    - **Always Use HTTPS is on** (owner's yes, 2026-12-27): `http://` answers 301 to `https://`. `http://www` reaches `https://scrap-buzz.com` in 2 hops, with no loops.
  - **Checked on the live site:**
    - All 7 pages answer 200, an unknown page 404, and www.scrap-buzz.com 308 to scrap-buzz.com.
    - The form API answers 422 for bad input and 503 (no key yet).
    - In Chrome, no failed files and the products waves draw.
  - **Still to do:**

## 6. Website: current state (landing page v2)

**How to run:** in `e:\scrap-buzz\website`, run `npm run dev` (development) or `npm run build` then `npm start`. Opens at http://localhost:3000.

**Files**
- `app/page.tsx`: all the landing page sections
- `app/globals.css`: tokens (brand colours in OKLCH) and all styles; line 1 is the Hallmark stamp
- `app/layout.tsx`: fonts (Outfit 600, Inter 400/600), title and meta
- `lib/sb-core.js`: copy of the brand kit builder; `lib/brand.ts`: its server wrapper (emblem, lockup, icons)
- `components/HeroShards.tsx`: the hero background (loads AeroShards in the browser only, brand colours, hides itself without WebGPU)
- `components/aero/AeroShards.jsx` + `.css`: the owner's glass-shard component (vgpu, WebGPU); only change: `prepared()` around each shader
- `components/SiteChrome.tsx`: shared nav (Services/Products/Blog/Contact, linking to /services, /products, /blog, /contact) and footer
- `app/services/page.tsx`, `app/products/page.tsx`: the Services and Products pages
- `components/home/Shared.tsx`: the hub, Pick a service and Products sections, shared by the pages
- `app/blog/page.tsx`: placeholder blog page (until the CMS)
- `components/HeroEmblem.tsx`: the services circuit stage (blocks assemble, the circuit loop, the phone list, pause button)
- `lib/brand.ts` → `heroStage()`: builds the circuit SVG and its CSS keyframes from the brand pulse timings (loop `SB.MOTION.C = 10`). Positions: `STAGE` (1200×460), `SH` (S height), `NX/NY` (nodes), `SPEED`, `FADE_START/FADE_END`
- `components/ServiceSpin.tsx`: "Pick a service", one turning card per service with floating sample screens
- `components/ServiceExplorer.tsx` + `components/ServicePreviews.tsx`: the /services explorer (pick a card, see the front and back sample)
- `components/StartForm.tsx`: contact form (**not connected yet**: `data-endpoint` is empty and the form says nothing was sent)
- `components/Reveal.tsx`: the page's one scroll reveal
- `public/`: favicon, apple-touch-icon, icon-512, og-image (from the brand folder)

**Sections**
1. Nav: a floating glass pill (round S mark plus Services / Products / Blog / Contact), with a light running round its border
1b. Hero: "Start a business. We build the rest." at the bottom left, over the AeroShards glass shards (full first screen); **the hero always stays**
2. Services (`#services`): a bento of Websites, CRM & ERP and Social (a month calendar), each with a live mini UI
3. Modules: a keyboard of 24 keys, tilted, sitting up on scroll, with lit keys typed in turn
4. Statement, lit word by word, with "one system" in ember
5. Website build (`#websites`): sticky copy and promises on the left; Security, UI design, AI and Speed tiles on the right
6. Social (`#social`): 5 steps on a line that fills on scroll
7. Clients (`#clients`): a drifting strip of client names (now PitStop 1216, linked); no screenshot
   Design rule: no rails and no dashed lines; space and surfaces separate the sections. Take only motion from references, never layouts.
8. Hub (`#hub`): the S chip, 6 terms, 6 deliverables, light running out
9. Pick a service: a turning card per service (5), auto-playing, with a list to pick from
10. One team (light band)
12. Products
13. (Contact form moved to `/contact`)
14. Footer

**Still to fill in (slots on the page)**
- [x] Email: info@scrap-buzz.com (in the footer, on /contact and on the legal pages)
- [ ] WhatsApp, Instagram and Facebook links (put each one in `href` in `lib/contact.ts`; the footer tile turns into a link by itself)
- [ ] Have a lawyer read /privacy and /terms, and add the company's legal name, address and which country's law applies
- [x] Live client site: PitStop 1216, https://pitstop1216.com/ (screenshot captured)
- [ ] **A quote from PitStop 1216** (their own words, plus the person's name and role)
- [ ] Confirm the website promises: SSL, daily backups, firewall, "you own the code"
- [ ] Whether the 2 in-progress projects can be shown
- [x] Domain: live on https://scrap-buzz.com (Cloudflare Worker `scrap-buzz`, since 2026-12-27)
- [x] Where the form sends: email through Resend (`app/api/contact/route.ts`)
- [x] In Cloudflare: `RESEND_API_KEY` added as a secret; the form emails info@scrap-buzz.com (tested, delivered) (and verify scrap-buzz.com in Resend so `CONTACT_FROM` can use it)
- [x] Product names: Gifly (live), Pharchem (coming soon)
- [ ] Pharchem: a line on what it does, and a screenshot when ready
- [ ] Gifly's own domain, when it has one

**Known checker notes (sloplint, after v2):** FAIL 58 (demo text, as before) and FAIL 73 (the hidden list under the circuit, waived); REFLEX 39b, 59, 77, 81, and 44c (a false alarm: the checker's browser cannot see the WebGPU canvas that fills the hero). Earlier: 1 FAIL (about 109 words on the services screen, most of it sample text inside the demos), 5 REFLEX (36px buttons inside the samples, the emblem counted as an "illustration", empty client screenshots, two short sections: One team and Products). Everything else passes.

## 7. Tools
- Design skills: taste-skill (design-taste-frontend, taste-copywriting), emil (animate, improve-animations, review-animations, emil-design-eng and others), hallmark
- Node v22.21.0 and npm 11.21.0 are installed
