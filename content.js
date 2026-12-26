/* ============================================================
   EDIT THIS FILE to update the whole website.

   - Anything in [square brackets] is a placeholder. Replace it,
     brackets included, with the real detail. Visitors never see
     placeholders: unfinished items stay hidden until filled in.
     To see them, open the page with ?draft at the end of the address.
   - Photos: put the file in the "images" folder, then write
     its path, for example  photo: "images/portrait.jpg"
   - To hide a section, empty its list, for example  gallery: []
   - Keep the quotes and commas as they are.
   ============================================================ */
window.ANCHOR = {
  name: "Palak Asnani",
  nameHindi: "पलक",                    // the big name on the opening screen
  role: "Event anchor and emcee",
  tagline: "Weddings, sangeets and live events, hosted from Beawar, Rajasthan.",

  // The big line in the middle of the page, in Palak's own words (from the reel)
  statement: "Shaadi me anchor esa bulao jo 2-3 ko nahi, sabko nachaye.",

  // Short silent clip on the opening screen. Keep it under 2 MB so phones load it fast
  heroClip: "video/hero-clip.mp4",
  // Computers show three clips side by side, one behind each letter
  heroClipsWide: ["video/hero-clip-2.mp4", "video/hero-clip-3.mp4"],

  // Showreel: a YouTube link, or a file in the "video" folder
  showreel: "video/showreel.mp4",
  showreelShape: "tall",               // "tall" for phone reels, "wide" for normal video
  showreelPoster: "images/reel-poster.jpg",
  // Optional second reel, shown beside the first when the shape is "tall"
  secondReel: "video/sindhi-wedding.mp4",
  secondReelPoster: "images/sindhi-poster.jpg",
  showreelNote: "Two weddings, one of them Sindhi, and a full dance floor at both.",

  about: {
    photo: "images/portrait.jpg",
    paragraphs: [
      "Palak Asnani is an event anchor from Beawar, Rajasthan, most at home with a mic in hand and a wedding crowd in front.",
      "The aim is simple: get everyone involved, from the front row to the relatives at the back.",
      "[How Palak started, and how Palak prepares for an event.]"
    ],
    facts: [
      ["Based in", "Beawar, Rajasthan"],
      ["Hosting since", "[Year]"],
      ["Languages", "[e.g. Hindi, English, Punjabi]"],
      ["Travels", "[e.g. Across India and abroad]"],
      ["Training", "[Course, theatre group or degree]"],
      ["Awards", "[Award name, year]"]
    ]
  },

  // What they host
  services: [
    { name: "Weddings and sangeets", text: "Family introductions, games, performances and couple entries, kept moving and kept personal." },
    { name: "Corporate events", text: "Conferences, award nights, dealer meets and annual days, with names and titles said correctly." },
    { name: "Product launches", text: "Building up to the reveal, briefing the audience and handing over to speakers." },
    { name: "Concerts and college fests", text: "Warming up the crowd, artist introductions and filling the gaps between sets." },
    { name: "Private parties", text: "Birthdays, anniversaries and reunions, with games that suit the guests." }
  ],

  // Past events. "type" makes the filter buttons.
  events: [
    { year: "[Year]", name: "[Event name]", type: "Wedding", place: "[Venue, city]", client: "[Client or planner]" },
    { year: "[Year]", name: "[Event name]", type: "Corporate", place: "[Venue, city]", client: "[Company]" },
    { year: "[Year]", name: "[Event name]", type: "Launch", place: "[Venue, city]", client: "[Brand]" },
    { year: "[Year]", name: "[Event name]", type: "Live show", place: "[Venue, city]", client: "[Organiser]" },
    { year: "[Year]", name: "[Event name]", type: "Wedding", place: "[Venue, city]", client: "[Client or planner]" },
    { year: "[Year]", name: "[Event name]", type: "Corporate", place: "[Venue, city]", client: "[Company]" }
  ],

  // The first photo is shown largest
  gallery: [
    { photo: "images/wedding-crowd.jpg", caption: "Getting the crowd's hands up" },
    { photo: "images/wedding-mic.jpg", caption: "On the mic at a wedding" },
    { photo: "images/sindhi-wedding-stage.jpg", caption: "Games at a Sindhi wedding" },
    { photo: "images/wedding-stage.jpg", caption: "Hosting from the stage" },
    { photo: "images/sindhi-wedding-crowd.jpg", caption: "The dance floor at a Sindhi wedding" }
  ],

  // Use real quotes only, with the person's permission
  testimonials: [
    { quote: "[Paste a real client quote here.]", name: "[Client name]", event: "[Event, year]" },
    { quote: "[Paste a second client quote here.]", name: "[Client name]", event: "[Event, year]" }
  ],

  faqs: [
    { q: "How early should we book?", a: "[e.g. Two to three months ahead in wedding season]" },
    { q: "What does the fee cover?", a: "[e.g. Planning call, script and hosting hours. Travel and stay are extra]" },
    { q: "What do you need at the venue?", a: "[e.g. Two cordless mics, a stage monitor and a green room]" },
    { q: "Can you host in more than one language?", a: "[Languages, and whether they can be mixed in one show]" }
  ],

  contact: {
    whatsapp: "",   // country code then number, digits only, e.g. "919800000000"
    phone: "",      // as it should be shown, e.g. "+91 98000 00000"
    email: "",
    instagram: "https://www.instagram.com/anchor_palak_asnani_/",  // full links
    youtube: "",
    facebook: "",
    linkedin: ""
  }
};
