export type Accent = "blue" | "violet" | "teal";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; text: string; accent?: Accent }
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption?: string };

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  accent: Accent;
  author: string;
  heroImage: string;
  /** Which service this article supports. Drives the sticky sidebar CTA. */
  relatedService?:
    | "websites"
    | "consultancy"
    | "automation-ai"
    | "seo"
    | "marketing"
    | "design";
  body: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "how-to-choose-a-wordpress-maintenance-company",
    category: "Websites",
    title: "How to choose a WordPress maintenance company",
    excerpt: "What a WordPress maintenance plan should include, the questions to ask about updates, backups, hosting and notice, what the monthly report should show, and when you don't need a company at all.",
    date: "Jan 2027",
    readTime: "7 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/how-to-choose-a-wordpress-maintenance-company.jpg",
    relatedService: "websites",
    body: [
      { type: "p", text: "Choosing a WordPress maintenance company is mostly about finding out what happens after the updates run: who checks the site, how far back the backups go and who fixes it when something breaks at 8pm on a Friday. This guide covers what a plan should include, the questions to ask and what the monthly report should show. We sell WordPress [care plans](/care-plans), so we have an interest in the answer, and there's a section near the end on when you don't need a company at all." },
      { type: "callout", accent: "blue", text: "A good WordPress maintenance company runs updates on a set schedule and checks the site afterwards, keeps daily backups and has tested restoring them, tells you who fixes problems out of hours, and lets you leave on a month's notice. Ask each company those four things before you compare prices." },
      { type: "h2", text: "What a plan should include" },
      { type: "p", text: "Most plans list the same headings, so read what sits under each one. At the least you want:" },
      { type: "ul", items: [
        "Updates to WordPress, the theme and the plugins, on a schedule you know.",
        "Daily backups, stored away from the server the site runs on.",
        "Uptime monitoring, so someone hears about it when the site goes down.",
        "Security checks, and a named person who deals with anything they find.",
        "A short report each month saying what was done.",
      ] },
      { type: "p", text: "Some plans add speed checks, broken link checks or a test of your forms. Those are worth having on a site that takes enquiries or orders. A brochure site that hasn't changed in two years probably doesn't need them." },
      { type: "h2", text: "How often updates run, and who checks afterwards" },
      { type: "p", text: "Ask how often updates are applied. Monthly is common for a site that rarely changes. Busier sites, or sites with a lot of plugins, are usually better on a two-week or weekly cycle, because a plugin with a known hole in it can be targeted within days of the fix coming out." },
      { type: "p", text: "Then ask what happens after the update. Clicking \"update all\" takes seconds, and anyone can do that. The useful part is someone opening the site afterwards, checking the main pages, sending a test through the contact form and, on a shop, putting something in the basket. Ask whether a person does that or a script does, and what they do when an update breaks something. Our own plans run updates monthly, every two weeks or weekly depending on the plan, and we look over the site after each round." },
      { type: "p", text: "If you're not sure how out of date your site is now, our guide to [checking a website for PHP vulnerabilities](/the-gro/how-to-check-website-php-vulnerabilities) shows how to find out without logging in." },
      { type: "h2", text: "Backups" },
      { type: "p", text: "Three questions matter here. How often are they taken, how long are they kept, and has anyone ever restored one?" },
      { type: "p", text: "Daily is the norm. How long they're kept matters more than people expect. If a site was quietly hacked three weeks ago and nobody noticed, a backup kept for seven days is no use, because every copy has the problem in it. Ours are kept for 30, 60 or 90 days depending on the plan." },
      { type: "p", text: "Ask where the backups are stored. A copy on the same server as the site goes down with the site. And ask when the company last restored one for a client and how long it took. A backup that has never been tested might not work when you need it." },
      { type: "h2", text: "What happens out of hours" },
      { type: "p", text: "Most small companies, us included, watch the site all day and night but only fix things during working hours. Ours checks every 5 minutes. When it goes down at 10pm we get the alert, but the fixing starts the next working morning (Monday to Thursday 9 to 4.30, Friday 9 to 3.30)." },
      { type: "p", text: "That's fine for a lot of businesses and a problem for some. If your site takes most of its orders in the evening or at weekends, ask for the response times in writing, and ask whether out-of-hours cover costs extra. Be wary of a cheap plan that promises a fix within the hour, every hour of the week. Find out who that person is." },
      { type: "h2", text: "Hosting, and who owns it" },
      { type: "p", text: "Some plans include hosting and some don't. Neither is wrong, but you should know which you're buying." },
      { type: "p", text: "If hosting is included, a problem with the server is the company's to sort out, so you don't end up with the host and the developer each blaming the other. Our WordPress plans work this way. The thing to check is what happens if you leave. You should be able to take a full copy of the site and its database to another host, and the domain should be registered in your name, not the company's." },
      { type: "p", text: "If hosting isn't included, ask which hosts they're happy to work with, and who you call when the server goes down." },
      { type: "h2", text: "Small changes" },
      { type: "p", text: "Text edits, a new page or swapping a banner are the jobs that come up most months. Some plans include a set amount of time for them and some charge by the hour. Ours don't include any development time on WordPress plans, so changes are quoted before we start." },
      { type: "p", text: "Ask how changes are requested, how long they take to start, and what happens to unused time at the end of the month. Time that disappears every month isn't much use if you only need changes in March." },
      { type: "h2", text: "Notice period and contract length" },
      { type: "p", text: "A twelve-month contract on a maintenance plan is hard to justify. You're paying for ongoing work, and if it isn't being done well you should be able to leave. Look for month to month, or a short minimum term with a month's notice after it. Ours are month to month." },
      { type: "p", text: "Read what you get when you leave. That should include the site files, the database, logins for everything and any licences paid for in your name." },
      { type: "h2", text: "Taking on a site someone else built" },
      { type: "p", text: "If you're moving from another developer, a good company will want to look through the site before quoting. That means the theme, the plugins, the hosting and how out of date it is. Some sites need tidying first: abandoned plugins replaced, a theme updated, a PHP version brought up to date." },
      { type: "p", text: "That's normal, and it should be priced as a separate one-off job. Be cautious of a company that quotes a monthly fee for a site it hasn't looked at. We check over every site we didn't build before we take it on." },
      { type: "h2", text: "What the monthly report should show" },
      { type: "p", text: "The report is how you know you're getting what you pay for. It doesn't need to be long. It should list what was updated, any problems and what was done about them, uptime for the month, the backups that ran, and any time used on changes." },
      { type: "p", text: "Ask to see an example before you sign up. A report that only says \"all updates completed\" doesn't tell you much." },
      { type: "h2", text: "When you don't need a company at all" },
      { type: "p", text: "If your site has a handful of plugins, rarely changes and someone in the business is comfortable logging in once a month, you can do this yourself. Use a good host with daily backups, turn on automatic updates for minor WordPress releases, and check the site after every update." },
      { type: "p", text: "It's harder to keep up once the site takes payments, has a lot of plugins, or nobody has time to look at it. That's when a plan is usually worth it." },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Make a list of the plugins on your site, note who hosts it and who owns the domain, and put the same questions to two or three companies. If you'd like us to be one of them, our [care plans](/care-plans) page covers what's in each plan, and our [WordPress websites](/services/websites/wordpress) page covers the builds we do." },
    ],
  },
  {
    slug: "nano-banana-pro-vs-nano-banana-3",
    category: "AI",
    title: "Nano Banana Pro vs Nano Banana 3 on real product photos",
    excerpt:
      "We ran the same product shots through Nano Banana Pro and Nano Banana 3 on launch day and judged them on product accuracy, background swaps, colour changes, speed and cost per image.",
    date: "Dec 2026",
    readTime: "8 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/nano-banana-pro-vs-nano-banana-3.jpg",
    relatedService: "automation-ai",
    body: [
      { type: "p", text: "Google released Nano Banana 3 on 8 December 2026, in the Gemini app, Google AI Studio, Adobe and Figma. If you already make product images with Nano Banana Pro, the obvious question is whether to switch. We cared about one thing more than the rest, which is whether the product comes out accurate, because a lifestyle photo is no use to a shop if the logo is wrong." },
      { type: "p", text: "We tested both through the Gemini API on launch day, using the same three white-background product shots from [BerryMae](/work/berrymae), a phone case brand whose shop we built. One is a phone case with a repeating BM monogram and a BERRYMAE label. The others are a burgundy tumbler with a small wordmark near the base and a washed grey cap with BERRYMAE embroidered in an arch. Both models got the same prompts at 2K, and we checked every image at full size." },
      { type: "callout", accent: "violet", text: "Nano Banana 3 won on product accuracy. It kept the branding right in all six of its scenes, where four of Pro's six had something wrong with the product. It also kept the product in place when we swapped the background, and it's faster and cheaper per image. Colour changes on a white background were a draw. Pro still makes good images, but we'd use Nano Banana 3 for anything with a logo on it." },
      { type: "h2", text: "Product accuracy" },
      { type: "p", text: "The first test asked each model to put the product on a light oak cafe table by a window, shot on an iPhone, without changing its shape, colour, text or logo. We ran it twice for each product on each model." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/tumbler-scene.jpg", width: 1824, height: 750, alt: "A burgundy BerryMae tumbler on white, then the same tumbler on a cafe table made by Nano Banana 3, then a version by Nano Banana Pro with two tumblers and no wordmark", caption: "The original shot, then Nano Banana 3, then Nano Banana Pro. Pro dropped the wordmark and added a second tumbler." },
      { type: "p", text: "Nano Banana 3 got the details right on all six. The embroidery on the cap stayed an arch with the heart under it, the BM pattern on the case kept its rows, and the tumbler's wordmark stayed the same size in the same place. The camera layout on the case matched the real one in both runs." },
      { type: "p", text: "Nano Banana Pro lost the tumbler's wordmark in the first run and put a second tumbler next to it. In the second run it mirrored the phone case, so the cameras ended up on the wrong side. Both of its caps came out a much darker grey, close to black, which matters if you sell the same cap in several colours and customers are choosing between them." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/case-scene.jpg", width: 1824, height: 750, alt: "A burgundy BM monogram phone case on white, then on a cafe table by Nano Banana 3, then by Nano Banana Pro with the camera module on the wrong side", caption: "Nano Banana 3 kept the cameras top left. Pro mirrored the case." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/cap-scene.jpg", width: 1824, height: 750, alt: "A grey BerryMae cap on white, then on a cafe table by Nano Banana 3, then a darker version of the cap by Nano Banana Pro", caption: "Both kept the lettering on the cap. Pro made the grey much darker." },
      { type: "p", text: "Neither model gave us a brand's look from a one-line prompt. The scenes from both read like stock photos of a cafe, with a coffee cup or a newspaper on every table, so you'd need longer prompts with the props and places the brand already uses." },
      { type: "h2", text: "Swapping the background" },
      { type: "p", text: "Here the product should stay where it is while only the white background changes. Nano Banana 3 can take a black and white mask and edit only the white part, which Pro can't do. We ran Nano Banana 3 with a mask, Nano Banana 3 with a prompt only, and Pro with the same prompt, then compared the product pixels in each with the original." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/swap-tumbler.jpg", width: 1836, height: 450, alt: "The tumbler on white, then three cafe backgrounds: Nano Banana 3 with a mask, Nano Banana 3 with a prompt, and Nano Banana Pro, where the tumbler has moved and shrunk", caption: "Left to right: the original, Nano Banana 3 with a mask, Nano Banana 3 with a prompt, Nano Banana Pro." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/swap-cap.jpg", width: 1836, height: 450, alt: "The grey cap on white, then three cafe backgrounds: Nano Banana 3 with a mask, Nano Banana 3 with a prompt, and Nano Banana Pro, where the cap is smaller, darker and turned", caption: "Same order. Pro redrew the cap smaller, darker and at a new angle." },
      { type: "p", text: "With the mask, the product came back identical apart from the tiny differences you get from saving a file twice. Without one, Nano Banana 3 still kept all three products in the same place at the same size, and very close to the original. Pro left the phone case alone but redrew the tumbler and the cap smaller and further back, and the cap came out darker again." },
      { type: "p", text: "The masked version has one weakness. The product keeps its studio lighting, so it can look placed on the table rather than photographed there. For a lifestyle shot we'd use the prompt-only version, and keep the mask for listing images where the product has to be exact." },
      { type: "h2", text: "Changing a colour" },
      { type: "p", text: "We asked both models to turn the tumbler blush pink (#E8B4B8) and the cap navy, keeping the white background and the branding. This was a draw. Each kept the wordmark, the embroidery and the shape, and the pinks landed within a few shades of the one we asked for. The only difference we found was a faint grey cast in one corner of Pro's white background on the cap." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/colour.jpg", width: 1374, height: 912, alt: "The burgundy tumbler and grey cap, with pink and navy versions made by Nano Banana 3 and by Nano Banana Pro", caption: "The originals, then Nano Banana 3, then Nano Banana Pro." },
      { type: "h2", text: "Layers (Nano Banana 3 only)" },
      { type: "p", text: "Splitting a photo into layers is the feature Google is leading with, and Pro doesn't have it. Over the API you ask for three to six layers and get back separate PNG files, with the background first and the gaps filled in, then each object on a transparent background. We asked for four layers from one of the tumbler scenes and had them in about two minutes." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/tumbler-layers.jpg", width: 1824, height: 750, alt: "The cafe photo of the tumbler, the background layer with the tumbler removed and the gap filled, and the tumbler on its own as a separate layer", caption: "The original, the background layer and the tumbler layer." },
      { type: "p", text: "The filled-in background was very good, with no trace of where the tumbler had stood. Putting the layers back together showed two faults. The tumbler's shadow had gone with it, so it floated a few millimetres above the table, and the layers came back in an order that put the notebook in front of the tumbler when it should sit behind. We recoloured the tumbler layer pink and it kept its wordmark, but it still floated. A plain prompt on the flat photo did the same colour change with the shadow intact. Both faults are quick to fix in Photoshop or Figma, which is where Google expects most people to use layers." },
      { type: "figure", src: "/articles/nano-banana-pro-vs-nano-banana-3/tumbler-colour.jpg", width: 1824, height: 750, alt: "The burgundy tumbler, a pink version made by recolouring its layer, and a pink version made with a plain prompt on the flat photo", caption: "The original, the recoloured layer put back in, and a plain prompt edit. The layer version lost its shadow." },
      { type: "h2", text: "Speed" },
      { type: "p", text: "Across all our runs, a 2K image took Nano Banana 3 between 12 and 22 seconds and Nano Banana Pro between 17 and 25. A layer split took Nano Banana 3 between one and a half and two minutes." },
      { type: "h2", text: "Cost per image" },
      { type: "p", text: "Google's [Gemini API pricing page](https://aistudio.google.com/docs/pricing) lists these prices per image, in US dollars, when we checked on 8 December 2026:" },
      { type: "ul", items: [
        "Nano Banana 3: $0.0336 at 1K, $0.0504 at 2K, $0.113 at 4K and $0.3402 at 8K",
        "Nano Banana Pro: $0.134 at 1K or 2K and $0.24 at 4K",
      ] },
      { type: "p", text: "That makes a 2K image from Nano Banana 3 well under half the price of one from Pro. Google also lists Batch prices for Nano Banana 3 at half the standard rate, if you can wait for the results, and there's no free tier for it on the API. Both models also charge for their thinking, and with that added our 2K images from Nano Banana 3 came to about 6 cents each. Every test in this article cost under $4 in total." },
      { type: "h2", text: "SynthID and Content Credentials" },
      { type: "p", text: "Google says every image Nano Banana 3 makes or edits carries its SynthID watermark, which you can't see, and C2PA Content Credentials, which record that the image came from Google's AI. The files we downloaded from both models had Content Credentials data in them. Google also says anyone can check an image in the Gemini app, Google Search or Chrome, or with its [SynthID Detector](https://synthid.com/)." },
      { type: "p", text: "For a shop, that means a generated scene can be identified as AI. We're fine with that for extra scene images as long as the product is right, but we'd keep the main product photo a real photo of the real item, since that's the one customers compare with what arrives." },
      { type: "h2", text: "Which one we'd use for which job" },
      { type: "ul", items: [
        "Putting a branded product into a lifestyle scene: Nano Banana 3. It was the only one of the two that kept every logo and letter right.",
        "Swapping a background where the product must not change: Nano Banana 3 with a mask.",
        "A lifestyle background that looks lit by the room: Nano Banana 3 with a prompt and no mask.",
        "Colour variants on a white background: either. They were level in our test, and Nano Banana 3 costs less.",
        "Splitting a photo into layers to finish by hand in Photoshop or Figma: Nano Banana 3, as Pro can't do it. Expect to fix shadows and layer order.",
        "Images with no product in them, such as mood shots: either will do, though Nano Banana 3 costs less.",
      ] },
      { type: "p", text: "Whichever you use, check every image at full size before it goes on a product page. One wrong letter on a branded product is worse than having no lifestyle photo at all." },
      { type: "p", text: "With a big catalogue, most of the work is in the prompts and in checking every image before it reaches the shop, more than in the model. Image pipelines that turn product shots into consistent lifestyle and listing images are one of the tools we build as part of our [automation and AI](/services/automation-ai) work. If your shop runs on Shopify, [our Shopify page](/services/websites/shopify) covers the shop side. You can see the other tools we've built on the [automation and AI](/services/automation-ai) page, or [get in touch](/contact) and tell us how many products you've got." },
    ],
  },
  {
    slug: "shopify-plus-pricing",
    category: "Websites",
    title: "Shopify Plus pricing, and when it's worth it",
    excerpt: "What Shopify Plus costs at the time of writing, how its fees compare with the standard plans, what the extra money buys and when a UK brand should pay it.",
    date: "Dec 2026",
    readTime: "5 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/shopify-plus-pricing.jpg",
    relatedService: "websites",
    body: [
      { type: "p", text: "Shopify Plus is Shopify's top plan, aimed at larger shops, trade sellers and brands selling in several countries. The jump in price from the standard plans is big, so it's worth knowing what you'd get for the money before anyone suggests it. The figures below come from Shopify's own [Plus pricing page](https://www.shopify.com/plus/pricing) at the time of writing (December 2026). Check that page before you decide, because Shopify changes its prices." },
      { type: "callout", accent: "blue", text: "Shopify lists Plus from £1,800 a month, against £344 a month for Advanced, the biggest standard plan, both paid monthly. For most brands turning over less than £2 million, that gap pays for features they won't use. Plus earns its fee when you sell to trade customers at scale, run shops for several countries, need the checkout to work differently or rely on big scheduled launches." },
      { type: "h2", text: "What Shopify Plus costs" },
      { type: "p", text: "Shopify's page says Plus starts at £1,800 a month on monthly billing. Its FAQ mentions 1-year and 3-year Plus subscriptions without listing prices for them, and the page doesn't say how the fee changes as a shop grows. If you're seriously looking at Plus, ask Shopify for a quote at your own sales volume and term." },
      { type: "p", text: "Here are the standard plans from the same page for comparison, in pounds a month:" },
      { type: "ul", items: [
        "Basic: £25 paid monthly, or £19 a month paid yearly.",
        "Grow: £65 paid monthly, or £49 a month paid yearly.",
        "Advanced: £344 paid monthly, or £259 a month paid yearly.",
        "Plus: from £1,800 paid monthly. No yearly price is shown.",
      ] },
      { type: "p", text: "Shopify says there are no setup fees on any plan. Apps, the theme, payment fees and whoever builds the shop cost extra on every plan, Plus included." },
      { type: "h2", text: "Payment and transaction fees" },
      { type: "p", text: "On Shopify Payments, the Plus rate for online card payments in the UK is listed from 1.3% + 25p. If you use another payment provider, Shopify charges its own transaction fee on top of what the provider charges, and that fee drops with each plan:" },
      { type: "ul", items: [
        "Basic: 2%",
        "Grow: 1%",
        "Advanced: 0.6%",
        "Plus: 0.2%",
      ] },
      { type: "p", text: "Going from Advanced to Plus adds £1,456 a month on monthly billing and takes 0.4% off that fee. On fees alone, the switch only pays for itself at about £364,000 of sales a month through a third-party provider, around £4.4 million a year. On Shopify Payments, run the same sum with the card rates for your plan and your own mix of cards. Below that kind of size, fees won't justify Plus by themselves." },
      { type: "h2", text: "What Plus adds" },
      { type: "p", text: "Shopify's comparison table lists these for Plus:" },
      { type: "ul", items: [
        "Unlimited B2B catalogues, where the standard plans allow up to 3. A catalogue is a price list you can give to a group of trade customers.",
        "Up to 9 expansion stores included, which brands use for separate country or wholesale shops.",
        "Full checkout customisation, and custom functions for things like delivery, discount and payment rules.",
        "Unlimited staff accounts (Advanced has 15) and up to 200 stock locations (the standard plans have 10).",
        "Higher API limits, which matter when a shop syncs a lot of data with a stock, order or accounts system.",
        "A high-volume checkout, bot protection and priority 24/7 phone support.",
      ] },
      { type: "p", text: "Launchpad, Shopify's tool for scheduling sales, product drops and theme changes to go live at a set time, is also a Plus feature." },
      { type: "h2", text: "When Plus is worth it" },
      { type: "p", text: "We think Plus earns its fee in four situations." },
      { type: "ul", items: [
        "You sell to trade or wholesale customers in volume and need their own prices, payment terms and ordering in the same shop as your retail customers.",
        "You run shops for several countries or brands and want them under one plan, using the expansion stores.",
        "Your checkout has to do something the standard plans won't allow, such as delivery or payment rules specific to your business.",
        "You run big launches or sales that need to go live to the minute, or your traffic on those days is high enough for the high-volume checkout and bot protection to matter.",
      ] },
      { type: "p", text: "Turnover is a rough guide as well. Brands turning over less than £2 million rarely need Plus, because standard Shopify covers nearly everything a shop that size does, for a fraction of the monthly fee." },
      { type: "h2", text: "When it isn't" },
      { type: "p", text: "Plus won't make a shop faster or help it rank. Speed comes from the theme and the apps, and the same theme runs on any plan. If the shop is slow, look at the theme first. Our [Shopify page](/services/websites/shopify) covers theme rebuilds." },
      { type: "p", text: "If the case for Plus rests on features you might want one day, stay on Advanced and move when you need them. Upgrading is a change of plan, and your products, customers, orders and theme stay where they are. A Plus build also tends to cost more than a standard one, because there's more to set up. Be wary of anyone who starts the conversation with Plus when your shop doesn't need trade pricing, several countries or a custom checkout." },
      { type: "h2", text: "Working it out for your shop" },
      { type: "p", text: "Start with what the shop has to do over the next two years rather than with plan names. Write down your trade customers, the countries you sell to, what you'd change in the checkout and how many orders you take on your busiest day. If none of that points at a Plus feature, you have your answer. If some of it does, set the extra fee against the staff time, apps or second shop it would replace." },
      { type: "p", text: "For a second opinion before you sign up to a three-year term, our [consultancy](/services/consultancy) work covers platform decisions like this one, usually starting with an audit. Our guide to [what a website costs in the UK](/the-gro/how-much-does-a-website-cost-uk) gives market ranges for the build itself." },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Our [Shopify websites](/services/websites/shopify) page covers the shops we build on standard Shopify and on Plus, and the moves we've made from one to the other. If you're weighing up the switch, [get in touch](/contact) and we'll look at your shop on a free call." },
    ],
  },
  {
    slug: "how-to-choose-a-shopify-agency",
    category: "Shopify",
    title: "How to choose a Shopify agency in the UK",
    excerpt: "What to settle before you contact anyone, how to check an agency's work, the questions to ask, and what the contract should say about ownership, access and support.",
    date: "Dec 2026",
    readTime: "6 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/how-to-choose-a-shopify-agency.jpg",
    relatedService: "websites",
    body: [
      { type: "p", text: "Choosing a Shopify agency comes down to finding out who will do the work, what you will own at the end and what happens after launch. This guide covers what to settle before you contact anyone, where to look, how to check an agency's work and what to read in the contract. We're a Shopify agency, so we have an interest in the answer. We've tried to be fair to the alternatives, and there's a section on when we're the wrong choice." },
      { type: "callout", accent: "blue", text: "The short answer: write down what the shop has to do, shortlist three or four agencies whose live shops you've used on your own phone, ask who will build yours, and read the contract for ownership, access and support before you compare prices." },
      { type: "h2", text: "Before you contact anyone" },
      { type: "p", text: "Agencies quote against what you tell them, so a vague brief gets you prices you can't compare. A page of notes is enough. Cover these points:" },
      { type: "ul", items: [
        "How many products you sell, and whether they have variants, sizes, bundles or personalisation.",
        "Who buys from you: the public, trade customers, or both, and in which countries.",
        "What the shop has to connect to, such as your stock system, accounts, till, couriers and email platform.",
        "What's wrong with the current site, with figures if you have them.",
        "Who will run the shop day to day, and how confident they are with Shopify.",
        "Your budget range and the date you need to be live.",
      ] },
      { type: "h2", text: "Agency, freelancer or in-house" },
      { type: "ul", items: [
        "A freelancer suits a defined job, such as a theme change, a speed fix or a single feature. You deal with one person, and the price is usually lower. The risk is that one person covers design, code and testing, and there's no cover when they're away.",
        "An agency suits a new shop, a full rebuild or a move from another platform, where design, development, data and SEO all have to happen together.",
        "An in-house developer suits a shop with enough work to fill the week. Many businesses start with an agency for the build and hire later.",
      ] },
      { type: "h2", text: "Where to look" },
      { type: "p", text: "Shopify runs a [Partner Directory](https://www.shopify.com/partners/directory) where you can filter by location, service and industry. Profiles show details such as how long the partner has been with Shopify and some of their clients." },
      { type: "p", text: "The tiers on those profiles are changing. Shopify [announced in November](https://www.shopify.com/partners/blog/shopify-partner-program-tiers) that from 1 January 2027 they will be Silver, Gold, Platinum and Diamond, and that Select, Plus and Premier will retire. A tier is based on the sales of the shops a partner is credited with and how many shops that is: Silver needs $25,000 in sales and one shop, and Diamond needs $500 million and 25. It measures the size of an agency's clients, so a small studio can do good work at a low tier. We checked that page on 1 December 2026." },
      { type: "p", text: "Guides and lists of the best agencies are often written by agencies, and this is one of them. Treat them as a source of names to look into." },
      { type: "h2", text: "Check their live shops" },
      { type: "p", text: "Ask for three or four shops the agency built, and which ones it designed and which it only maintains. Then use each of them on your phone, as a customer would." },
      { type: "ul", items: [
        "Search for something, filter a collection, and add a product with options to the basket.",
        "Go as far as the checkout, and look at how delivery costs are shown.",
        "Run a product page through [PageSpeed Insights](https://pagespeed.web.dev). Do it on mobile, and test a product page as well as the home page.",
        "Check when the shop launched. A shop that has run for two years tells you more than one that launched last month.",
      ] },
      { type: "p", text: "Case studies should say what changed and how it was measured. For example, our [Gieves & Hawkes case study](/work/gieves-and-hawkes) gives the mobile speed score before and after the rebuild, 64 and 85, and the number of apps replaced with theme code, which was eight. Ask any agency for figures like those, and ask to speak to the client." },
      { type: "h2", text: "Questions to ask" },
      { type: "ol", items: [
        "Who will design and build the shop, and will we deal with them directly?",
        "Is any of the work subcontracted?",
        "Will you build a theme for us or adapt a bought one, and why?",
        "Which apps will the shop need, and what will they cost each month?",
        "How will you move our products, customers and orders, and how will you redirect our old addresses?",
        "How will you test the shop on phones before launch?",
        "What's included after launch, for how long, and what does it cost once that ends?",
        "What would make the price or the date change?",
      ] },
      { type: "p", text: "The answer on redirects matters if you're moving from another platform. Every old address that people or Google know about needs to point to its new page. If you haven't settled on Shopify yet, our guide to [WooCommerce or Shopify](/the-gro/woocommerce-or-shopify) compares the two." },
      { type: "h2", text: "Custom theme or bought theme" },
      { type: "p", text: "A bought theme costs less and is quicker to launch. It's a sensible choice for a small catalogue with standard needs, and a good agency will say so. A custom theme costs more and takes longer, and is worth it when the shop has to do something a bought theme can't, or when a bought theme has been extended so far that it's slow to load and hard to change. Our own rebuilds usually take 6 to 10 weeks, or 10 to 12 with heavier custom work." },
      { type: "h2", text: "Ownership and access" },
      { type: "p", text: "The shop should be in your name from the start. If the agency sets it up for you, Shopify's [own guidance](https://help.shopify.com/en/partners/manage-clients-stores/development-stores/hand-off-development-stores) is that ownership transfers to the client when the store is ready, and after that the merchant owns it." },
      { type: "p", text: "If you already have a store, the agency should ask for [collaborator access](https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts). You approve the request, you choose what they can see, and a collaborator doesn't count towards your store's user limit. Shopify's advice is to grant only the permissions the partner needs. You can remove the account when the work ends. Don't share your own login." },
      { type: "h2", text: "Reading the contract" },
      { type: "ul", items: [
        "Who owns the theme code, the custom apps and the design files, and when they pass to you.",
        "What the price covers, what counts as extra, and how extra work is agreed.",
        "Payment stages, and what they're tied to.",
        "How either side can end the work, and how much notice is needed.",
        "What support is included after launch, how quickly they reply, and what it costs. Our [care plans](/care-plans) are month to month, so ask anyone whether theirs are too.",
        "Which apps or services are in the agency's name. They should be in yours.",
      ] },
      { type: "h2", text: "When we're the wrong choice" },
      { type: "p", text: "We're a four-person studio in Bracknell. If you need a large team working on your shop at once, or staff in several time zones, a bigger agency will suit you better. If you only need one small change, a freelancer may cost less. And if your business turns over less than £2 million, you rarely need Shopify Plus, so be wary of anyone who starts there." },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Write the page of notes, pick three or four agencies and put the same questions to each. If you'd like us to be one of them, see our [Shopify websites](/services/websites/shopify) page for how we work and who we've built for, or [get in touch](/contact). The first call is free. We also work on shops built by someone else, starting with an audit of the theme and the apps, which is covered on the same [Shopify page](/services/websites/shopify)." },
    ],
  },
  {
    slug: "woocommerce-or-shopify",
    category: "Websites",
    title: "WooCommerce or Shopify: which suits a UK business?",
    excerpt: "An honest comparison of WooCommerce and Shopify for UK businesses: what drives the cost to build and run, apps and plugins, hosting, ease for staff, speed and SEO, and when each one is the better choice.",
    date: "Nov 2026",
    readTime: "6 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/woocommerce-or-shopify.jpg",
    relatedService: "websites",
    body: [
      { type: "p", text: "If you're planning a website that sells online, the choice usually comes down to WooCommerce or Shopify. WooCommerce is a free plugin that turns a WordPress site into a shop. Shopify is a hosted platform built for selling, which you pay for each month. Both run thousands of UK shops, and we build on both. This article sets out how they differ in cost, upkeep, ease of use, speed and SEO, and when each one is the better choice." },
      { type: "callout", accent: "violet", text: "The short answer: if selling online is the main job of your website, choose Shopify. It handles hosting, security, checkout and payments, and your team can run it without a developer. If your site is mostly content, such as services, articles and case studies, and you sell a little alongside, WooCommerce on WordPress keeps everything in one place and gives you more control." },
      { type: "h2", text: "How they differ" },
      { type: "p", text: "The main difference is who looks after the platform. With WooCommerce you own the whole stack: WordPress, the WooCommerce plugin, the theme, any other plugins and the hosting. You choose each part, and you're responsible for keeping it updated and secure. With Shopify, Shopify runs the platform. You pay for a monthly plan, Shopify keeps the servers, checkout and security up to date, and you add features through its app store." },
      { type: "p", text: "Most of the other differences follow from that." },
      { type: "h2", text: "What drives the cost to build and run" },
      { type: "p", text: "Neither platform is cheap or expensive on its own. What you pay depends on how much is custom and what it takes to keep running." },
      { type: "h3", text: "Building" },
      { type: "ul", items: [
        "Design and templates. A shop with a few templates and a standard product page costs less than one with configurators, bundles or trade pricing, on either platform.",
        "Features you need from day one. On Shopify many come from apps; on WooCommerce they come from plugins or custom code.",
        "Moving your data. Products, customers, orders and old URLs all have to be moved and redirected, whichever way you go.",
      ] },
      { type: "p", text: "Our own timelines: a Shopify rebuild usually takes 6 to 10 weeks, and a WordPress build 4 to 6 weeks. Sites with heavier custom work take longer on both." },
      { type: "h3", text: "Running" },
      { type: "ul", items: [
        "Shopify: a monthly plan, payment processing fees, and a monthly charge for most apps. Shopify lists its plans on its [pricing page](https://www.shopify.com/uk/pricing).",
        "WooCommerce: the plugin is free, but you pay for hosting, any paid plugins and extensions, payment processing, and someone to keep it all updated.",
      ] },
      { type: "p", text: "The running costs often end up closer than people expect. Shopify's arrive as a monthly bill. WooCommerce's are spread across hosting, plugin licences and the time spent on updates, so they're easier to underestimate. For what we charge, see our [Shopify websites](/services/websites/shopify) and [WordPress websites](/services/websites/wordpress) pages, or [get in touch](/contact)." },
      { type: "h2", text: "Apps and plugins" },
      { type: "p", text: "Both platforms rely on add-ons. Shopify's app store and the WordPress plugin directory each have thousands of options for reviews, subscriptions, email sign-ups, delivery and more." },
      { type: "p", text: "The risk is the same on both: every add-on brings more code, and too many slow the site down and make it harder to change. ANYPRINT's old WordPress site had been built up over years, with a heavy theme, a lot of plugins and render-blocking scripts. We rebuilt it with a custom theme and as few plugins as possible, and its mobile Lighthouse performance score went from 54 to 99. The same applies on Shopify: add an app because it does a job you need, and remove it when it stops." },
      { type: "h2", text: "Hosting, updates and security" },
      { type: "p", text: "Shopify includes hosting, security updates and card payment security in the plan. Nobody on your side has to update the platform." },
      { type: "p", text: "WooCommerce needs good hosting and regular updates to WordPress, WooCommerce, the theme and every plugin. Skipping them leaves the site exposed, and updating without testing can break the shop. Most businesses hand this to a developer or a care plan. Our [care plans](/care-plans) cover updates, backups and monitoring, with hosting included for WordPress and time each month for changes on Shopify." },
      { type: "h2", text: "Ease for your team" },
      { type: "p", text: "Shopify's admin is built around products, orders and customers, and most teams learn it quickly. Adding a product, issuing a refund or setting up a discount doesn't need a developer." },
      { type: "p", text: "WordPress is easier for content: pages, articles, case studies and landing pages. Its shop admin works well, but it sits inside a general-purpose system, so a busy order team can find it less direct. How easy either one is also depends on how it was built. Origin Architectural's previous WordPress site had been over-developed, and nothing could be edited without a developer. We moved them to Shopify with a lean theme and a simple content model, and every page can now be edited in under a minute." },
      { type: "h2", text: "Speed" },
      { type: "p", text: "Both can be fast and both can be slow. Shopify serves shops from its own infrastructure, which gives a reliable base, but heavy themes and too many apps still slow it down. WooCommerce's speed depends on the hosting, the theme and the plugins. A well-built site on either platform loads quickly on a phone, and a cluttered one is slow on both." },
      { type: "h2", text: "SEO" },
      { type: "p", text: "Neither platform ranks better on its own. Both let you set page titles, descriptions and clean URLs, both produce sitemaps, and both can carry product structured data. WordPress has the edge for content, as it was built for publishing, so it suits businesses that win customers through articles and guides. Shopify has a blog, but it's simpler." },
      { type: "p", text: "If you move from one to the other, keep or redirect every old URL. We moved Origin Architectural from WordPress to Shopify with no loss of rankings. What matters more than the platform is the work: fast pages, a clear page for each thing you sell, and content that answers the questions customers ask." },
      { type: "h2", text: "When WooCommerce is the better choice" },
      { type: "ul", items: [
        "Your site is mostly content, such as services, articles and case studies, and you sell a small range alongside.",
        "You already run WordPress and your team knows it.",
        "Your products and content are tied together in ways that are easier to build in WordPress.",
        "You want to own and host every part of the site yourself.",
      ] },
      { type: "h2", text: "When Shopify is the better choice" },
      { type: "ul", items: [
        "Selling online is the main job of the website.",
        "You have a large or growing catalogue, or sell in more than one country.",
        "You want hosting, security and checkout looked after for you.",
        "Your team needs to run the shop day to day without a developer.",
      ] },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Write down what the site has to do in its first year: how many products, how much content, who will run it and what it has to connect to. That usually makes the choice clear. If it doesn't, we're happy to talk it through. We build on both, so we'll tell you which we'd pick for your business and why. See our [Shopify websites](/services/websites/shopify) and [WordPress websites](/services/websites/wordpress) pages, or [get in touch](/contact)." },
    ],
  },
  {
    slug: "what-is-geo-aieo",
    category: "SEO",
    title: "What is GEO (AIEO), and does your business need it?",
    excerpt:
      "GEO, also called AIEO, is the work of getting your business named in answers from ChatGPT, Gemini, Perplexity, Copilot and Google's AI Overviews. What it involves, how it differs from SEO, how to measure it, and when it's worth doing.",
    date: "Nov 2026",
    readTime: "6 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/what-is-geo-aieo.jpg",
    relatedService: "seo",
    body: [
      {
        type: "p",
        text: "More people now ask ChatGPT, Gemini or Perplexity a question that they would once have typed into Google. Google itself answers many searches with an AI Overview before the first link. If you've had an agency email recently, you've probably seen the term GEO used to describe the work of showing up in those answers. You may also have seen AIEO, AIO, AI SEO or LLM SEO. They all describe the same job. This article explains what it is, how it differs from ordinary SEO, and whether your business needs it.",
      },
      {
        type: "callout",
        accent: "violet",
        text: "The short answer: GEO (generative engine optimisation), also called AIEO, means making it easy for AI tools to find your business, understand what you do and repeat it in their answers. It rests on the same foundations as SEO. Most businesses whose customers research before they buy should be doing it, but as part of their SEO, not as a separate project.",
      },
      { type: "h2", text: "What GEO means" },
      {
        type: "p",
        text: "The term comes from a 2023 research paper, [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), by a team that included researchers at Princeton. They tested how changes to a web page affect whether AI answer engines use it as a source. The name stuck, and agencies now use it for any work aimed at AI answers.",
      },
      {
        type: "p",
        text: "AIEO stands for AI engine optimisation and means the same thing. We use both names. In the UK more people search for GEO, but you'll see AIEO and AIO in plenty of proposals, so it helps to know they aren't different services.",
      },
      { type: "h2", text: "How AI tools decide what to say" },
      {
        type: "p",
        text: "An AI tool answers in one of two ways. It can answer from what it learnt in training, which is a large snapshot of the web taken at some point in the past. Or it can search the web as it answers, read a handful of pages and summarise them, usually with links to its sources. ChatGPT, Perplexity, Gemini and Copilot all search the web for many questions, and Google's AI Overviews are built from pages in Google's own index.",
      },
      {
        type: "p",
        text: "That matters because the second route uses search indexes. Copilot draws on Bing, so a site that Bing hasn't indexed is easy for it to miss. A page that Google can't crawl won't appear in an AI Overview. A lot of GEO is making sure the pages these tools read are the right ones, and that they say clearly what you do.",
      },
      { type: "h2", text: "How GEO differs from SEO" },
      {
        type: "p",
        text: "Most of the groundwork is shared. A site that loads quickly, can be crawled, has a clear page for each service and answers real questions will do better in Google and in AI answers. The differences are in what you aim for and how you measure it.",
      },
      {
        type: "ul",
        items: [
          "The result is a mention, not a position. In Google you rank somewhere on a page of links. In an AI answer you are either named or you aren't, sometimes with a link and sometimes without.",
          "The answer is a summary. AI tools pick out short, quotable statements, so a page that buries what you do under three paragraphs of introduction gives them less to work with.",
          "Other sites count for more. AI tools lean on what directories, reviews, press and other businesses say about you, not only on your own pages.",
          "Bing matters more than it used to, because of Copilot.",
          "Results move around. Ask the same question twice and you may get two different answers. That makes single checks unreliable.",
        ],
      },
      { type: "h2", text: "What GEO work involves" },
      {
        type: "ul",
        items: [
          "A direct answer at the top of each important page: what the business does, who it suits and where, in 40 to 60 words.",
          "Facts that are the same everywhere. Your name, address, services and how long you've traded should match on your site, your Google Business Profile, Bing Places and the directories that list you.",
          "Structured data, so your business, services, articles and FAQs are labelled in a way machines can read.",
          "Pages that answer the questions your customers ask, with specifics such as timescales, examples and named clients, rather than general claims.",
          "Honest mentions elsewhere: directory listings, reviews from real customers and coverage that has a reason to exist. Planted reviews and paid link schemes are a risk.",
          "Access. Check that your robots.txt doesn't block AI crawlers by accident, that your site works without relying on JavaScript to show its main text, and that it's added to Bing Webmaster Tools.",
        ],
      },
      {
        type: "p",
        text: "None of this is exotic. It's mostly good SEO written with a clearer purpose. That's why we offer it as part of our [SEO service](/services/seo) rather than as a separate product.",
      },
      { type: "h2", text: "How to measure it" },
      {
        type: "p",
        text: "There's no ranking report for AI answers, so measurement needs some discipline.",
      },
      {
        type: "ol",
        items: [
          "Write down 15 to 20 questions a customer might ask, such as \"who builds Shopify sites near Reading?\". Keep the wording fixed.",
          "Each month, ask each question in the same tools, signed out where you can, and note whether you're named, whether you're linked and who else appears.",
          "Look at the trend over several months, not one result.",
          "Add your site to Bing Webmaster Tools. Its AI Performance report, currently in preview, shows when your pages are cited in Copilot answers.",
          "Check your analytics for visits from chatgpt.com, perplexity.ai and similar sources. Treat the numbers as a minimum, because analytics only counts visitors who accept cookies.",
          "Ask new enquiries how they found you, with AI tools as one of the options. It's the most direct evidence you'll get.",
        ],
      },
      { type: "h2", text: "What GEO can't do" },
      {
        type: "p",
        text: "Nobody can guarantee that ChatGPT or any other tool will name your business. The tools change how they work without notice, and answers vary by person, location and wording. Be wary of anyone who promises a fixed position in AI answers or sells a quick trick. What you can do is improve the odds and measure the trend.",
      },
      {
        type: "p",
        text: "GEO also won't make up for a weak offer or a site that doesn't explain what you do. If your Google rankings are poor because the basics are missing, fix those first. You'll help your AI visibility at the same time.",
      },
      { type: "h2", text: "Does your business need it?" },
      {
        type: "p",
        text: "It's worth doing if your customers compare suppliers before they get in touch, if you sell something people research, such as a service, software or a considered purchase, or if you already rank in Google but don't appear when someone asks an AI tool the same question. That covers most B2B firms, professional services and online shops with products that need explaining.",
      },
      {
        type: "p",
        text: "It matters less if nearly all your work comes from repeat customers or word of mouth, or from people who walk past your door. Even then, the basics take little time and stop AI tools giving out wrong details about you.",
      },
      {
        type: "p",
        text: "If an agency quotes for GEO as a separate project on top of SEO, ask what they would do that isn't already part of good SEO. A sensible answer covers measurement and mentions on other sites. A vague one is a warning sign.",
      },
      { type: "h2", text: "Where to start" },
      {
        type: "ol",
        items: [
          "Ask ten customer questions in ChatGPT, Gemini, Perplexity and Copilot, and note who gets named.",
          "Check that your Google Business Profile and Bing Places listing are complete and match your website.",
          "Add your site to Bing Webmaster Tools and submit your sitemap.",
          "Rewrite the opening of your three most important pages so each one answers the question straight away.",
          "Check your robots.txt, and fix any business details that differ from one listing to another.",
        ],
      },
      {
        type: "p",
        text: "For the wider picture, see [SEO after AI Overviews](/the-gro/seo-after-ai-overviews-2026) and what [Google's share price fall](/the-gro/google-share-price-fall-seo-ai-search) does and doesn't mean for search. If you'd like this done for you, our [SEO and GEO service](/services/seo) covers Google and AI search together. [Get in touch](/contact) and we'll look at where you stand.",
      },
    ],
  },
  {
    slug: "google-share-price-fall-seo-ai-search",
    category: "SEO",
    title: "Google's record share price fall: what it means for SEO and AI search.",
    excerpt:
      "Alphabet had its worst day since 2004 on 29 October, partly over slower search growth and AI spending. It doesn't mean SEO is dead. Here's what still works in Google, what changes with AI answers, and what to do about both.",
    date: "Oct 2026",
    readTime: "6 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/google-share-price-fall-seo-ai-search.jpg",
    relatedService: "seo",
    body: [
      {
        type: "p",
        text: "On 29 October 2026 shares in Alphabet, Google's parent company, fell nearly 13%, [their worst day since listing in 2004](https://finance.yahoo.com/technology/article/google-stock-plunges-more-than-12-on-q3-earnings-miss-135322453.html). If your business relies on Google, the headlines can make it sound as if search is in trouble. The numbers don't say that, and it's no reason to stop doing SEO. They do show where search is heading, and that's worth acting on.",
      },
      {
        type: "callout",
        accent: "blue",
        text: "The short answer: investors reacted to an earnings miss, heavy AI spending and slower search revenue growth. Google says search use is growing. Keep doing SEO, because people are still searching on Google. Add AIEO, because more people now get an answer without clicking, and you want your business named in it.",
      },
      { type: "h2", text: "What happened" },
      {
        type: "p",
        text: "Alphabet reported its third quarter on 28 October. Revenue rose to $127.6 billion, but several numbers fell short of what investors wanted:",
      },
      {
        type: "ul",
        items: [
          "Earnings per share were $2.12, against about $3 expected. [An $8.7 billion loss on equity securities](https://finance.yahoo.com/markets/stocks/articles/why-alphabet-googl-shares-sliding-174434959.html) was part of the gap.",
          "[Google Search revenue](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf) grew 12% to $63.35 billion, which [missed forecasts](https://finance.yahoo.com/markets/stocks/articles/why-alphabet-googl-shares-sliding-174434959.html).",
          "Free cash flow was [negative by about $9 billion](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf), with [$51.36 billion of capital spending](https://finance.yahoo.com/markets/stocks/articles/why-alphabet-googl-shares-sliding-174434959.html), much of it on AI.",
          "Yahoo Finance reports that Chief Business Officer Philipp Schindler put part of the search slowdown down to [\"lower monetization rates in AI Mode queries\"](https://finance.yahoo.com/markets/stocks/articles/why-alphabet-googl-shares-sliding-174434959.html). In plain terms, AI Mode searches currently earn Google less.",
        ],
      },
      {
        type: "p",
        text: "Reports also point to [wider worry about whether heavy AI spending will pay off](https://finance.yahoo.com/technology/article/google-stock-plunges-more-than-12-on-q3-earnings-miss-135322453.html). This article isn't investment advice, and we have no view on the shares.",
      },
      { type: "h2", text: "What it doesn't mean" },
      {
        type: "p",
        text: "It doesn't mean people have stopped using Google. Search revenue still grew, and CEO Sundar Pichai says [query growth is the highest it has been in five years](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf). That's Google's own figure and it has reasons to say so, but nothing in these results shows search shrinking. A share price measures what investors expected against what they got.",
      },
      {
        type: "p",
        text: "It also says nothing about your website. None of these reports look at what happened to traffic for any business, so check your own numbers in Search Console rather than reading it off a headline.",
      },
      { type: "h2", text: "What changes with AI answers" },
      {
        type: "ul",
        items: [
          "Fewer clicks on some searches. In a [Pew Research study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of US users in March 2025, people clicked a normal result on 8% of visits to a page with an AI summary, against 15% without one. About 1% clicked a link in the summary. It's one US study and the data is getting old, so treat it as a signal rather than a forecast.",
          "Longer questions. Pichai says [AI Mode queries are on average three times longer than traditional searches](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/), and one in five use voice, images or documents.",
          "A single experience. Google is building [one seamless experience across AI Overviews, AI Mode and traditional Search](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/), so the line between ranking and being quoted will blur.",
          "Tasks, not just answers. Google says it is bringing [agents that handle reservations, forms, appointments and purchases](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/) to Search. Rivals are working on the same idea.",
        ],
      },
      { type: "h2", text: "What still works in Google" },
      {
        type: "p",
        text: "The basics haven't gone anywhere, and AI answers lean on the same pages. We covered this in more depth in [SEO after AI Overviews](/the-gro/seo-after-ai-overviews-2026).",
      },
      {
        type: "ul",
        items: [
          "A site Google can crawl, that loads quickly on a phone.",
          "A clear page for each thing you sell, with a title that says what it is.",
          "Pages that answer the question properly, with real examples, not filler.",
          "For local businesses, a complete Google Business Profile, plus real reviews from real customers.",
          "Links from sites that have a reason to mention you.",
        ],
      },
      { type: "h2", text: "What AIEO adds" },
      {
        type: "p",
        text: "AIEO means AI engine optimisation. You may also see it called AIO or GEO. It's the work of getting your business named in answers from ChatGPT, Gemini, Perplexity, Copilot and Google's AI Overviews. Nobody can guarantee that: answers vary by person and session. What you can do is make it easy for these tools to find you, understand you and repeat what you say.",
      },
      {
        type: "ul",
        items: [
          "Let them in. Check your robots.txt doesn't block AI crawlers without you knowing, and make sure Bing can index your site, as Copilot draws on it.",
          "Answer first. Open your main pages with a short, direct answer: what you do, who it suits and where.",
          "State facts they can repeat. Services, locations, how long you've traded and named client examples, written plainly and kept consistent.",
          "Add structured data, so your business, services and FAQs are clear to machines.",
          "Be mentioned elsewhere. These tools rely on what other sites say about you, so honest directory listings, reviews and press coverage matter. Fake ones are a risk you don't need.",
        ],
      },
      { type: "h2", text: "What to do this month" },
      {
        type: "ol",
        items: [
          "Look at 12 months of clicks and impressions in Search Console. If impressions are holding while clicks fall, AI answers may be part of the reason.",
          "Write down 10 questions a customer would ask, and put them to ChatGPT, Gemini, Perplexity and Copilot. Note who gets named. Repeat it monthly, using the same questions.",
          "Rewrite the opening of your three most important pages so each one answers the question straight away.",
          "Check your robots.txt, and add your site to Bing Webmaster Tools.",
          "Ask every new enquiry how they found you, and include AI tools as an option. Most analytics won't show you this reliably.",
        ],
      },
      {
        type: "p",
        text: "Shopify shops have some extra steps: see what we said about [Shopify's Fall '26 Edition](/the-gro/shopify-editions-fall-2026). If you'd rather have this done for you, our [SEO service](/services/seo) covers both Google and AI search. [Get in touch](/contact) and we'll look at where you stand.",
      },
      {
        type: "p",
        text: "Figures were checked on 30 October 2026 against [Alphabet's earnings release](https://s206.q4cdn.com/479360582/files/doc_financials/2026/q3/2026q3-alphabet-earnings-release.pdf), [Google's published remarks](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/) and the reports linked above.",
      },
    ],
  },
  {
    slug: "shopify-editions-fall-2026",
    category: "Shopify",
    title: "Shopify's Fall '26 Edition: what UK shops should actually do with it.",
    excerpt:
      "Shopify released its Fall '26 Edition, called Exponential, on 28 October 2026. Most of it is about selling through AI assistants. Here's what matters for a UK shop, what to switch on now, and what you can safely ignore.",
    date: "Oct 2026",
    readTime: "6 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/shopify-editions-fall-2026.jpg",
    relatedService: "websites",
    body: [
      {
        type: "p",
        text: "Twice a year Shopify bundles its new features into an Edition. The Fall '26 Edition, which Shopify calls Exponential, went live on 28 October 2026, about six weeks earlier than last year's winter release on 10 December, so it lands before Black Friday. As usual the list is long, and most shops only need a handful of it. This is our read of what matters for a UK shop, based on [Shopify's own announcement](https://www.shopify.com/news/fall-26-edition-merchant) and the [Fall '26 Editions page](https://www.shopify.com/editions/fall2026).",
      },
      {
        type: "callout",
        accent: "violet",
        text: "The short version. Do now: check whether your shop qualifies for Shopify Catalog, review and publish your knowledge base, and use Shopify Protect if you take payments through Shopify Payments. Try carefully: the rebuilt Sidekick and Canvas. Ignore for now: Shop Promise, which is US only.",
      },
      { type: "h2", text: "The big theme: shoppers buying through AI assistants" },
      {
        type: "p",
        text: "Most of this Edition is about people shopping through AI assistants rather than through your website. Shopify has made Shop Pay checkout available inside several AI agents, launched Shop.md so a shopper can point an assistant like ChatGPT or Claude at more than a billion products, and added Universal Checkout on Shop, so one basket can hold items from several Shopify shops.",
      },
      {
        type: "p",
        text: "You don't have to believe AI shopping is about to take over to act on this. The assistants answer questions using the product data and facts they're given. If yours are wrong or missing, your products are less likely to come up, and the answers about your shop may be wrong. Two new admin features deal with exactly that.",
      },
      { type: "h3", text: "Catalog eligibility" },
      {
        type: "p",
        text: "A new view in the admin shows whether your shop qualifies for Shopify Catalog, the product data that shopping assistants draw on, with links to fix whatever is blocking it. Check it this week. The usual blockers are product data problems: missing details, thin descriptions, missing barcodes. Shopify also added GTIN suggestions to the product editor on 29 October, which helps with the last one.",
      },
      { type: "h3", text: "Knowledge base" },
      {
        type: "p",
        text: "Under Sales channels, then Agentic, there's a new knowledge base: the facts AI agents are given about your shop, such as your returns window, where you ship and whether you offer gift wrapping. Shopify drafts it from your storefront, and nothing goes to agents until you publish it. Read every line before you do. If your returns policy says 30 days but your FAQ page still says 14, this is where it shows.",
      },
      {
        type: "p",
        text: "This is the same work as being found in Google's AI Overviews: clear, consistent facts about your business in the places machines read them. We covered the search side in [SEO after AI Overviews](/the-gro/seo-after-ai-overviews-2026).",
      },
      { type: "h2", text: "Sidekick and Canvas: useful, with care" },
      {
        type: "p",
        text: "Sidekick, Shopify's built-in AI assistant, has been rebuilt. It can now run calculations, write code, search the web and remember your instructions, and it floats on every admin page in the new admin design. Shopify says you approve its changes before they take effect.",
      },
      {
        type: "p",
        text: "Canvas shows your whole shop on one screen and lets you change it with Sidekick, from small tweaks to a full redesign, built on your theme's design system. It's in early access, so not every shop has it yet.",
      },
      {
        type: "p",
        text: "Our advice: use both for small, checkable jobs, like rewording a banner or finding products with missing data. Before you let anything redesign pages, duplicate your live theme so you have a copy to go back to. If your theme was built for you, ask whoever built it first. A custom theme often has features that an AI editor won't know about and can break without realising.",
      },
      { type: "h2", text: "Fraud and chargebacks" },
      {
        type: "p",
        text: "Shopify Protect now sits in the admin as a set of fraud and dispute tools: it blocks fraud at checkout, lets you write and test your own fraud rules with the Shopify Protect Rule Builder, and gathers delivery evidence for 'where's my parcel' chargebacks. Shopify says it's included at no extra cost if you use Shopify Payments, and that merchants have won up to 1.6 times more disputes, depending on what they sell. Going into Black Friday, it's worth half an hour of your time.",
      },
      { type: "h2", text: "Payments, shops and marketing" },
      {
        type: "ul",
        items: [
          "Seven new local payment methods in Shopify Payments: Alipay, WeChat Pay, MB WAY, OXXO, Satispay, Scalapay and GrabPay. They're aimed at shoppers in China, Portugal, Mexico, Italy and South East Asia, so they matter if you sell abroad, not much if you sell only in the UK.",
          "Shopify POS can now save in-store shoppers to a customer profile when they choose a digital receipt and share their details. Shopify says known in-store customers are worth over 60% more over their lifetime than unknown ones. If you have a shop or market stall as well as a website, switch it on.",
          "Campaign Autopilot, which runs ads for you, is now available to every merchant, with more channels. You set the budget and approve ads before they go live. Set a budget you'd be happy to lose while you test it.",
          "Shopify Messaging can now send WhatsApp marketing automations. Treat it like email: only message people who have opted in, and don't overdo it.",
        ],
      },
      { type: "h2", text: "What UK shops can ignore for now" },
      {
        type: "ul",
        items: [
          "Shop Promise, the free delivery and returns badges, is only for eligible US stores.",
          "Amex payments through Shop Pay in AI agents are marked as coming soon.",
          "The new admin look changes colours, type and navigation. It takes a day to get used to, and changes nothing about your shop.",
        ],
      },
      { type: "h2", text: "The short list for this week" },
      {
        type: "ol",
        items: [
          "Open Catalog eligibility and fix what it flags.",
          "Read your knowledge base line by line, correct it, then publish it.",
          "If you use Shopify Payments, set up Shopify Protect before Black Friday.",
          "Duplicate your live theme before you try Canvas or let Sidekick change pages.",
          "If you sell in person, turn on POS customer recognition.",
        ],
      },
      {
        type: "p",
        text: "If you'd rather someone else worked through it, we look after Shopify shops on our [care plans](/care-plans), and we build and rebuild [Shopify websites](/services/websites/shopify). [Get in touch](/contact) and we'll check what this Edition means for yours.",
      },
    ],
  },
  {
    slug: "how-much-does-a-website-cost-uk",
    category: "Websites",
    title: "How much does a website cost in the UK?",
    excerpt:
      "UK price guides put a small business website from an agency at about £2,000 to £8,000, and an online shop at about £5,000 to £30,000 or more, plus a monthly cost to keep it running. Here's what drives the price, what you pay after launch, and how to get a quote you can trust.",
    date: "Oct 2026",
    readTime: "6 min read",
    accent: "teal",
    author: "Michael Broadbridge",
    heroImage: "/articles/how-much-does-a-website-cost-uk.jpg",
    relatedService: "websites",
    body: [
      {
        type: "p",
        text: "Most people asking what a website costs get the same answer: it depends. That's true, but it isn't much help when you're trying to set a budget. So here are the ranges published in UK price guides, what moves a project up or down them, and what you'll pay once the site is live.",
      },
      {
        type: "callout",
        accent: "teal",
        text: "The short answer: UK price guides put a small business website from an agency at about £2,000 to £8,000, and an online shop at about £5,000 to £30,000 or more. Larger custom builds cost more. After launch, keeping a site maintained commonly costs £50 to £300 a month. The sources are linked below.",
      },
      { type: "h2", text: "The three ways to get a website" },
      {
        type: "p",
        text: "Who builds the site makes the biggest difference to the price. The cheaper routes are the right answer for some businesses.",
      },
      {
        type: "ul",
        items: [
          "Build it yourself on Wix, Squarespace or Shopify. You pay a monthly subscription, from £1.99 to £259 a month according to [Startups.co.uk](https://startups.co.uk/websites/how-much-does-a-website-cost), and your own time. It's the cheapest way to start and fine for a sole trader with a few pages. It gets harder when you need it to rank in search, load fast or do something the template doesn't.",
          "Hire a freelancer. [Bark](https://www.bark.com/en/gb/web-design/web-design-price-guide) lists £300 to £1,000 for a basic site and £1,000 to £3,000 for a small business site. Often cheaper than a studio, and a good freelancer is excellent value. The risk is that one person covers design, development, SEO and support, so you depend on them being available.",
          "Hire a studio or agency. You pay more, and you get a team: design, development, SEO and someone to call when something breaks. This is what the next section covers.",
        ],
      },
      { type: "h2", text: "What an agency-built website costs" },
      {
        type: "p",
        text: "These are published ranges, not quotes, and some of the guides come from firms that sell websites. The gaps between them are mostly down to scope and where the agency is based.",
      },
      {
        type: "ul",
        items: [
          "Small business website: £2,000 to £7,000 from [Bark](https://www.bark.com/en/gb/web-design/web-design-price-guide), £1,500 to £5,000 from [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/). [ExpertSure](https://www.expertsure.com/uk/web-design/website-design-costs-guide/) puts regional agencies at £2,000 to £8,000, and London agencies from £8,000.",
          "Online shop: £5,000 to £15,000 from [Bark](https://www.bark.com/en/gb/web-design/web-design-price-guide), £8,000 to £30,000 or more from [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/), and £5,000 to £35,000 or more from a specialist agency, according to [ExpertSure](https://www.expertsure.com/uk/web-design/website-design-costs-guide/).",
          "Custom or larger builds: £5,000 to £15,000 for a custom business website from [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/), £10,000 to £30,000 or more for a custom enterprise site from [Bark](https://www.bark.com/en/gb/web-design/web-design-price-guide).",
        ],
      },
      {
        type: "p",
        text: "At Webgro, WordPress builds usually take 4 to 6 weeks and Shopify rebuilds 6 to 10. See our [WordPress websites](/services/websites/wordpress) and [Shopify websites](/services/websites/shopify) pages for what's included.",
      },
      { type: "h2", text: "What moves the price" },
      {
        type: "p",
        text: "Two websites can look similar and cost very different amounts. These are the things that make the difference.",
      },
      { type: "h3", text: "The number of templates" },
      {
        type: "p",
        text: "A template is a type of page: the home page, a service page, a product page, a case study. A site with five templates and fifty pages costs much less than one with fifteen templates, because each template is designed and built once and then reused.",
      },
      { type: "h3", text: "Custom features" },
      {
        type: "p",
        text: "Booking systems, product configurators, trade pricing, quote forms that connect to your accounts software. Anything the platform doesn't do out of the box has to be built, and that is usually the biggest single cost. Sometimes it's a custom plugin or app, which we cover on our [Shopify apps](/services/bespoke-software/shopify-apps) and [WordPress plugins](/services/bespoke-software/wordpress-plugins) pages.",
      },
      { type: "h3", text: "Moving from another platform" },
      {
        type: "p",
        text: "Moving from WooCommerce, Magento or an older WordPress site means moving products, customers and sometimes order history, and setting up a redirect for every old address so you keep your Google rankings. It's careful work and it adds to the price, but skipping it is how businesses lose half their search traffic overnight.",
      },
      { type: "h3", text: "Design from scratch, or to a brand you already have" },
      {
        type: "p",
        text: "If you have a brand book or finished designs, the project starts further along. If you need a logo and identity first, that's a separate piece of work before the website.",
      },
      { type: "h3", text: "Content and photography" },
      {
        type: "p",
        text: "Someone has to write the words and supply the pictures. If you do it, the price stays down, but the launch date depends on you. If the studio writes copy or arranges photography, budget for it.",
      },
      { type: "h2", text: "What you pay after launch" },
      {
        type: "p",
        text: "The build is a one-off cost. A website also has running costs, and they are easy to forget when comparing quotes.",
      },
      {
        type: "ul",
        items: [
          "Updates, backups and support. [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/) says maintenance plans commonly cost £50 to £300 a month, and [ExpertSure](https://www.expertsure.com/uk/web-design/website-design-costs-guide/) puts agency retainers at £100 to £500 a month. See our [care plans](/care-plans) for what ours include.",
          "Hosting and your platform subscription. [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/) puts hosting at £20 to £100 a month. Shopify includes hosting in its monthly plan, plus payment fees, all set by Shopify. WordPress itself is free, but premium plugins often have yearly licences.",
          "Apps and plugins. [Startups.co.uk](https://startups.co.uk/websites/how-much-does-a-website-cost) lists £0 to £100 or more a month. On Shopify they add up fast. When we rebuilt the Gieves & Hawkes shop, replacing eight apps with theme code saved £300 a month.",
          "Your domain name, typically £10 to £20 a year according to [Lilo](https://www.lilo.co.uk/blog/how-much-does-website-design-cost-in-the-uk-2026-uk-price-guide/).",
          "Marketing, if you want people to find the site. [Startups.co.uk](https://startups.co.uk/websites/how-much-does-a-website-cost) lists SEO at £150 to £1,200 or more a month, and paid ads and email are on top.",
        ],
      },
      {
        type: "callout",
        accent: "teal",
        text: "When you compare quotes, compare the cost over two or three years, not just the build. A cheaper build on a template full of paid apps can cost more by year two than a custom theme that needs none.",
      },
      { type: "h2", text: "Why some quotes are much cheaper" },
      {
        type: "p",
        text: "If one quote is half the others, it usually means one of these: a bought theme with your logo on it, no redirects from your old site, no SEO set-up, no testing on phones, or no support after launch. None of those is wrong in itself, but you should know which one you're getting. Ask what's included, and ask what happens if something breaks a month after launch.",
      },
      { type: "h2", text: "How to get an accurate quote" },
      {
        type: "p",
        text: "The more a studio knows, the tighter the quote. Before you ask for one, it helps to have:",
      },
      {
        type: "ol",
        items: [
          "A list of the pages or sections you need, even a rough one.",
          "Anything the site has to do beyond showing information: take bookings, sell products, connect to other software.",
          "Your current website, if you have one, and what's wrong with it.",
          "Two or three websites you like, and why.",
          "A budget range. It isn't a negotiating weakness. It lets the studio tell you what's realistic for that money, instead of quoting for something you can't afford.",
        ],
      },
      {
        type: "p",
        text: "At Webgro the first conversation is a free 30-minute call. After it we send a written proposal within three working days, with the scope, timeline and a fixed price. If you'd like a figure for your project, [get in touch](/contact) or see what's included on our [websites](/services/websites) page.",
      },
      {
        type: "p",
        text: "Market figures were checked on 30 October 2026 on the pages linked above. Prices change, so treat them as a guide.",
      },
    ],
  },
  {
    slug: "how-to-check-website-php-vulnerabilities",
    category: "Security",
    title: "How to check your website for PHP vulnerabilities, including PHP2Shell.",
    excerpt:
      "On 21 October 2026 PHP fixed two critical flaws, known as PHP2Shell, that let an attacker run code on a web server with a single request. Here's how to check whether your site is affected and what to do about it.",
    date: "Oct 2026",
    readTime: "7 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/php-vulnerabilities.jpg",
    relatedService: "websites",
    body: [
      {
        type: "p",
        text: "On 21 October 2026 the PHP project released emergency fixes for two critical flaws in PHP itself: CVE-2026-109618 and CVE-2026-109619, known together as PHP2Shell. Both let an attacker run their own code on a web server, without logging in, using a single request. If your website runs on WordPress, WooCommerce, Magento, Drupal or anything else built with PHP, it needs checking today.",
      },
      {
        type: "p",
        text: "The quickest way to start is our free [PHP2Shell checker](/php2shell-checker). Enter your web address and it tells you whether your server shows a PHP version, and whether that version has the fix. The rest of this article explains what the checker can and can't see, how to confirm the version yourself, and what to do next.",
      },
      {
        type: "p",
        text: "If you'd rather someone did this for you, [ask us to fix it](/php2shell-checker#fix). We'll reply within one working day.",
      },
      { type: "h2", text: "What PHP2Shell is" },
      {
        type: "p",
        text: "These are flaws in the PHP language that runs your website, not in WordPress, a theme or a plugin. That matters, because a well-kept site with every plugin up to date is just as exposed as a neglected one. The attack happens before your website's own code runs.",
      },
      {
        type: "ul",
        items: [
          "CVE-2026-109618: when PHP runs out of memory part-way through setting up a request, the clean-up afterwards can treat half-built data as valid. An attacker can use that to run code.",
          "CVE-2026-109619: some of the state from one request can survive after its memory has been freed, so a later request handled by the same PHP worker can use it. Researchers have shown this leads to running code too.",
          "Both are rated 9.2 out of 10 for severity. The second can also leak the contents of PHP's memory, which may include passwords, API keys and other secrets.",
        ],
      },
      {
        type: "p",
        text: "Every common way of running PHP on a web server is affected: PHP-FPM, Apache with mod_php, php-cgi, FrankenPHP and LiteSpeed. The PHP project flags Apache with mod_php as the most urgent.",
      },
      {
        type: "callout",
        text: "This isn't a theoretical risk. Amazon's threat team recorded an attempt to exploit these flaws on 17 October, four days before they were made public.",
        accent: "blue",
      },
      { type: "h2", text: "Which PHP versions are fixed" },
      {
        type: "p",
        text: "The fixed releases are listed below. Anything older in the same branch is vulnerable.",
      },
      {
        type: "ul",
        items: [
          "PHP 8.5: fixed in 8.5.12",
          "PHP 8.4: fixed in 8.4.27",
          "PHP 8.3: fixed in 8.3.36",
          "PHP 8.2: fixed in 8.2.35. This branch stops getting security fixes on 31 December 2026, so plan a move to 8.4 or 8.5.",
          "PHP 8.1 and older: no longer supported. The PHP security team has published minimal source patches for 7.4, 8.0 and 8.1, and some Linux distributions ship patched builds, but the safe answer is to move to 8.4 or 8.5.",
        ],
      },
      {
        type: "p",
        text: "One catch: Linux distributions often fix PHP without changing its version number. A server on Ubuntu or Debian may report an older version and still be patched. If your host uses distribution packages, their security notice is the only reliable answer.",
      },
      { type: "h2", text: "How to check your website" },
      { type: "h3", text: "1. Run a check from the outside" },
      {
        type: "p",
        text: "Our [PHP2Shell checker](/php2shell-checker) makes one ordinary request to your site, the same one a browser makes, and reads what your server says about itself. It never sends attack code. Many servers announce their PHP version in a response header such as `X-Powered-By`, and if yours does, the checker compares it with the fixed releases.",
      },
      {
        type: "p",
        text: "Plenty of servers hide their version, and that's good practice. If the checker can see that your site uses PHP but not which version, that isn't a clean bill of health. It just means you need to check from the inside, which takes a few minutes.",
      },
      { type: "h3", text: "2. Check the version your site actually runs" },
      {
        type: "ul",
        items: [
          "WordPress: go to Tools, then Site Health, then the Info tab, and open Server. It shows the PHP version your site is using right now.",
          "Hosting control panel: cPanel shows it under Select PHP Version or MultiPHP Manager, and Plesk under PHP Settings for each domain.",
          "On the server: `php -v` shows the command-line PHP, which may be a different installation from the one serving your website. Check the web side with `php-fpm -v` (or the versioned name, such as `php-fpm8.3 -v`) or your Apache configuration.",
        ],
      },
      {
        type: "p",
        text: "If your server runs more than one PHP version, which is common on shared hosting and in Docker setups, check every one that serves a website.",
      },
      { type: "h3", text: "3. Ask your host to confirm in writing" },
      {
        type: "p",
        text: "If you're on managed hosting, your host is probably patching already, and several hosts moved before the public release. Ask them two things: which PHP build your site runs on, and whether its PHP workers have been restarted since the update. A fix that's installed but not yet running doesn't protect you.",
      },
      { type: "h3", text: "4. If your site is on Shopify, Wix or Squarespace" },
      {
        type: "p",
        text: "Hosted platforms run and patch their own servers. There's nothing for you to update, and our checker will tell you if it recognises the platform.",
      },
      { type: "h2", text: "What to do if you're vulnerable" },
      {
        type: "ol",
        items: [
          "Update PHP to a fixed release, or install your distribution's patched package.",
          "Restart PHP-FPM, or Apache if you use mod_php, so every worker runs the new build.",
          "Check the version again from the inside, and run the [PHP2Shell checker](/php2shell-checker) again from the outside.",
          "If you're on PHP 8.1 or older, test your site on 8.4 or 8.5 and move it across. Older plugins and themes are the usual blocker, so start with a copy of the site.",
        ],
      },
      {
        type: "p",
        text: "If you can't update today, Cloudflare has added firewall rules for the known attacks, and they're available on every plan, including the free one. That buys time. It doesn't fix the flaw, so treat it as a stopgap for a day or two, not a solution. The UK's National Cyber Security Centre advises taking a system offline if it can't be fixed promptly.",
      },
      { type: "h2", text: "After you've patched" },
      {
        type: "p",
        text: "Because the flaws were being probed before they were announced, it's worth checking that nothing happened in the meantime, especially on a site that was slow to update.",
      },
      {
        type: "ul",
        items: [
          "Look for administrator accounts you don't recognise in WordPress or your shop's admin.",
          "Check for unexpected files, particularly PHP files in upload folders, where none should be.",
          "Look for scheduled tasks or cron jobs nobody set up.",
          "Change the passwords and keys your site uses: the database password, payment and API keys, and admin passwords. The memory leak means these could have been exposed even without a break-in.",
        ],
      },
      {
        type: "p",
        text: "If you find anything you don't recognise, don't just delete it. Take a backup of the site as it is, then get help, so the way in can be found and closed.",
      },
      { type: "h2", text: "The short version" },
      {
        type: "p",
        text: "Run the [PHP2Shell checker](/php2shell-checker), confirm your PHP version from the inside, update to 8.5.12, 8.4.27, 8.3.36 or 8.2.35, restart PHP, and change your secrets. If you'd rather someone did it for you, or you're not sure what you're looking at, [ask us to fix it](/php2shell-checker#fix) and we'll check it for you.",
      },
    ],
  },
  {
    slug: "what-is-vibe-coding",
    category: "Strategy",
    title: "What 'vibe coding' is, and where it breaks.",
    excerpt:
      "Vibe coding turns the AI into the developer and you into the editor. It's brilliant for the first 80% and a slow-motion disaster for the last 20. Here's the line we draw with our clients, and what we use AI for instead.",
    date: "May 2026",
    readTime: "6 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/what-is-vibe-coding.jpg",
    relatedService: "consultancy",
    body: [
      {
        type: "p",
        text: "Vibe coding means describing what you want to an AI tool and shipping the code it writes without reading it. It's fine for throwaway scripts, prototypes, internal tools with one user and early MVPs. Once customers pay you or their data sits in the system, someone who can read the code has to check each change before it goes live.",
      },
      {
        type: "p",
        text: "Andrej Karpathy coined 'vibe coding' in February 2025: 'fully give in to the vibes, embrace exponentials, and forget that the code even exists.' You describe what you want, the AI writes it, you ship it without reading the diff. Eighteen months later, it's the dominant way the indie web ships. Lovable, Bolt, v0, Cursor's agent mode, Replit Agent, Claude Code without read-the-diff discipline. Anyone with a prompt and a credit card has a working app by lunch.",
      },
      {
        type: "p",
        text: "At Webgro, we don't write client code this way. The builds we ship are written by engineers, line by line. We use AI heavily, but in a different place: the maintenance, marketing, automation, and reporting that surrounds a website. This piece is about why that line sits where it does.",
      },
      {
        type: "p",
        text: "If you've taken over an app built this way, our [automation and AI](/services/automation-ai) work starts with an audit of the code before we agree what to fix.",
      },

      { type: "h2", text: "What it actually is" },
      {
        type: "p",
        text: "The phrase comes from a tweet. The premise is simple. You stop reading the code. You stop maintaining a model of the system in your head. You talk to the AI in plain English, you accept what comes back, and you only intervene when something visibly breaks. The codebase is a black box. The AI is the engineer. You are the editor.",
      },
      {
        type: "p",
        text: "Eighteen months on, this isn't fringe. Tools designed for unsupervised generation ship a meaningful share of new web projects. Marketing teams build their own micro-sites. Solo founders ship MVPs in a weekend. Non-developers get further than they could two years ago. Some of that is genuinely good.",
      },

      { type: "h3", text: "The line that matters" },
      {
        type: "p",
        text: "AI-assisted engineering: an engineer who can read code is driving. The AI is a 10x typing speed and a 2x recall of the docs. Mistakes get caught at code review because the reviewer could write the change themselves.",
      },
      {
        type: "p",
        text: "Vibe coding: the AI is driving. The human shipping the code probably can't audit it. There is no code review. Mistakes ship.",
      },
      {
        type: "p",
        text: "Same tools, totally different practice. Conflating the two is where most of the confusion in this debate comes from.",
      },

      { type: "h2", text: "What it gets right" },
      {
        type: "p",
        text: "We're not anti this. AI tooling has a real place. Here is where vibe coding, even the unsupervised flavour, is genuinely good news:",
      },
      {
        type: "ul",
        items: [
          "Throwaway scripts. One-off data wrangling, a quick log parser, anything you'll run twice and delete.",
          "Prototype UIs. The point of a prototype is to be wrong fast. Code quality is irrelevant.",
          "Internal tools with one user. The one user is you. Fix it when it breaks, throw it away in six months.",
          "Solo founder MVPs in the pre product-market fit stage. The only thing that matters is whether anyone wants the thing. The code is disposable.",
          "Landing pages with a six-week lifespan. A campaign micro-site, an event registration page, anything that's going in the bin by next quarter.",
          "Non-developer empowerment. Marketing can finally ship the landing page they wanted last Tuesday without filing a ticket.",
        ],
      },
      {
        type: "callout",
        text: "The first draft is where AI shines. The production version is where it doesn't.",
        accent: "blue",
      },

      { type: "h2", text: "What we see in the inbox" },
      {
        type: "p",
        text: "Clients arrive at Webgro carrying vibe-coded codebases more often than they used to. A typical week brings two or three. The failure modes are remarkably consistent.",
      },
      {
        type: "ul",
        items: [
          "Credentials in source. API keys, database passwords, third-party secrets hard-coded into files that get pushed to a public repo. We've audited dozens. About three in four had at least one credential we could find with a five-minute git history scan.",
          "Security shortcuts. Missing CSRF protection, SQL constructed with string concatenation, auth flows that don't actually check anything on the server. The AI knew the right pattern. The prompt didn't ask for it.",
          "Plugin and dependency sprawl. WordPress builds with thirty-plus plugins because each chat session added 'whatever's easiest'. Six of them conflict. Nobody knows which.",
          "Performance neglected. Lighthouse scores in the 30s. Hundreds of unused dependencies in the bundle. Images at full resolution. No caching strategy.",
          "Edge cases ignored. The app works in the demo and dies the first time a real user pastes a comma into a name field or a Unicode character into a search box.",
          "No tests, no observability. When it breaks in production, the team has no way to find out where, or to verify a fix.",
          "Maintenance impossibility. A future contractor quotes 2x because they have to read code nobody understands, then rewrite half of it before they can touch the rest. That cost lands twelve months in.",
        ],
      },
      {
        type: "p",
        text: "Each of those issues is fixable in isolation. The compounding one is harder. Every new vibe-coded change is built on the previous one, and the previous one's bugs are now load-bearing. Refactoring isn't possible because nobody has a mental model to refactor toward. The codebase becomes archaeological.",
      },
      {
        type: "callout",
        text: "Vibe coding gets you off the ground. It does not get you to scale.",
        accent: "blue",
      },

      { type: "h2", text: "Where to draw the line" },
      {
        type: "p",
        text: "The honest position isn't 'don't vibe code'. It's 'know what stage you're in'.",
      },
      { type: "h3", text: "Pre product-market fit" },
      {
        type: "p",
        text: "You're trying to find out if anyone wants the thing. Vibe code freely. The code is throwaway and you'll learn nothing from optimising it. Speed beats craft.",
      },
      { type: "h3", text: "After product-market fit, before scale" },
      {
        type: "p",
        text: "Customers exist. Their data is in your system. You're charging money, or running ads to it, or collecting personal information. This is where the lifecycle turns. The vibe-coded prototype that got you here was correct. Continuing to vibe-code from here is a strategic mistake.",
      },
      { type: "h3", text: "At scale" },
      {
        type: "p",
        text: "Anyone who's maintained a codebase past the two-year mark knows what 'load-bearing accident' means. You need someone who could write any line in the system from scratch, supervising every line the AI writes. The AI is now a multiplier on the engineer, not a substitute for one.",
      },

      { type: "h3", text: "The 'I think it's still an MVP' trap" },
      {
        type: "p",
        text: "The most expensive single mistake we see: a vibe-coded app that's been charging customers for nine months but the founder still thinks of it as an MVP. The framing is doing the damage. Once a customer paid you, it's not an MVP. The bar shifted. The codebase didn't.",
      },

      { type: "h2", text: "Where we use AI on a Webgro project" },
      {
        type: "p",
        text: "We don't put AI on the keyboard for client code. The build that ships is written by engineers, the same way it was in 2018. That's the part of the project where vibe coding bites, so we don't bring it in.",
      },
      {
        type: "p",
        text: "AI does a different job for us. It's around the build, not inside it:",
      },
      {
        type: "ul",
        items: [
          "Maintenance. Monitoring, log analysis, regression-test generation, anomaly alerts on real traffic. The AI watches things humans aren't reading every day.",
          "Marketing. Content drafts at scale, ad-copy variants, GSC analysis, technical SEO audits, keyword research that used to take a strategist a full day.",
          "Automation. Workflow plumbing between CRM, email, analytics, and the site. Internal tools for the client's team. Lifecycle email drafts.",
          "Reporting. Monthly client reports, custom analytics dashboards, anomaly summaries that surface what changed without anyone having to ask.",
        ],
      },
      {
        type: "p",
        text: "Everything in that list is where AI compounds. The code that handles a transaction or stores a customer's data is not. We hold that line on every build, and twelve months in, when the next contractor inherits the codebase, they don't quote 2x to start.",
      },
      {
        type: "p",
        text: "Vibe coding will keep getting better. So will the people charging real money to clean it up after the fact. Pick which side of that you want to be on before the customers arrive.",
      },
    ],
  },
  {
    slug: "ai-2026-boring-wins",
    category: "AI",
    title: "AI in 2026: the boring wins.",
    excerpt:
      "Every AI hot take is about agents, autonomous workflows, or whatever's on the front page of Hacker News this morning. The wins we've actually shipped this year are far more boring. They're also the ones that compound.",
    date: "Apr 2026",
    readTime: "5 min read",
    accent: "teal",
    author: "Michael Broadbridge",
    heroImage: "/articles/ai-2026-boring-wins.jpg",
    relatedService: "automation-ai",
    body: [
      {
        type: "p",
        text: "The AI work that has paid off for our clients in 2026 is routine. Suggested product tags on import, first drafts of campaign emails from a one-line brief and a monthly list of blog posts losing rank have each taken over a task people were already doing every week, with a person approving the output before it's used.",
      },
      {
        type: "p",
        text: "Every AI hot take is about agents, autonomous workflows, or whatever's on the front page of Hacker News this morning. The wins we've actually shipped for clients in 2026 are far more boring. They're also the ones that compound.",
      },
      {
        type: "p",
        text: "Six months ago we wrote about five AI integrations that paid back in their first month. This is the same thesis, twelve months on. The pattern got clearer.",
      },

      { type: "h2", text: "Three boring wins from this quarter" },
      {
        type: "p",
        text: "None of the things below are demoable. None of them would impress an investor. All of them are saving someone real money or buying someone real time, every working day.",
      },

      { type: "h3", text: "01. Auto-tagging product copy on import" },
      {
        type: "p",
        text: "A Shopify client uploads 80 to 200 SKUs a week. Before, the merchandising team manually picked tags from a 400-tag taxonomy for each product. It was hours of work, and tags were inconsistent because three people each had their own mental model.",
      },
      {
        type: "p",
        text: "We built a small tool that reads the product description and suggests the top five tags. A human approves or edits before publish. Tagging time dropped 87%. Search relevance on the storefront went up because tags are now applied consistently rather than vaguely.",
      },

      { type: "h3", text: "02. First-draft email and meta from a one-line brief" },
      {
        type: "p",
        text: "An in-house marketing team writes 30+ campaign emails a quarter. We built a tool that takes their one-line brief plus a product, returns a subject line, three preview-text variants, a hero paragraph, and three CTA options. They edit, approve, ship.",
      },
      {
        type: "p",
        text: "The team now ships three times more concepts a week. The first draft is never the final draft. The second draft, once a human has put hands on it, is much better than the old first draft.",
      },

      { type: "h3", text: "03. Monthly stale-content audit" },
      {
        type: "p",
        text: "A B2B SaaS client has 2,000 blog posts dating back eight years. Maintaining them manually was impossible. We built a small AI agent that reads GSC data and the post body, flags pages losing rank or contradicting newer content, and writes a short recommendation: refresh, redirect, delete.",
      },
      {
        type: "p",
        text: "The editor takes ten minutes a month and clears a queue that used to never get touched. Organic traffic stopped declining. The win is the maintenance discipline the tool finally made possible, not the AI itself.",
      },

      {
        type: "callout",
        text: "None of these are smart. They're useful. That's the bar.",
        accent: "teal",
      },

      { type: "h2", text: "What every win shares" },
      {
        type: "p",
        text: "Three different problems, the same shape underneath:",
      },
      {
        type: "ul",
        items: [
          "Bulk drudgery. Each one replaces a task humans were already doing on a repeating schedule. The work was real, just unloved.",
          "Clean inputs. The model is fed structured data (product fields, GSC export, briefing template) rather than free-form natural language. Less hallucination surface, less variance in output.",
          "Human approval gate. The AI does the bulk work. A human adds the taste. Output is reviewed before anyone outside the company sees it. AI assist, not AI auto.",
          "Cheap to build, cheap to run. None of these are agentic. None required a team for six months. Two weeks of build, twenty pounds a month in API spend, paid back inside the first month.",
        ],
      },

      { type: "h2", text: "Three things we keep declining to build" },
      {
        type: "p",
        text: "Mirror image of the above. Tempting on paper, rarely earns out, sometimes net-negative.",
      },

      { type: "h3", text: "Customer-facing chatbots that answer product questions" },
      {
        type: "p",
        text: "The hallucination rate on real product specs runs around 6 to 9% even with strong retrieval. For a £500 conversion that's not acceptable. We've yet to see a chatbot deployment beat a well-written FAQ plus a good search box on conversion rate. The few that do win are scoped to non-commercial questions (returns policy, shipping windows, account help) where the cost of a wrong answer is low.",
      },

      { type: "h3", text: "Fully autonomous social posting" },
      {
        type: "p",
        text: "Engagement on AI-only social posts collapses to about 20% of human-written for any sustained run. Followers know within three weeks. The 'time saved' figure looks great on a dashboard. The brand cost shows up six months later in declining reach you can't undo.",
      },

      { type: "h3", text: "End-to-end customer-service replies" },
      {
        type: "p",
        text: "Auto-replies that bypass human review on anything trickier than 'where's my order' produce edge cases that ruin brand voice and occasionally get the company in trouble. The version that does work, AI drafts, human edits, human sends, is exactly the support-triage win we shipped last year. Same tech, different gate.",
      },

      { type: "h2", text: "The question we ask before building" },
      {
        type: "p",
        text: "One filter we run every AI proposal through:",
      },
      {
        type: "quote",
        text: "Will this still be valuable if the model gets cheaper, dumber, or temporarily unavailable?",
      },
      {
        type: "p",
        text: "If the answer is yes, build it. The wins above all pass. When GPT-5 ships, our auto-tagger gets better but doesn't depend on it. When OpenAI has an outage, the marketing team writes emails the old way for a day. When API costs halve, our margin improves but the calculus doesn't change.",
      },
      {
        type: "p",
        text: "If the answer is no, the integration is a vanity build dressed up as a productivity tool. Walk away.",
      },
      {
        type: "p",
        text: "It's the first question we ask on any [automation and AI](/services/automation-ai) project.",
      },

      { type: "h2", text: "Optimise for compounding, not for demos" },
      {
        type: "p",
        text: "AI work in 2026 is mostly resisting the urge to build the demoable thing. The boring integrations don't pitch as well, but they earn out, and they keep earning out. Six months in is the time to compare your AI tooling spend against your AI tooling savings. If the line crosses, you've built the right things.",
      },
      {
        type: "p",
        text: "If it doesn't, you've built the press release.",
      },
    ],
  },
  {
    slug: "seo-after-ai-overviews-2026",
    category: "SEO",
    title: "SEO after AI Overviews: the three levers that still move the needle.",
    excerpt:
      "AI Overviews killed half of organic CTR for informational queries. SEO didn't die, it just got harder to fake. Here's what's still working for our clients in 2026.",
    date: "Apr 2026",
    readTime: "6 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/seo-ai-overviews.jpg",
    relatedService: "seo",
    body: [
      {
        type: "p",
        text: "Since AI Overviews arrived, Google answers many 'what is' and 'how does' searches on the results page and fewer people click through to a site for them. Searches with buying intent, brand searches, local searches and detailed comparisons still send clicks. What's worth doing now is getting cited in AI answers, building pages that match buying intent, and measuring revenue rather than traffic.",
      },
      {
        type: "p",
        text: "Google's AI Overviews changed organic search. We have twelve months of client data to say how much, and the short version is this: traffic didn't evaporate, but the queries that still send clicks are very different from the ones SEO teams were optimising for three years ago.",
      },
      {
        type: "p",
        text: "The teams that adjusted quickly kept growing. The ones that held onto the old playbook lost somewhere between 18 and 42% of organic traffic over the last year, depending on how informational their niche was.",
      },
      { type: "h2", text: "The shape of the loss" },
      {
        type: "p",
        text: "Across ten of our clients, CTR on top-of-funnel informational queries ('what is X', 'how does Y work', 'is Z worth it') dropped 40 to 60% year on year. Google answers those inside the AI Overview now. The click to your page is optional, and most users don't bother.",
      },
      {
        type: "p",
        text: "The clients who'd built their entire content strategy on informational capture saw the steepest falls. The ones with a mix of intents were bruised but intact.",
      },
      { type: "h2", text: "What didn't change" },
      {
        type: "ul",
        items: [
          "Transactional queries ('buy Y', 'Z near me', 'X pricing'). AI Overviews are cautious here. Commercial intent still drives clicks to your site.",
          "Branded queries. Overviews almost never block a click through to your own brand.",
          "High-consideration research. Two-sided comparison articles that genuinely earn trust still pull clicks when the buyer wants more than a summary.",
          "Local and in-person intent. Maps, directories, and brand presence matter more than ever.",
        ],
      },
      {
        type: "callout",
        text: "Overviews killed the top of funnel, not the whole funnel. The revenue end is still intact.",
        accent: "violet",
      },
      { type: "h2", text: "Lever 1. Become a source AI cites" },
      {
        type: "p",
        text: "AI Overviews cite their sources. Being cited is the new rank one, and citation is worth something even when the click doesn't happen. Users read the citation, remember the brand, and come back for the transactional query later.",
      },
      {
        type: "p",
        text: "We've had three clients enter citation lists on queries they'd never ranked in the organic top 10 for. The mechanism isn't mysterious:",
      },
      {
        type: "ul",
        items: [
          "Clean, well-structured content with clear answer paragraphs that models can lift cleanly.",
          "Genuine subject-matter authority: named authors, expertise signals, reviews from trusted peers.",
          "Schema markup. FAQ, Article, and Product are still free rank insurance.",
          "Fresh-enough content. Models cite recent sources disproportionately.",
        ],
      },
      { type: "h2", text: "Lever 2. Double down on the commercial floor" },
      {
        type: "p",
        text: "If transactional queries still convert, and they do, the smart move is to stop chasing flat informational traffic and redirect that effort into pages that match buying intent.",
      },
      {
        type: "p",
        text: "For a retail client, we paused 40% of the blog calendar and redirected the budget to twenty net-new category pages, product comparison tables, and a 'find the right X' quiz. Organic revenue went up 31% in six months while total sessions dropped 8%.",
      },
      {
        type: "p",
        text: "Traffic is a vanity metric now. Revenue per query is the real number.",
      },
      { type: "h2", text: "Lever 3. Measure what SEO actually delivers" },
      {
        type: "p",
        text: "The old SEO dashboard (rankings, sessions, impressions) tells you less every quarter. The useful metrics now are:",
      },
      {
        type: "ul",
        items: [
          "Branded search volume. A real leading indicator of mind-share. If Overviews are citing you, this number climbs.",
          "Share of voice on transactional SERPs. Rank tracking on your revenue-earning queries only, not a vanity set of 500 keywords.",
          "Assisted conversions via organic. Most organic value is now assist, not last-click.",
          "Citation rate in AI Overviews. Tooling is still poor but improving. Manual spot-checks on your top fifty commercial queries work well enough.",
        ],
      },
      { type: "h2", text: "Our default SEO stack in 2026" },
      {
        type: "ol",
        items: [
          "Schema audit on first engagement. A single afternoon's work can move CTR 3 to 7% on existing content.",
          "Commercial floor first, informational second. Ship the category, comparison, and product pages before the blog.",
          "One citable pillar per quarter. Deep, genuine expertise, not 500-word fluff. The goal is to be the piece AI lifts from.",
          "Kill decay monthly, not yearly. The rank decay cycle is faster now because Google retrains Overviews more often.",
          "Measure branded search every month. It's the cleanest signal that your SEO is actually paying off.",
        ],
      },
      {
        type: "p",
        text: "Our [SEO page](/services/seo) covers how an engagement runs and what it includes.",
      },
      { type: "h2", text: "Don't panic, plan" },
      {
        type: "p",
        text: "SEO isn't dead. The part of SEO that was always a bit lazy (generic informational content farming) is dead, and good riddance. What replaces it is harder and slower, but the payoff is real when it compounds.",
      },
      {
        type: "p",
        text: "If your organic revenue is down year on year, the question isn't 'how do we claw back the traffic'. It's 'which of the three levers are we not pulling?'. Nine times out of ten, it's the commercial floor.",
      },
      {
        type: "p",
        text: "Traffic you can't monetise isn't worth chasing. Traffic that converts is worth more than ever.",
      },
    ],
  },
  {
    slug: "shopify-vs-headless-framework-2026",
    category: "Strategy",
    title: "Shopify vs headless: a framework for choosing in 2026.",
    excerpt:
      "The Shopify-vs-headless debate has become reflexive. The truth is usually less interesting: the right answer depends on six questions nobody's asking.",
    date: "Apr 2026",
    readTime: "6 min read",
    accent: "blue",
    author: "Michael Broadbridge",
    heroImage: "/articles/shopify-vs-headless.jpg",
    relatedService: "websites",
    body: [
      {
        type: "p",
        text: "For most UK shops under £5M in revenue without their own developers, Shopify with a well-built theme is a better choice than a headless build. Headless starts to pay back when the buying experience is unusual, such as a product configurator, when the catalogue runs past 10,000 products, or when one set of product data has to feed the website, shops and wholesale.",
      },
      {
        type: "p",
        text: "The Shopify-vs-headless debate has become reflexive. Somebody gets a Shopify quote, sees someone else's headless case study, and suddenly everyone's arguing ideology instead of trade-offs.",
      },
      {
        type: "p",
        text: "The truth is usually less interesting: the right answer depends on six boring questions nobody's asking.",
      },
      { type: "h2", text: "Why the choice matters more in 2026" },
      {
        type: "p",
        text: "The gap between 'good Shopify' and 'good headless' has never been larger. Shopify has invested heavily in checkout, CDN, AI-product discovery, and Hydrogen, their own headless framework. Custom headless stacks now ship faster than ever with Vercel + AI-assisted generation. Both sides are genuinely more capable than two years ago.",
      },
      {
        type: "p",
        text: "So picking wrong has a higher opportunity cost, not a lower one.",
      },
      { type: "h2", text: "When Shopify is still the right call" },
      {
        type: "ul",
        items: [
          "You ship product regularly and need a zero-friction editor experience",
          "Your team isn't technical, or you don't want dev dependencies in content ops",
          "Your catalogue sits between 50–5,000 SKUs with standard taxonomy",
          "Your integrations are mostly mainstream: Klaviyo, Gorgias, Postscript",
          "You care more about time-to-launch than bespoke UX",
        ],
      },
      {
        type: "p",
        text: "Shopify with a smart theme build still beats headless-for-the-sake-of-it seven times out of ten.",
      },
      { type: "h2", text: "When headless earns its keep" },
      {
        type: "ul",
        items: [
          "Your UX is genuinely unusual: configurators, product builders, AR, complex gifting flows",
          "You have 10,000+ SKUs with faceted navigation that Shopify Search & Discovery strains on",
          "You're building an omnichannel system (web, in-store, wholesale, B2B) all on the same product data",
          "You need sub-800ms TTFB at the 95th percentile and Hydrogen isn't cutting it",
          "Your brand leans on motion, interaction, or editorial content, not a grid and filters",
        ],
      },
      {
        type: "p",
        text: "Headless pays back when the UX is a genuine competitive edge, not when it's vanity.",
      },
      { type: "h2", text: "Five questions we ask every client" },
      {
        type: "ol",
        items: [
          "How often do non-technical people need to edit the site? (Daily → Shopify-lean. Monthly → either.)",
          "Is the UX itself a selling point? (Yes → headless-lean. No → Shopify-lean.)",
          "What's your team composition? (No in-house devs → Shopify. Two-plus engineers → either.)",
          "Are you planning a native app in 18 months? (Yes → headless-lean, unified API layer.)",
          "How much of 'custom' is real and how much is nice-to-have? (Honest answer required.)",
        ],
      },
      {
        type: "callout",
        text: "Choose the problem, not the tool. The tool follows.",
        accent: "blue",
      },
      { type: "h2", text: "Our default position" },
      {
        type: "p",
        text: "If you're under £5M revenue and don't have an in-house engineering team, start on Shopify. The velocity you'll get from the platform outweighs almost every headless benefit at that scale.",
      },
      {
        type: "p",
        text: "Above £5M, or if your brand strategy includes a genuine interaction layer, consider headless seriously, but pick the stack from the problem, not from which framework is trending on Twitter.",
      },
      {
        type: "p",
        text: "Our [Shopify page](/services/websites/shopify) covers the theme builds, rebuilds and migrations we do.",
      },
      {
        type: "p",
        text: "The worst outcome isn't picking the 'wrong' platform. It's picking either before you've sat with the questions for an afternoon. An hour of honest discovery saves weeks of rework.",
      },
    ],
  },
  {
    slug: "five-ai-integrations-first-month-roi",
    category: "AI",
    title: "Five AI integrations that paid back in their first month.",
    excerpt:
      "Most agency AI builds are theatre. But a handful have paid back their build cost in week four, not month four. Here's what actually worked.",
    date: "Apr 2026",
    readTime: "4 min read",
    accent: "teal",
    author: "Michael Broadbridge",
    heroImage: "/articles/five-ai-integrations.jpg",
    relatedService: "automation-ai",
    body: [
      {
        type: "p",
        text: "The AI integrations that paid back quickly for our clients all had a person checking the output. They were product recommendations, support emails sorted and drafted for a person to send, creative first drafts, search across a team's documents, and a monthly report on blog posts losing rank. Chatbots answering product questions, and posting or replying with no one checking, did not pay back.",
      },
      {
        type: "p",
        text: "Every agency is shipping AI features now. Most are theatre. A chatbot nobody uses, an AI-generated blog post that reads like vanilla ChatGPT output, a vanity badge on the homepage. We've built those too. Nobody should pretend otherwise.",
      },
      {
        type: "p",
        text: "But a handful of AI integrations have paid back their build cost in week four, not month four. Here's what worked.",
      },
      { type: "h2", text: "1. Product recommendation via LLM + catalogue" },
      {
        type: "p",
        text: "For a fashion client with 80K+ SKUs, we replaced the 'you might also like' block with a small LLM that takes the current product + session behaviour and recommends based on semantic match, not tag overlap.",
      },
      {
        type: "p",
        text: "Build: two weeks. Claude API + embedding cache + product catalogue JSON. Cost: ~£48/month in API spend. Result: +17% AOV on sessions that clicked a recommended product. Paid back in week three.",
      },
      { type: "h2", text: "2. Customer-service triage with human hand-off" },
      {
        type: "p",
        text: "Not a chatbot. A triage layer that reads incoming support emails, categorises them, drafts a response, and queues them for human review. Humans approve or edit before sending.",
      },
      {
        type: "p",
        text: "Build: 10 days. API + email webhook + a simple review UI. Result: 73% of support emails now take under 30 seconds of human time. Response time dropped from 14 hours to 47 minutes. CSAT up 12 points.",
      },
      {
        type: "callout",
        text: "AI-assisted, not AI-automated. Every output crosses a human desk.",
        accent: "teal",
      },
      { type: "h2", text: "3. One-line brief → full creative draft" },
      {
        type: "p",
        text: "For a luxury client's in-house marketing team, we built a tool that takes a one-line brief ('new campaign for AW26 woolens') and returns six headline options, two paragraph versions, twenty social captions, and a shot-list suggestion.",
      },
      {
        type: "p",
        text: "Build: one week. Nothing fancy, just a prompt chain with brand-guide context. Marketing team now ships 3× more concepts weekly. Creative time shifts from first-draft to editing, which is where the craft actually lives.",
      },
      { type: "h2", text: "4. Internal search across Notion + Drive + Gmail" },
      {
        type: "p",
        text: "A team of 12 couldn't find things across four years of accumulated docs. We built an internal search that embeds everything weekly, queries in natural language ('what did we agree with Client X about mobile breakpoints?'), and cites sources.",
      },
      {
        type: "p",
        text: "Build: two weeks. Result: ~8 minutes saved per person per day. For a team of 12, ~400 hours a year. Running cost: £90/month.",
      },
      { type: "h2", text: "5. SEO content-decay automation" },
      {
        type: "p",
        text: "For a B2B SaaS client, we automated the monthly 'which pages are decaying' audit. AI reads GSC data, correlates with content age, identifies pages losing rank, and drafts refresh briefs for the human editor.",
      },
      {
        type: "p",
        text: "Build: one week plus a day of tuning. Result: organic traffic stopped declining year-on-year. Three pages refreshed monthly instead of nothing for a year.",
      },
      { type: "h2", text: "What didn't work (for balance)" },
      {
        type: "p",
        text: "The things that failed: customer-facing chatbots that tried to answer product questions (hallucination rate > 8%, too risky). Fully autonomous social posting (low engagement, felt hollow). End-to-end AI email replies (edge cases ruined the brand voice).",
      },
      {
        type: "p",
        text: "The wins share a shape. AI does the bulk work, humans keep the taste. The failures tried to remove humans entirely.",
      },
      {
        type: "p",
        text: "Our [automation and AI page](/services/automation-ai) has more on how we take on this kind of work.",
      },
      {
        type: "p",
        text: "If you're evaluating AI for your business, pick one with a clear ROI attribution path and a human review gate. You'll ship it in a month. You'll know if it's paying back by week six. That's worth more than a dozen 'AI-first' press releases.",
      },
    ],
  },
  {
    slug: "hidden-cost-cms-complexity",
    category: "Web Craft",
    title: "The hidden cost of CMS complexity, and why less is faster.",
    excerpt:
      "Most CMS rebuilds aren't about features. They're about complexity. Somebody built for every possible future need, and now nobody can update the homepage without a ticket.",
    date: "Mar 2026",
    readTime: "7 min read",
    accent: "violet",
    author: "Michael Broadbridge",
    heroImage: "/articles/cms-complexity.jpg",
    relatedService: "websites",
    body: [
      {
        type: "p",
        text: "Most of the content systems we're asked to rebuild have too many options rather than too few. Ask your team which eight things they edit every week, build those as simple blocks and leave everything else for a developer. Editors can then publish a post without any training.",
      },
      {
        type: "p",
        text: "Most CMS rebuilds we're asked to do aren't about features. They're about complexity. Somebody built a site five years ago with every possible future need baked in, and now nobody can update the homepage without opening a ticket.",
      },
      {
        type: "p",
        text: "The thing is, complexity feels like capability. More fields, more post types, more flexibility. It all looks like 'investment' at build time. It rarely is.",
      },
      { type: "h2", text: "The real costs of an overbuilt CMS" },
      {
        type: "ul",
        items: [
          "Editor friction. Simple content changes need developer intervention. Marketing velocity hits zero.",
          "Maintenance burden. Every custom block, integration, and 'flexible' field is a surface that can break.",
          "Onboarding drag. New hires take weeks to learn the admin, not minutes. Agencies charge for the learning curve.",
          "Hidden performance tax. More fields = more queries = slower builds and slower page loads.",
        ],
      },
      {
        type: "p",
        text: "None of these are visible to the person spec'ing the build. All of them compound.",
      },
      { type: "h2", text: "Signs you're overbuilt" },
      {
        type: "ul",
        items: [
          "Your CMS has 40+ custom post types and half are unused",
          "Publishing a blog post requires knowing which of 8 page templates to pick",
          "The dev rebuilds the staging environment once a quarter 'to clean things up'",
          "Marketing asks the agency to make small copy changes",
          "The admin UI has tabs that lead to 404s",
        ],
      },
      { type: "h2", text: "The 80% test" },
      {
        type: "p",
        text: "We ask every client this: what are the eight things your team actually edits every week?",
      },
      {
        type: "p",
        text: "Then we build those into simple, obvious blocks. Everything else becomes 'contact dev for edit', because it should. Most 'flexibility' is used once by the agency at launch and never again.",
      },
      {
        type: "callout",
        text: "Optimise for the top eight. Everything else is a rounding error.",
        accent: "violet",
      },
      { type: "h2", text: "What good looks like" },
      {
        type: "ul",
        items: [
          "Under 10 content types for most sites",
          "A block library of 20–40 curated blocks, not 120 parametric ones",
          "One editor session to publish a blog post, end-to-end",
          "Zero developer involvement for 95% of content changes",
          "Stack maintenance is a quarterly review, not a constant rescue mission",
        ],
      },
      {
        type: "p",
        text: "Simpler CMSes ship faster, move faster, and cost less to maintain. The complexity that felt like capability was a tax in disguise.",
      },
      { type: "h2", text: "Our rule of thumb" },
      {
        type: "p",
        text: "If a content change needs explanation, the CMS is wrong. If every editor's first question is 'which template should I use?', the CMS is wrong. If the admin panel has more options than your homepage has sections, the CMS is wrong.",
      },
      {
        type: "p",
        text: "We've rebuilt enough of these to see the pattern. The next agency comes in and adds more flexibility. The new editor loves it for six weeks. Then they stop using it. Then in two years, somebody asks us to 'tidy it up.'",
      },
      {
        type: "p",
        text: "Our [WordPress page](/services/websites/wordpress) covers how we build sites a team can edit themselves.",
      },
      {
        type: "p",
        text: "Start simpler. You'll build less, break less, and ship more. The eight things matter. Everything else is ornament.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getOtherArticles(slug: string, limit = 2): Article[] {
  return articles.filter((a) => a.slug !== slug).slice(0, limit);
}
