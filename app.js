(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = window.matchMedia("(hover: none)").matches;
  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };
  var clamp = function (v, a, b) {
    return Math.min(b, Math.max(a, v));
  };

  /* ---------------------------------------------------------------
     Content
  --------------------------------------------------------------- */
  var PROJECTS = [
    {
      slug: "companion",
      title: "Companion",
      tags: ["ui", "brand"],
      chips: ["UI UX", "Product", "Brand"],
      desc: "A travel health app for planning a trip and finding the right medicine abroad.",
      cover: "companion",
      thumb: "CompanionThumbnail-2",
      link: "companion/index.html", // full case study site
      ar: 3248 / 2552,
    },
    {
      slug: "nyc-noise",
      title: "NYC Noise",
      tags: ["ui"],
      chips: ["UI UX", "Data"],
      desc: "An interactive map that makes New York City noise complaints easy to explore.",
      cover: "nyc-noise",
      thumb: "NycNoiseThumbnail",
      link: "nyc-noise-website/index.html", // full case study site
      ar: 3840 / 2160,
    },
    {
      slug: "curlsmith",
      title: "Curlsmith",
      tags: ["brand", "graphic"],
      chips: ["Brand", "Packaging"],
      desc: "A haircare brand whose label changes with your hair.",
      cover: "curlsmith",
      thumb: "CurlsmithThumbnail",
      link: "curlsmith-website/index.html", // full case study site
      ar: 3840 / 2160,
    },
    {
      slug: "make-me-perfect",
      title: "Make me Perfect",
      tags: ["exp"],
      chips: ["Experimental", "Creative coding", "Print"],
      desc: "A website and printed book about the pressure to be perfect.",
      cover: "make-me-perfect",
      thumb: "m-book-video",
      link: "make-me-perfect-website/index.html", // full case study site
      ar: 1398 / 1076,
    },
    {
      slug: "drinkup",
      title: "DrinkUp",
      tags: ["ui"],
      chips: ["UI UX", "Product"],
      desc: "A mobile app for discovering drink spots and saving the places you love.",
      cover: "drinkup",
      thumb: "DrinkUpThumbnail",
      link: "drinkup-website/index.html", // full case study site
      ar: 1680 / 1320,
    },
    {
      slug: "trading-cards",
      title: "Your guide to trading cards",
      tags: ["graphic", "brand"],
      chips: ["Graphic", "Brand", "Packaging"],
      desc: "A playful beginner guide to trading cards across web, packaging and social.",
      cover: "trading-cards",
      thumb: "TradingCardsThumbnail",
      link: "trading-cards-website/index.html", // full case study site
      ar: 3840 / 2160,
    },
  ];

  var CASES = {
    companion: {
      summary:
        "A travel health app that helps you plan a trip, find the medicine you need abroad and keep your health information in one place.",
      meta: [
        ["Discipline", "UI UX design, Product design, Brand identity"],
        ["Platform", "iOS app"],
        ["Focus", "Travel and health"],
        ["Tools", "Figma"],
      ],
      hero: {
        t: "phones",
        items: ["c-trip-demo", "c-search-demo", "c-compare-demo"],
      },
      blocks: [
        {
          t: "statement",
          text: "Getting sick abroad should not mean starting from zero",
        },
        {
          t: "text",
          h: "The problem",
          p: [
            "Finding the right medicine in another country is hard. Brand names change, labels are in another language and it is not obvious where to go when something is wrong. People usually look for this at the worst moment, when they feel sick and are far from home.",
            "Companion brings preparation and help into one app, so the answer is ready before it is needed.",
          ],
        },
        {
          t: "text",
          h: "Approach",
          p: [
            "I designed the flow around one question at a time. Each screen asks for a single thing, which keeps setup short and makes the interface easy to read when someone is stressed.",
            "One blue accent, large rounded buttons and plenty of white space repeat across every screen, so the next step is always clear.",
          ],
        },
        { t: "marquee", words: ["Plan", "Pack", "Compare", "Carry"] },
        {
          t: "text",
          h: "Process",
          p: [
            "Five steps take someone from planning a trip to carrying their information. Scroll through the flow to see each part.",
          ],
        },
        {
          t: "sticky",
          kind: "phone",
          steps: [
            {
              n: "Start with the trip",
              h: "Start with the trip",
              p: "Setup asks where you are going, what kind of trip it is and how long you will stay. Each question gets its own screen so the flow stays short and calm.",
              imgs: [
                ["c-country", "Country picker screen"],
                ["c-triptype", "Trip type screen"],
                ["c-dates", "Trip dates calendar screen"],
              ],
            },
            {
              n: "Ask about medication",
              h: "Ask about medication",
              p: "Next the app asks what you take every day. The answers become a packing list and a short list of things to do before you go, like saving nearby pharmacies and checking prescription rules.",
              imgs: [
                ["c-meds", "Medication question screen"],
                ["c-medtype", "Medication type screen"],
                ["c-checklist", "Packing checklist screen"],
              ],
            },
            {
              n: "Find the equivalent",
              h: "Find the equivalent",
              p: "Search for a medicine you know and see its local equivalent, with ingredients and the price in local currency.",
              imgs: [
                ["c-search", "Medicine search screen"],
                ["c-results", "Search results screen"],
                ["c-detail", "Medicine detail screen"],
              ],
            },
            {
              n: "Compare and save",
              h: "Compare and save",
              p: "Hospitals, clinics and medicine can be saved side by side, with a compare view for finding the closest match to what you take at home.",
              imgs: [
                ["c-places", "Saved places and medicine screen"],
                ["c-compare", "Medicine compare screen"],
              ],
            },
            {
              n: "Carry a health passport",
              h: "Carry a health passport",
              p: "Blood type, allergies, conditions, medication and emergency contacts live in one passport. It can be added to Apple Wallet and shown in English or Spanish.",
              imgs: [
                ["c-passport", "Health passport screen"],
                ["c-home", "Home screen with emergency button"],
              ],
            },
          ],
        },
        {
          t: "text",
          h: "Identity",
          p: [
            "The identity is a single starburst mark in bright blue. It is bold enough to sit on a home screen between familiar apps and simple enough to disappear into the interface.",
          ],
        },
        {
          t: "duo",
          cls: "wide-left",
          items: [
            {
              src: "companion-dock",
              ratio: "1245/988",
              bg: "gray",
              alt: "Companion app icon on an iOS dock",
              cap: "The app icon on an iOS dock",
            },
            {
              src: "companion-logo",
              ratio: "1/1",
              bg: "gray",
              alt: "Companion starburst logo",
              par: true,
            },
          ],
        },
      ],
    },

    "nyc-noise": {
      summary:
        "An interactive map that turns New York City noise complaints into something people can explore by type, time, address and status.",
      meta: [
        ["Discipline", "UI UX design, Data visualization"],
        ["Platform", "Desktop web"],
        ["Focus", "Civic tech"],
        ["Tools", "Figma"],
      ],
      hero: {
        t: "media",
        src: "n-hero",
        type: "video",
        ratio: "2000/1308",
        bg: "gray",
      },
      blocks: [
        { t: "statement", text: "Noise is easy to hear and hard to see" },
        {
          t: "text",
          h: "The problem",
          p: [
            "Noise complaints in New York City are public, but the records read like a long list. It is hard to tell where problems repeat, when they happen or whether anyone responded.",
            "A map makes the pattern visible. The goal was a tool that a neighbor, a renter or a community board member could open and understand without any training.",
          ],
        },
        { t: "marquee", words: ["Map", "Filter", "Report", "Respond"] },
        {
          t: "text",
          h: "Process",
          p: [
            "The experience moves from the whole city to a single block to a report. Scroll through the three states.",
          ],
        },
        {
          t: "sticky",
          kind: "wide",
          steps: [
            {
              n: "See the city",
              h: "See the whole city",
              p: "Every dot is a noise complaint. Color and shape show the type, so clusters and quiet areas read at a glance.",
              imgs: [["n-map", "Map of noise complaints across New York City"]],
            },
            {
              n: "Zoom to a block",
              h: "Zoom to a block",
              p: "Zooming in separates single complaints. Selecting one shows its address, when it was filed and its status.",
              imgs: [["n-map-zoom", "Zoomed map with a selected complaint"]],
            },
            {
              n: "Report a noise",
              h: "Report a noise",
              p: "Reporting takes four short fields. The form states clearly that the report is not submitted here and sends people on to the official NYC 311 portal, with 311 and 911 shortcuts in view.",
              imgs: [["n-report", "Report a noise form over the map"]],
            },
          ],
        },
        {
          t: "text",
          h: "Designing the filters",
          p: [
            "Four filters do the heavy lifting, and the order matters. Select each point to see why it sits where it does.",
          ],
        },
        { t: "hotspots" },
        {
          t: "media",
          src: "n-laptop",
          ratio: "3/2",
          bg: "gray",
          zoom: true,
          alt: "NYC Noise on a laptop",
          cap: "Desktop layout",
        },
        {
          t: "media",
          src: "n-demo",
          type: "video",
          ratio: "16/9",
          bg: "white",
          alt: "NYC Noise walkthrough",
          cap: "Walkthrough",
        },
      ],
    },

    "make-me-perfect": {
      summary:
        "An experimental web piece and a printed book about the pressure to be perfect.",
      meta: [
        ["Discipline", "Experimental design, Creative coding, Print"],
        ["Format", "Website and printed book"],
        ["Tools", "HTML CSS JavaScript"],
      ],
      hero: {
        t: "media",
        src: "m-book-video",
        type: "video",
        ratio: "13/10",
        bg: "black",
      },
      blocks: [
        {
          t: "statement",
          text: "What if an error message demanded perfection",
        },
        {
          t: "text",
          h: "Concept",
          p: [
            "Screens are full of small demands to do more, fix more and be better. Make me Perfect turns that pressure into an interface. One button promises perfection, and every click answers with more windows, more tasks and more controls to adjust.",
            "The piece sits somewhere between a website, a performance and an annoying machine. It is meant to be played with until it becomes too much.",
          ],
        },
        {
          t: "text",
          h: "Try it",
          p: [
            "Press the button. Windows can be dragged and closed, but there will always be more.",
          ],
        },
        { t: "popups" },
        {
          t: "marquee",
          words: ["Make me perfect", "Try again", "Not yet"],
          alt: true,
        },
        {
          t: "text",
          h: "The website",
          p: [
            "The site opens on a blank page and a single button. Pressing it fills the screen with windows holding photos, to do lists and sound controls that never quite settle.",
          ],
        },
        {
          t: "media",
          src: "m-site-video",
          type: "video",
          ratio: "960/524",
          bg: "white",
          alt: "Make me Perfect website recording",
          cap: "Screen recording",
        },
        {
          t: "text",
          h: "The book",
          p: [
            "The same idea became a printed book. Pages mix dense columns of text with found photographs and the same error windows, bound with red thread so the object feels handmade against the glitchy screen.",
          ],
        },
        {
          t: "duo",
          items: [
            {
              src: "m-book-red",
              ratio: "13/10",
              bg: "black",
              alt: "Open book with red pages and dense black text",
            },
            {
              src: "m-book-closed",
              ratio: "13/10",
              bg: "black",
              alt: "Closed book with a brown cover and red thread",
              par: true,
            },
          ],
        },
        {
          t: "media",
          src: "m-desktop",
          ratio: "8/5",
          bg: "gray",
          zoom: true,
          alt: "Browser windows layered over a family photograph",
        },
      ],
    },

    curlsmith: {
      summary:
        "A haircare brand whose label is generated from the person using it.",
      meta: [
        ["Discipline", "Brand design, Packaging, Graphic design"],
        [
          "Deliverables",
          "Wordmark, label system, bottle mockups, label configurator",
        ],
      ],
      hero: {
        t: "media",
        src: "cs-collection",
        ratio: "2048/1592",
        bg: "gray",
      },
      blocks: [
        {
          t: "statement",
          text: "Curly hair is not one type so the label should not be one design",
        },
        {
          t: "text",
          h: "Concept",
          p: [
            "Haircare packaging usually gives everyone the same label. Curlsmith lets the label describe the person. Hair type, the result they want and how much hold they need each set a different part of the design.",
            "Hair type changes the shape of the line, volume or definition changes the pattern, and hold changes the strength of the gradient.",
          ],
        },
        {
          t: "media",
          src: "cs-system",
          ratio: "2047/887",
          bg: "white",
          zoom: true,
          alt: "Grid of Curlsmith label variations by hair type, volume and definition, and hold",
          cap: "The label system",
        },
        { t: "marquee", words: ["Volume", "Definition", "Hold"] },
        {
          t: "duo",
          cls: "wide-right",
          items: [
            {
              src: "cs-single",
              ratio: "1/1",
              bg: "gray",
              alt: "Curlsmith bottle with a pink wave label",
            },
            {
              src: "cs-label",
              ratio: "1344/1500",
              bg: "gray",
              alt: "Curlsmith label design in pink and blue",
              par: true,
            },
          ],
        },
        {
          t: "text",
          h: "Configurator",
          p: [
            "A simple page lets someone choose their curl type, product, volume or definition and hold, then watch the bottle and its label update.",
          ],
        },
        {
          t: "media",
          src: "cs-demo",
          type: "video",
          ratio: "960/546",
          bg: "white",
          alt: "Curlsmith label configurator demo",
          cap: "Label configurator",
        },
      ],
    },

    "web-illustration": {
      summary:
        "An animated illustration for a magazine feature, made of colored points that form human bodies.",
      meta: [
        ["Discipline", "Illustration, Creative coding, Web design"],
        ["Format", "Interactive web page"],
        ["Tools", "HTML CSS JavaScript"],
      ],
      hero: {
        t: "media",
        src: "w-cover",
        type: "video",
        ratio: "1280/724",
        bg: "white",
      },
      blocks: [
        {
          t: "statement",
          text: "A feature about human design needed an image that feels alive",
        },
        {
          t: "text",
          h: "Concept",
          p: [
            "The article is about a system that sorts people by personality type and body. I wanted the illustration to feel like a map of a person, so two figures are built from colored points and joined by thin lines.",
            "The points keep moving slowly, which gives the page a pulse without competing with the headline. Scrolling carries the reader from the illustration into a calm, readable article layout.",
          ],
        },
        {
          t: "marquee",
          words: ["Points", "Lines", "Bodies", "Motion"],
          alt: true,
        },
        {
          t: "duo",
          cls: "wide-left",
          items: [
            {
              src: "w-process",
              type: "video",
              ratio: "16/9",
              bg: "black",
              alt: "Illustration process recording",
            },
            {
              src: "w-figures",
              type: "video",
              ratio: "3/4",
              bg: "black",
              alt: "Two figures made of colored points",
              par: true,
            },
          ],
        },
        {
          t: "text",
          h: "In the page",
          p: [
            "The illustration sits above the fold on a black field, then the layout hands over to white and a simple article column.",
          ],
        },
        {
          t: "duo",
          cls: "wide-right",
          items: [
            {
              src: "w-user",
              type: "video",
              ratio: "440/598",
              bg: "black",
              alt: "Recording of the illustration reacting to the cursor",
            },
            {
              src: "w-screen",
              type: "video",
              ratio: "960/544",
              bg: "white",
              alt: "Laptop and phone mockup recording",
              par: true,
            },
          ],
        },
      ],
    },

    "trading-cards": {
      summary:
        "A playful beginner guide to trading cards, designed as a website, packaging and a social account.",
      meta: [
        ["Discipline", "Graphic design, Brand design, Web design, Packaging"],
        ["Deliverables", "Website, card packs and box, Instagram feed"],
      ],
      hero: {
        t: "media",
        src: "t-hero",
        type: "video",
        ratio: "1440/818",
        bg: "gray",
      },
      blocks: [
        {
          t: "statement",
          text: "Collecting should feel open to anyone who is curious",
        },
        {
          t: "text",
          h: "Concept",
          p: [
            "Trading cards come with their own language, rules and communities, which can make the hobby feel closed to newcomers. Your guide to trading cards opens it up with short sections on why people collect, who collects and where to get started.",
            "Hot pink, yellow, condensed type and a grid background give the guide the energy of a card shop wall, while the structure stays simple enough to read in a minute.",
          ],
        },
        { t: "marquee", words: ["Collect", "Trade", "Swap", "Repeat"] },
        {
          t: "text",
          h: "Across platforms",
          p: [
            "The same system carries onto a box, a set of packs and cards, and an Instagram feed, so the guide can live where collectors already are.",
          ],
        },
        {
          t: "duo",
          cls: "wide-left top",
          items: [
            {
              src: "t-packaging",
              ratio: "1/1",
              bg: "white",
              alt: "Pink trading card box with packs and cards",
            },
            {
              src: "t-social",
              ratio: "27/20",
              bg: "white",
              alt: "Instagram feed mockup on three phones",
              par: true,
            },
          ],
        },
      ],
    },
  };

  // Archive, grouped by project. Files live in assets/Archive.
  // Each item: [file name, width / height, caption, "video" if it is an .mp4 with a .jpg poster]
  // chips: the mediums shown under the title, like the home cards. link: opens that site instead of the pop up.
  var ARCHIVE = [
    { title: "Don't hurt the Coral", chips: ["Game", "Coding"], more: "Play game", link: "https://mariaromerogodoy.github.io/RomGod-Arcade/neartheocean/index.html", items: [["arcade-5", 1280 / 720, "", "video"]] },
    { title: "Web Illustration", chips: ["Illustration", "Creative coding"], desc: "A digital, coded illustration made as a mock cover for the WIRED article “Human Design Is Blowing Up. Following It Might Make You Leave Your Spouse.” Built with JavaScript, HTML and CSS, it explores the idea that humans are inherently different. It uses five colors, one for each of the five Human Design types: some figures connect and overlap to show compatibility, while others stay apart to reflect difference and individuality.", items: [
      ["../WiredIllustrationThumbnail", 3294 / 2516, "", "video"],
      ["../WiredIllustrationSingle", 1212 / 1710, "", "video"],
      ["../w-process", 1280 / 720, "On the article page", "video"],
      ["../w-cover", 1279 / 724, "On a laptop and a phone", "video"],
    ]},
    { title: "Open Design", chips: ["Print"], desc: "A CMYK print inspired by printing marks and bleeds. I used them as my guidelines for this print, to keep myself organized and to help with the registration.", items: [
      ["pr-opendesign.jpg", 2000 / 1500, ""],
      ["pr-opendesign-print.jpg", 1220 / 1800, ""],
    ]},
    { title: "Pinball Museum", chips: ["Branding", "Print"], cover: 14, desc: "Brand guidelines for the Red Hook Pinball Museum on Van Brunt Street in Brooklyn, a museum you can touch. It preserves and maintains vintage pinball machines from the 1870s through the 1970s and keeps them on the floor, where visitors of all ages can play for free.</p><p>The brand works the same way as the museum: warm, a little cheeky and open to everyone. It is built around a hand-lettered script wordmark with a six-pointed pinball star inside the P and a small “Red Hook” tag, plus the star on its own as an icon. A palette of Red #DC0101, Clear White, Soft Grey #CECECE and Pitch black, and bold Neue Haas Grotesk Display Pro type keep things simple, so the machines and the people playing them stay the stars.</p><p>The guidelines cover the brand story, the wordmark, its spacing and don’ts, color, typography, photography, the website and print pieces like a tote bag, day pass tickets and a poster.", items: [
      ["pinball-01-cover.jpg", 1600 / 900, "Brand guidelines"],
      ["pinball-02-intro.jpg", 1600 / 900, "Introduction"],
      ["pinball-03-mission.jpg", 1600 / 900, "Mission"],
      ["pinball-04-story.jpg", 1600 / 900, "Brand story"],
      ["pinball-05-wordmark.jpg", 1600 / 900, "Wordmark"],
      ["pinball-06-spacing.jpg", 1600 / 900, "Wordmark spacing"],
      ["pinball-07-donts.jpg", 1600 / 900, "Wordmark don’ts"],
      ["pinball-08-wordmark-palette.jpg", 1600 / 900, "Wordmark palette"],
      ["pinball-09-pattern.jpg", 1600 / 900, "Star mark"],
      ["pinball-10-color.jpg", 1600 / 900, "Primary palette"],
      ["pinball-11-type.jpg", 1600 / 900, "Typography"],
      ["pinball-12-photography.jpg", 1600 / 900, "Photography"],
      ["pinball-13-web.jpg", 1600 / 1169, "Website"],
      ["pinball-14-print.jpg", 1600 / 900, "Print"],
      ["pinball-thumbnail.png", 1035 / 831, "Day pass tickets"],
    ]},
    { title: "En mi casa y con mi gente", chips: ["Book design"], desc: "En mi casa y con mi gente is a book about home and what it means to me. For me, home has never been tied to one place. It’s a feeling I carry with me, found in the people I love, in my culture, in memories and in quiet moments. Each chapter opens with a Lotería card I designed to hint at what that section explores, using photos from my family’s picture album.", items: [
      ["pr-encasa.webp", 1400 / 1700, "Book"],
      ["p-encasa-anim", 900 / 1100, "Animation", "video"],
      ["pr-loteria-03.webp", 576 / 792, "La Virgen"],
      ["pr-loteria-05.webp", 576 / 792, "El futbol"],
      ["pr-loteria-06.webp", 576 / 792, "La familia"],
      ["pr-loteria-10.webp", 576 / 792, "La comida"],
      ["pr-loteria-11.webp", 576 / 792, "El luchador"],
      ["pr-loteria-12.webp", 576 / 792, "El musico"],
    ]},
    { title: "Our Digital Best Friends", chips: ["Book design"], items: [["p-cernettes", 1, "", "video"]] },
    { title: "Inverse", chips: ["Screen print"], items: [
      ["pr-visa-hand.webp", 1350 / 1800, ""],
      ["pr-visa-wall.webp", 1350 / 1800, ""],
    ]},
    { title: "La Virgen poker", chips: ["Screen print"], items: [["pr-poker-1.webp", 1400 / 1818, ""]] },
    { title: "Find me a starfish", chips: ["Apparel", "Typography"], items: [["p-starfish.webp", 1400 / 933, ""]] },
    { title: "Lost till found", chips: ["Printmaking"], items: [["pr-lost.webp", 1373 / 2048, ""]] },
    { title: "Inverse", chips: ["Screen print"], desc: "The biggest print I’ve ever made, at 21 × 26 inches. It’s a flower where I inverted the colors of the background and the flower to play around with hierarchy.", items: [
      ["pr-inverse-floor.webp", 1638 / 2048, ""],
      ["pr-inverse.webp", 2048 / 1520, ""],
    ]},
    { title: "Buy me stuff", chips: ["Screen print"], items: [["pr-poker-2.webp", 1400 / 1818, ""]] },
    { title: "Para mi mamá", chips: ["Print"], desc: "A print I made for my mom, who is very religious. I’m not, so it’s a thank you to her and a reflection on our differences: I don’t share her faith, but I will always respect what she believes in.", items: [["pr-virgen.webp", 1034 / 1625, ""]] },
  ];

  var FACTS = [
    {
      h: "Education",
      rows: [
        [
          "The New School Parsons School of Design",
          "Bachelor of Arts in Communication and Design",
          "2023 to 2027",
        ],
      ],
    },
    {
      h: "Experience",
      rows: [
        [
          "VEVO",
          "Design intern. Sub channel branding and creative direction, social content and visual presentations.",
          "2026",
        ],
        [
          "Fleur du Mal",
          "Graphic design intern. Newsletters and social media content for campaigns.",
          "2026",
        ],
        [
          "Lotus Bridal",
          "Bridal stylist. Supported brides and managed the front desk.",
          "2025",
        ],
        [
          "Marie Burgos Design",
          "Social media manager. Ran Instagram, LinkedIn, TikTok and Facebook.",
          "2025",
        ],
        [
          "Truth Beauty Now",
          "Design intern. Designed the company logo and product packaging.",
          "2025",
        ],
      ],
    },
    {
      h: "Exhibitions",
      rows: [
        [
          "Abrams Claghorn Gallery",
          "Artist. Prints, acrylic and gouache on paper about how human bodies move and adapt.",
          "2023",
        ],
      ],
    },
    {
      h: "Skills",
      chips: [
        "Figma",
        "Python",
        "HTML CSS JavaScript",
        "User experience",
        "User research",
        "AI prototyping",
        "AI prompting",
        "Visual design",
        "Layout",
        "Adobe Suite",
      ],
    },
    {
      h: "Languages",
      chips: [
        "Native Spanish",
        "Native English",
        "Five years of academic French",
      ],
    },
  ];

  /* ---------------------------------------------------------------
     Home rendering
  --------------------------------------------------------------- */
  // groups pieces into rows that fill the full width; pieces in a row share one height
  function rows(html, per) {
    var out = "";
    for (var i = 0; i < html.length; i += per) {
      out += '<div class="jrow">' + html.slice(i, i + per).join("") + "</div>";
    }
    return out;
  }

  function renderHome() {
    // hero words
    var h = $("#heroTitle");
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", words.join(" "));
    h.innerHTML = words
      .map(function (w, i) {
        return (
          '<span class="w" aria-hidden="true" style="--i:' +
          i +
          '"><span>' +
          w +
          "</span></span>"
        );
      })
      .join(" ");

    // grid
    function card(p) {
      return (
        '<a class="card" href="' +
        (p.link || "#" + p.slug) +
        '" data-tags="' +
        p.tags.join(" ") +
        '" data-cursor' +
        (p.hover ? ' data-hover="' + p.hover + '"' : "") +
        ' style="--ar:' + (p.ar || 1600 / 1280) + '"' +
        ">" +
        '<div class="card-media">' +
        (p.thumb
          ? '<video class="thumb" autoplay muted loop playsinline preload="auto" src="assets/' +
            p.thumb +
            '.mp4" poster="assets/covers/' +
            p.cover +
            '.jpg" aria-label="' +
            p.title +
            ' preview"></video>'
          : '<img src="assets/covers/' +
            p.cover +
            '.jpg" alt="' +
            p.title +
            ' cover" loading="lazy">') +
        (p.hover
          ? '<video muted loop playsinline preload="none"' +
            (p.contain ? ' style="object-fit:contain;background:#000"' : "") +
            "></video>"
          : "") +
        '<span class="read-more">Read more</span>' +
        "</div>" +
        '<div class="card-meta"><span class="card-title">' +
        p.title +
        '</span><span class="chips">' +
        p.chips
          .map(function (c) {
            return '<span class="chip">' + c + "</span>";
          })
          .join("") +
        "</span></div>" +
        '<p class="card-desc">' +
        p.desc +
        "</p></a>"
      );
    }
    $("#grid").innerHTML = PROJECTS.map(card).join("");

    // selected work: two projects per row, each pair sized to the same height so the row
    // fills the full width (nothing cropped). Phones keep one full-width project per row.
    function justifyGrid() {
      var grid = $("#grid");
      var cards = $$("#grid .card").filter(function (c) { return !c.hidden; });
      cards.forEach(function (c) { c.style.removeProperty("--h"); });
      if (grid.offsetWidth === 0 || window.innerWidth < 760) return;
      var cs = getComputedStyle(grid);
      var gap = parseFloat(cs.columnGap) || 0;
      // inner width, less a pixel so rounding never pushes the second project onto the next line
      var W = grid.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 1;
      for (var i = 0; i + 1 < cards.length; i += 2) {
        var pair = cards.slice(i, i + 2);
        var sumAr = pair.reduce(function (t, c) { return t + parseFloat(c.style.getPropertyValue("--ar")); }, 0);
        var h = (W - gap) / sumAr;
        pair.forEach(function (c) { c.style.setProperty("--h", h + "px"); });
      }
      // an odd project out stays at the normal height, centered
    }
    new ResizeObserver(justifyGrid).observe($("#grid"));

    // facts
    $("#facts").innerHTML = FACTS.map(function (f) {
      var body = f.rows
        ? f.rows
            .map(function (r) {
              return (
                '<div class="fact-row"><span class="fact-text"><b>' +
                r[0] +
                '</b></span><span class="when">' +
                r[2] +
                '</span><span class="sub">' +
                r[1] +
                "</span></div>"
              );
            })
            .join("")
        : '<div class="chips chips-lg">' +
          f.chips
            .map(function (c) {
              return '<span class="chip">' + c + "</span>";
            })
            .join("") +
          "</div>";
      return '<div class="fact"><h3>' + f.h + "</h3>" + body + "</div>";
    }).join("");

    // archive: one cover per project (a video if it has one); click opens a pop up with every piece
    function archiveMedia(r, label, lazy) {
      var src = "assets/Archive/" + r[0];
      return r[3] === "video"
        ? '<video autoplay muted loop playsinline preload="metadata" src="' + src + '.mp4" poster="' + src + '.jpg" aria-label="' + label + '"></video>'
        : '<img src="' + src + '" alt="' + label + '"' + (lazy ? ' loading="lazy"' : "") + ">";
    }
    function archivePiece(r, label, caption, lazy, more) {
      return (
        '<figure class="print" style="--ar:' + r[1] + '"><div class="frame">' + archiveMedia(r, label, lazy) +
        (more ? '<span class="read-more">' + more + "</span>" : "") + "</div>" +
        (caption ? "<figcaption>" + caption + "</figcaption>" : "") + "</figure>"
      );
    }
    $("#printsGrid").innerHTML = ARCHIVE.map(function (g, i) {
      // cover: the piece named by "cover" (its place in items, counting from 0), else the first video, else the first piece
      var cover = g.cover != null ? g.items[g.cover] : g.items.filter(function (r) { return r[3] === "video"; })[0] || g.items[0];
      // title and mediums under the cover, the same as the home cards
      var meta =
        '<div class="card-meta"><span class="card-title">' + g.title + '</span><span class="chips">' +
        (g.chips || []).map(function (c) { return '<span class="chip">' + c + "</span>"; }).join("") +
        "</span></div>";
      var inner = archivePiece(cover, g.title, "", true, g.more || "Read more") + meta;
      return g.link
        // outside sites (like the game) open in a new tab; your own case studies open in the same tab
        ? '<a class="archive-item" href="' + g.link + '"' + (/^https?:/.test(g.link) ? ' target="_blank" rel="noopener"' : "") + ' style="--ar:' + cover[1] + '" aria-label="Open ' + g.title + '">' + inner + "</a>"
        : '<button class="archive-item" type="button" data-group="' + i + '" style="--ar:' + cover[1] + '" aria-label="Open ' + g.title + '">' + inner + "</button>";
    }).join("");

    var pop = $("#archivePop"), popBody = $("#archivePopBody"), popTitle = $("#archivePopTitle");
    $("#printsGrid").addEventListener("click", function (e) {
      var b = e.target.closest("button.archive-item");
      if (!b) return;
      var g = ARCHIVE[+b.getAttribute("data-group")];
      popTitle.textContent = g.title;
      popBody.innerHTML = g.items.map(function (r) {
        return archivePiece(r, g.title + (r[2] ? " " + r[2] : ""), r[2], false);
      }).join("") + (g.desc ? '<div class="archive-pop-desc"><p>' + g.desc + "</p></div>" : "");
      pop.showModal();
      justifyPop();
    });
    function closePop() { pop.close(); }
    $("#archivePopClose").addEventListener("click", closePop);
    pop.addEventListener("click", function (e) { if (e.target === pop) closePop(); });
    pop.addEventListener("close", function () { popBody.innerHTML = ""; });

    // justified rows: every row reaches both edges. Pieces are added to a row until they would be
    // shorter than the normal height (--h), then the row is sized to fill the width exactly.
    // Everything in a row is the same height and nothing is cropped. Used by the archive and its pop up.
    function justifyRows(box, items) {
      items.forEach(function (el) { el.style.removeProperty("--h"); });
      if (!items.length || box.offsetWidth === 0 || window.innerWidth < 560) return;
      var cs = getComputedStyle(box);
      var gap = parseFloat(cs.columnGap) || 0;
      var target = parseFloat(cs.getPropertyValue("--h")) || 360;
      // inner width (no scrollbar), less a pixel so rounding never pushes the last piece onto the next line
      var W = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 1;
      var row = [], sumAr = 0;
      function heightFor(n, ar) { return (W - gap * (n - 1)) / ar; }
      function setRow(els, h) { els.forEach(function (el) { el.style.setProperty("--h", h + "px"); }); }
      items.forEach(function (el) {
        var ar = parseFloat(el.style.getPropertyValue("--ar"));
        row.push(el);
        sumAr += ar;
        var h = heightFor(row.length, sumAr);
        if (h > target) return;
        // the row is full: end it here, or one piece earlier if that is closer to the normal height
        var hPrev = row.length > 1 ? heightFor(row.length - 1, sumAr - ar) : Infinity;
        if (hPrev - target < target - h) {
          setRow(row.slice(0, -1), hPrev);
          row = [el];
          sumAr = ar;
        } else {
          setRow(row, h);
          row = [];
          sumAr = 0;
        }
      });
      // last row: fill the width too, unless that would make it much taller than the others
      if (row.length) {
        var h = heightFor(row.length, sumAr);
        setRow(row, h <= target * 1.5 ? h : target);
      }
    }
    function justifyArchive() {
      var grid = $("#printsGrid");
      justifyRows(grid, [].slice.call(grid.querySelectorAll(".archive-item")));
    }
    function justifyPop() {
      justifyRows(popBody, [].slice.call(popBody.querySelectorAll(".print")));
    }
    // runs when the archive or the pop up is first shown and whenever its width changes
    new ResizeObserver(justifyArchive).observe($("#printsGrid"));
    new ResizeObserver(justifyPop).observe(popBody);
  }

  function initFilters() {
    var btns = $$("#filters .pill");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) {
          x.classList.toggle("is-on", x === b);
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        var f = b.getAttribute("data-f");
        $$("#grid .card").forEach(function (c) {
          var show =
            f === "all" ||
            c.getAttribute("data-tags").split(" ").indexOf(f) > -1;
          if (show) {
            c.hidden = false;
            requestAnimationFrame(function () {
              c.classList.remove("is-out");
            });
          } else {
            c.classList.add("is-out");
            setTimeout(function () {
              if (c.classList.contains("is-out")) c.hidden = true;
            }, 350);
          }
        });
      });
    });
  }

  function initCardHover() {
    if (coarse) return;
    // looping thumbnails pause while hovered
    $$("#grid .card video.thumb").forEach(function (v) {
      var c = v.closest(".card");
      c.addEventListener("mouseenter", function () { v.pause(); });
      c.addEventListener("mouseleave", function () {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      });
    });
    $$("#grid .card[data-hover]").forEach(function (c) {
      var v = $("video", c);
      c.addEventListener("mouseenter", function () {
        if (!v.src) v.src = "assets/" + c.getAttribute("data-hover") + ".mp4";
        v.play()
          .then(function () {
            c.classList.add("is-play");
          })
          .catch(function () {});
      });
      c.addEventListener("mouseleave", function () {
        c.classList.remove("is-play");
        setTimeout(function () {
          if (!c.classList.contains("is-play")) v.pause();
        }, 500);
      });
    });
  }

  /* ---------------------------------------------------------------
     Case study rendering
  --------------------------------------------------------------- */
  function mediaEl(o) {
    var inner =
      o.type === "video"
        ? '<video muted loop playsinline preload="none" data-src="assets/' +
          o.src +
          '.mp4" poster="assets/' +
          o.src +
          '.jpg" aria-label="' +
          (o.alt || "") +
          '"></video>'
        : '<img src="assets/' +
          o.src +
          '.webp" alt="' +
          (o.alt || "") +
          '" loading="lazy">';
    var cls =
      "media " + (o.bg || "gray") + (o.fit === "contain" ? " contain" : "");
    return (
      "<figure" +
      (o.par ? ' class="par"' : "") +
      "><div" +
      (o.zoom ? ' class="zoomer"' : "") +
      '><div class="' +
      cls +
      '" style="aspect-ratio:' +
      o.ratio +
      '">' +
      inner +
      "</div></div>" +
      (o.cap ? '<figcaption class="cap">' + o.cap + "</figcaption>" : "") +
      "</figure>"
    );
  }

  function titleChars(t) {
    var i = 0;
    return t
      .split(" ")
      .map(function (w) {
        return (
          '<span class="wd" style="display:inline-block;white-space:nowrap">' +
          w
            .split("")
            .map(function (c) {
              return (
                '<span class="ch" aria-hidden="true" style="--i:' +
                i++ +
                '"><span>' +
                c +
                "</span></span>"
              );
            })
            .join("") +
          "</span>"
        );
      })
      .join('<span class="sp"> </span>');
  }

  function block(b, ci) {
    switch (b.t) {
      case "statement":
        return (
          '<section class="block statement"><p class="t-l">' +
          b.text +
          "</p></section>"
        );
      case "text":
        return (
          '<section class="block text"><h3>' +
          b.h +
          '</h3><div class="text-body">' +
          b.p
            .map(function (p) {
              return "<p>" + p + "</p>";
            })
            .join("") +
          "</div></section>"
        );
      case "media":
        return '<section class="block">' + mediaEl(b) + "</section>";
      case "duo":
        return (
          '<section class="block"><div class="duo ' +
          (b.cls || "") +
          '">' +
          b.items.map(mediaEl).join("") +
          "</div></section>"
        );
      case "marquee":
        var set = b.words
          .map(function (w) {
            return (
              '<span class="word">' + w + '</span><span class="dot"></span>'
            );
          })
          .join("");
        return (
          '<section class="block marquee' +
          (b.alt ? " alt" : "") +
          '" aria-hidden="true" data-dir="' +
          (b.alt ? -1 : 1) +
          '"><div class="marquee-track">' +
          '<div class="marquee-set">' +
          set +
          "</div>" +
          '<div class="marquee-set">' +
          set +
          "</div>" +
          '<div class="marquee-set">' +
          set +
          "</div>" +
          '<div class="marquee-set">' +
          set +
          "</div></div></section>"
        );
      case "sticky":
        return stickyHTML(b);
      case "hotspots":
        return hotspotsHTML();
      case "popups":
        return '<section class="block"><div class="play-box" id="playBox"><button class="play-cta" id="playCta" type="button">Make me perfect</button><span class="play-count" id="playCount">0 windows</span></div></section>';
    }
    return "";
  }

  function stickyHTML(b) {
    var n = b.steps.length;
    return (
      '<section class="stick" style="--n:' +
      (n - 1 || 1) +
      '" data-stick><div class="stick-pin">' +
      '<div class="stick-copy"><div class="steps" role="tablist">' +
      b.steps
        .map(function (s, i) {
          return (
            '<button class="pill' +
            (i === 0 ? " is-on" : "") +
            '" role="tab" data-i="' +
            i +
            '">' +
            s.n +
            "</button>"
          );
        })
        .join("") +
      '</div><div class="step-text">' +
      b.steps
        .map(function (s, i) {
          return (
            "<div" +
            (i === 0 ? ' class="on"' : "") +
            "><h3>" +
            s.h +
            "</h3><p>" +
            s.p +
            "</p></div>"
          );
        })
        .join("") +
      '</div><div class="bar"><i></i></div></div>' +
      '<div class="stick-stage">' +
      b.steps
        .map(function (s, i) {
          return (
            '<div class="scene' +
            (b.kind === "wide" ? " wide" : "") +
            (i === 0 ? " on" : "") +
            '">' +
            s.imgs
              .map(function (im) {
                return (
                  '<img src="assets/' +
                  im[0] +
                  '.webp" alt="' +
                  im[1] +
                  '" loading="lazy">'
                );
              })
              .join("") +
            "</div>"
          );
        })
        .join("") +
      "</div></div></section>"
    );
  }

  var HOT = [
    [
      "Complaint type",
      "From my conversation with the police I learned that the type of complaint is one of the most important details, which is why I placed it first.",
      "18.6%",
      "34%",
    ],
    [
      "Time field",
      "Next is the time of day the noise was reported, helping users understand when complaints occur.",
      "41.4%",
      "23%",
    ],
    [
      "Quantity of complaints",
      "This filter shows how many complaints have been reported at a specific address, making it easier to identify recurring issues.",
      "57.3%",
      "24%",
    ],
    [
      "Status",
      "Lastly, users can filter between open and closed complaints to better understand how cases are being handled.",
      "75.4%",
      "18%",
    ],
  ];
  function hotspotsHTML() {
    return (
      '<section class="block"><div class="hot" id="hot"><div class="hot-img"><img src="assets/n-filters.webp" alt="NYC Noise filter panel with complaint type, time, address and status filters" loading="lazy">' +
      HOT.map(function (h, i) {
        return (
          '<button class="dot-btn' +
          (i === 0 ? " on" : "") +
          '" style="--x:' +
          h[3] +
          ";--y:" +
          h[2] +
          '" data-i="' +
          i +
          '" aria-label="' +
          h[0] +
          '">' +
          (i + 1) +
          "</button>"
        );
      }).join("") +
      '</div><div class="hot-list">' +
      HOT.map(function (h, i) {
        return (
          '<button class="hot-item' +
          (i === 0 ? " on" : "") +
          '" data-i="' +
          i +
          '" aria-expanded="' +
          (i === 0) +
          '"><h4>' +
          h[0] +
          '</h4><div class="body"><div><p>' +
          h[1] +
          "</p></div></div></button>"
        );
      }).join("") +
      "</div></div></section>"
    );
  }

  function caseHTML(slug) {
    var p = PROJECTS.filter(function (x) {
      return x.slug === slug;
    })[0];
    var c = CASES[slug];
    var idx = PROJECTS.indexOf(p);
    var nx = PROJECTS[(idx + 1) % PROJECTS.length];
    var hero;
    if (c.hero.t === "phones") {
      hero =
        '<div class="phones">' +
        c.hero.items
          .map(function (s) {
            return (
              '<div class="ph"><video muted loop playsinline preload="none" data-src="assets/' +
              s +
              '.mp4" poster="assets/' +
              s +
              '.jpg"></video></div>'
            );
          })
          .join("") +
        "</div>";
    } else {
      hero = mediaEl(c.hero);
    }
    return (
      "<article>" +
      '<section class="case-hero"><a class="back" href="#work">Back to work</a>' +
      '<h1 class="t-l case-title" aria-label="' +
      p.title +
      '">' +
      titleChars(p.title) +
      "</h1>" +
      '<div class="case-intro"><p class="case-sum">' +
      c.summary +
      "</p>" +
      '<dl class="meta">' +
      c.meta
        .map(function (m, i) {
          return (
            "<div" +
            (m[0] === "Discipline" || m[0] === "Deliverables"
              ? ' class="wide"'
              : "") +
            "><dt>" +
            m[0] +
            "</dt><dd>" +
            m[1] +
            "</dd></div>"
          );
        })
        .join("") +
      "</dl></div></section>" +
      '<section class="block block-hero">' +
      hero +
      "</section>" +
      c.blocks
        .map(function (b) {
          return block(b, slug);
        })
        .join("") +
      '<a class="next" href="' +
      (nx.link || "#" + nx.slug) +
      '" data-cursor><div class="next-grid"><div><span class="btn btn-black">Next project</span><span class="t-l next-title">' +
      nx.title +
      "</span></div>" +
      '<div class="next-media"><img src="assets/covers/' +
      nx.cover +
      '-still.jpg" alt="' +
      nx.title +
      ' cover" loading="lazy"></div></div></a>' +
      "</article>"
    );
  }

  /* ---------------------------------------------------------------
     Interactive pieces inside case studies
  --------------------------------------------------------------- */
  function initHotspots(root) {
    var hot = $("#hot", root);
    if (!hot) return;
    var dots = $$(".dot-btn", hot),
      items = $$(".hot-item", hot),
      cur = 0,
      touched = false;
    function set(i, user) {
      if (user) touched = true;
      cur = i;
      dots.forEach(function (d, k) {
        d.classList.toggle("on", k === i);
      });
      items.forEach(function (d, k) {
        d.classList.toggle("on", k === i);
        d.setAttribute("aria-expanded", k === i);
      });
    }
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        set(+d.dataset.i, true);
      });
      d.addEventListener("mouseenter", function () {
        set(+d.dataset.i, true);
      });
    });
    items.forEach(function (d) {
      d.addEventListener("click", function () {
        set(+d.dataset.i, true);
      });
    });
    var t = setInterval(function () {
      if (!document.body.contains(hot)) return clearInterval(t);
      if (touched || reduce) return;
      var r = hot.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) set((cur + 1) % dots.length);
    }, 4200);
  }

  var WIN_TEXT = [
    ["Critical error", "User wants perfection"],
    ["Error message", "Not perfect yet. Please try again"],
    ["Critical error", "Skin is not perfect"],
    ["Error message", "Voice is not perfect"],
    ["Critical error", "Too slow. Perfect people are faster"],
    ["Error message", "Photo is not perfect"],
    ["Critical error", "Life is not perfect"],
    ["Error message", "Retry to make it better"],
  ];
  function initPopups(root) {
    var box = $("#playBox", root);
    if (!box) return;
    var cta = $("#playCta", box),
      count = $("#playCount", box),
      z = 10,
      opened = 0,
      k = 0;
    function updateCount() {
      var n = $$(".win", box).length;
      count.textContent = n + (n === 1 ? " window" : " windows");
    }
    function spawn(x, y) {
      var bw = box.clientWidth,
        bh = box.clientHeight;
      var ww = Math.min(260, bw * 0.62);
      var t = WIN_TEXT[k++ % WIN_TEXT.length];
      var w = document.createElement("div");
      w.className = "win";
      w.style.setProperty("--rot", (Math.random() * 10 - 5).toFixed(1) + "deg");
      w.style.width = ww + "px";
      w.style.left =
        clamp(x == null ? Math.random() * (bw - ww) : x - ww / 2, 0, bw - ww) +
        "px";
      w.style.top =
        clamp(y == null ? Math.random() * (bh - 150) : y - 40, 0, bh - 140) +
        "px";
      w.style.zIndex = ++z;
      w.innerHTML =
        '<div class="win-bar"><span>' +
        t[0] +
        '</span><button class="win-x" type="button" aria-label="Close window">&times;</button></div>' +
        '<div class="win-body"><span>' +
        t[1] +
        '</span><div class="win-btns"><span>Retry</span><span>Close</span></div></div>';
      box.appendChild(w);
      opened++;
      var all = $$(".win", box);
      if (all.length > 16) all[0].remove();
      updateCount();
      // drag
      var sx,
        sy,
        ox,
        oy,
        drag = false;
      w.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".win-x")) return;
        drag = true;
        sx = e.clientX;
        sy = e.clientY;
        ox = w.offsetLeft;
        oy = w.offsetTop;
        w.style.zIndex = ++z;
        w.setPointerCapture(e.pointerId);
      });
      w.addEventListener("pointermove", function (e) {
        if (!drag) return;
        w.style.left =
          clamp(ox + e.clientX - sx, -ww * 0.4, bw - ww * 0.6) + "px";
        w.style.top = clamp(oy + e.clientY - sy, -10, bh - 60) + "px";
      });
      w.addEventListener("pointerup", function () {
        drag = false;
      });
      $(".win-x", w).addEventListener("click", function () {
        w.remove();
        updateCount();
      });
    }
    cta.addEventListener("click", function () {
      spawn();
      spawn();
    });
    // a few windows waiting at the start
    var seed = function () {
      if (box.clientWidth) {
        spawn(box.clientWidth * 0.2, box.clientHeight * 0.25);
        spawn(box.clientWidth * 0.8, box.clientHeight * 0.7);
      }
    };
    requestAnimationFrame(seed);
  }

  function initSticky(root) {
    $$("[data-stick]", root).forEach(function (s) {
      var pills = $$(".steps .pill", s),
        texts = $$(".step-text>div", s),
        scenes = $$(".scene", s),
        bar = $(".bar i", s);
      pills.forEach(function (p) {
        p.addEventListener("click", function () {
          var i = +p.dataset.i,
            n = pills.length;
          var total = s.offsetHeight - innerHeight;
          var y =
            s.getBoundingClientRect().top +
            scrollY +
            (n > 1 ? (i / (n - 1)) * total * 0.999 : 0) +
            2;
          window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
        });
      });
      s._upd = function () {
        var r = s.getBoundingClientRect(),
          total = s.offsetHeight - innerHeight;
        if (r.bottom < -100 || r.top > innerHeight + 100) return;
        var prog = clamp(-r.top / total, 0, 1);
        var n = pills.length;
        var i = n > 1 ? Math.min(n - 1, Math.round(prog * (n - 1))) : 0;
        bar.style.transform = "scaleX(" + prog.toFixed(3) + ")";
        if (s._i !== i) {
          s._i = i;
          pills.forEach(function (p, k) {
            p.classList.toggle("is-on", k === i);
            p.setAttribute("aria-selected", k === i);
          });
          texts.forEach(function (t, k) {
            t.classList.toggle("on", k === i);
          });
          scenes.forEach(function (t, k) {
            t.classList.toggle("on", k === i);
          });
        }
      };
    });
  }

  /* ---------------------------------------------------------------
     Lazy video
  --------------------------------------------------------------- */
  var vio =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (es) {
            es.forEach(function (e) {
              var v = e.target;
              if (e.isIntersecting) {
                if (!v.src && v.dataset.src) v.src = v.dataset.src;
                if (!reduce) {
                  var p = v.play();
                  if (p && p.catch) p.catch(function () {});
                }
              } else {
                v.pause();
              }
            });
          },
          { rootMargin: "200px 0px" }
        )
      : null;
  function watchVideos(root) {
    $$("video[data-src]", root).forEach(function (v) {
      if (vio) vio.observe(v);
      else {
        v.src = v.dataset.src;
      }
    });
  }

  /* ---------------------------------------------------------------
     Scroll loop: zoom, parallax, marquee, sticky
  --------------------------------------------------------------- */
  var live = { zoom: [], par: [], marq: [], stick: [] };
  function collect(root) {
    live.zoom = $$(".zoomer", root);
    live.par = $$(".par", root);
    live.marq = $$(".marquee", root).map(function (m) {
      var tr = $(".marquee-track", m);
      return { el: m, tr: tr, w: 0 };
    });
    live.stick = $$("[data-stick]", root);
  }
  function measure() {
    live.marq.forEach(function (m) {
      m.w = m.tr.firstElementChild.getBoundingClientRect().width;
    });
  }
  var t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    var vh = innerHeight,
      t = (now - t0) / 1000;
    if (!reduce) {
      live.zoom.forEach(function (z) {
        var r = z.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        var p = clamp((vh - r.top) / (vh * 0.75), 0, 1);
        p = 1 - Math.pow(1 - p, 3);
        z.style.transform = "scale(" + (0.86 + 0.14 * p).toFixed(4) + ")";
        z.firstElementChild.style.borderRadius =
          (110 - 82 * p).toFixed(1) + "px";
      });
      live.par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var c = r.top + r.height / 2 - vh / 2;
        el.style.transform =
          "translate3d(0," + (-c * 0.09).toFixed(1) + "px,0)";
      });
      live.marq.forEach(function (m) {
        var r = m.el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50 || !m.w) return;
        var dir = +m.el.dataset.dir;
        var off = (t * 40 + r.top * -0.7 + 100000) % m.w;
        var x = dir > 0 ? -off : off - m.w;
        m.tr.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
      });
    }
    live.stick.forEach(function (s) {
      if (s._upd) s._upd();
    });
  }

  /* ---------------------------------------------------------------
     Cursor tag
  --------------------------------------------------------------- */
  /* ---------------------------------------------------------------
     Router and page transition
  --------------------------------------------------------------- */
  var homeEl = $("#home"),
    caseEl = $("#case"),
    curtain = $("#curtain");
  var PAGES = { archive: $("#page-archive"), about: $("#page-about") };
  var PAGE_TITLES = { archive: "RomGod Archive", about: "About" };
  function hideAll() {
    homeEl.hidden = true;
    caseEl.hidden = true;
    caseEl.innerHTML = "";
    Object.keys(PAGES).forEach(function (k) {
      PAGES[k].hidden = true;
    });
  }
  var state = { view: "home", saved: 0, first: true };
  var wait = function (ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  };

  function swap(view, slug, anchor) {
    hideAll();
    if (view === "page") {
      PAGES[slug].hidden = false;
      document.title = PAGE_TITLES[slug] + " Maria Romero Godoy Portfolio";
      live = { zoom: [], par: [], marq: [], stick: [] };
      window.scrollTo(0, 0);
    } else if (view === "case") {
      caseEl.hidden = false;
      caseEl.innerHTML = caseHTML(slug);
      var p = PROJECTS.filter(function (x) {
        return x.slug === slug;
      })[0];
      document.title = p.title + " Maria Romero Godoy Portfolio";
      window.scrollTo(0, 0);
      collect(caseEl);
      watchVideos(caseEl);
      initHotspots(caseEl);
      initPopups(caseEl);
      initSticky(caseEl);
      requestAnimationFrame(measure);
      setTimeout(measure, 600);
    } else {
      homeEl.hidden = false;
      document.title = "Maria Romero Godoy Portfolio";
      live = { zoom: [], par: [], marq: [], stick: [] };
      var el = anchor && $(anchor);
      if (el) {
        var prev = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        el.scrollIntoView();
        document.documentElement.style.scrollBehavior = prev;
      } else window.scrollTo(0, state.saved || 0);
    }
    state.view = view;
  }

  function go(view, slug, anchor) {
    if (reduce || state.first) {
      state.first = false;
      swap(view, slug, anchor);
      return;
    }
    if (state.busy) return;
    state.busy = true;
    curtain.className = "curtain in";
    wait(130)
      .then(function () {
        swap(view, slug, anchor);
        var shown = $$("main").filter(function (m) { return !m.hidden; })[0];
        if (shown) {
          shown.classList.remove("page-enter");
          void shown.offsetWidth;
          shown.classList.add("page-enter");
        }
        curtain.className = "curtain out";
        return wait(210);
      })
      .then(function () {
        curtain.className = "curtain";
        state.busy = false;
      });
  }

  function route() {
    var h = location.hash,
      slug = h.slice(1);
    if (CASES[slug] || PAGES[slug]) {
      if (state.view === "home") state.saved = scrollY;
      go(CASES[slug] ? "case" : "page", slug);
    } else if (state.view !== "home") {
      go("home", null, h && h.length > 1 ? h : null);
    }
  }

  /* ---------------------------------------------------------------
     Boot
  --------------------------------------------------------------- */
  renderHome();
  initCardHover();
  watchVideos(homeEl);

  window.addEventListener("hashchange", route);
  window.addEventListener("resize", measure);
  route();
  state.first = false;
  requestAnimationFrame(frame);
})();
