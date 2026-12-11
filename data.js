/* ==========================================================================
   data.js — ALL of the site's content lives here.
   --------------------------------------------------------------------------
   Edit this file, save, refresh the page. You never need to touch index.html
   for content.

   Conventions
   - Links inside text: write [the words](https://the-url). Example:
       "I'm on [WUTT](https://example.com), building an underwater rover."
   - Anything else in [SQUARE BRACKETS] (no (url) after it) is a placeholder.
     It shows up highlighted on the page until you replace it.
   - Text marked DRAFT was written for you. Rewrite it in your own words.
   - Dates are YYYY-MM-DD, e.g. "2026-11-18".
   - Keep a comma after every item in a list.
   ========================================================================== */

const SITE = {
  name: "Ryan Wang",
  updated: "2026-12-10",   // shown at the bottom of the page

  /* ---------------------------------------------------------------- Bio
     DRAFT. A few short paragraphs, in your own voice. The first one is what
     a recruiter reads first, so it says who you are and what you're after. */
  bio: [
    "I'm a first-year Systems Design Engineering student at [Waterloo](https://uwaterloo.ca), looking for a Summer 2027 co-op in mechanical design, manufacturing or robotics.",
    "I'm on the mechanical team at the Waterloo Underwater Technology Team, where we're building an ROV for the MATE competition, and I'm a systems engineer at SPAIS, where we're designing an agricultural robot around problems a local farmer told us about. On my own I've modelled a Stirling engine in Onshape and I'm putting together a $150 autonomous quadcopter.",
    "Outside of engineering I'm training for a triathlon, I do Muay Thai and BJJ, and I bake, play chess and read a lot of fiction and philosophy.",
  ],

  links: {
    email:    "wangjmryan@gmail.com",
    resume:   "assets/resume.pdf",   // replace the file to update it (keep the name so old links work)
    linkedin: "https://www.linkedin.com/in/wjmryan",
    github:   "https://github.com/wangjmryan",
  },

  /* ------------------------------------------------------------- Building
     Your own projects, shown in this order. Each one gets its own page at
     #build/<slug> with the full log.

     status: write it how you'd say it, e.g. "planning", "sourcing parts",
             "in progress", "done".
     image:  optional photo for the list, e.g. "assets/drone.jpg". A photo
             with a plain or cut-out background looks best.
     images: optional pictures on the build page, each
             { image: "assets/x.png", alt: "what it shows" }.
             A picture whose file isn't there yet is simply left out.
     type:   "log" (a build log) or "gallery" (a set of items, e.g. prints). */
  builds: [
    {
      type: "log",
      slug: "garmin",
      title: "Garmin sleep & training dashboard",
      hook: "tells me when to sleep and how to train, from my own Garmin data",
      status: "in daily use",
      image: "",
      goal: "A Streamlit app I use every day. It pulls my sleep, HRV and workouts from Garmin Connect and turns them into a bedtime and a workout.",
      facts: [
        { label: "Code",  value: "[github.com/wangjmryan/baseline](https://github.com/wangjmryan/baseline)" },
        { label: "Stack", value: "Python, Streamlit, SQLite, Gemini API" },
      ],
      images: [
        { image: "assets/garmin_today.png", alt: "The dashboard's Today tab: last night's sleep score, a recovery check, tonight's bedtime and a suggested workout (sample data)" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "drone",
      title: "Autonomous quadcopter",
      hook: "a $150 quad that flies a GPS mission and drops a payload",
      status: "sourcing parts",
      image: "",
      goal: "An INAV quad that flies a GPS waypoint mission and drops a payload with a servo. Parts are picked; it hasn't been built or flown yet.",
      facts: [
        { label: "Frame",  value: "F450, 2212 1400KV motors, 40A ESCs, 3S LiPo" },
        { label: "Flight controller", value: "SpeedyBee F405 Wing Mini on INAV" },
        { label: "Nav and link", value: "M100 GPS/compass, ELRS 2.4 GHz" },
        { label: "Payload", value: "MG995 servo release" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "cyberdeck",
      title: "Handheld cyberdeck",
      hook: "a Raspberry Pi Pico handheld running a runner game I built",
      status: "done",
      image: "",
      goal: "Started at the PRISM Collective cyberdeck workshop, then extended on my own. I wired it, then tested and debugged the game on the device.",
      facts: [
        { label: "Hardware", value: "Raspberry Pi Pico, 128×64 OLED (I2C), buttons, buzzer, servo" },
        { label: "Firmware", value: "C++, Arduino IDE" },
      ],
      images: [
        { image: "assets/cyberdeck.jpg", alt: "The runner game on the OLED, held in my hand, with the Pico and breadboard wiring behind it" },
      ],
      done: [
        "Self-test on power-up, and a driver for both common OLED controllers.",
        "A 30 fps runner game with high scores; the servo shows the game speed.",
        "Fixed edge noise and sprites splitting across the screen's yellow band.",
      ],
      log: [],
    },

    {
      type: "log",
      slug: "stirling",
      title: "Stirling engine (CAD)",
      hook: "a 15-part Onshape assembly with drawings",
      status: "done",
      image: "",
      goal: "A Stirling engine modelled in Onshape by following a step-by-step tutorial, with 2D drawings of the parts. CAD only; not built.",
      facts: [
        { label: "Parts",    value: "15, in 5 part studios" },
        { label: "Assembly", value: "12 mates linking piston, displacer and flywheel" },
      ],
      model: "assets/stirling_engine.stl",   // binary STL, turned in 3D; the picture is the fallback
      images: [
        { image: "assets/stirling_engine.png", alt: "Onshape render of the Stirling engine: a green spoked flywheel on a post above two round plates" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "marsivity",
      title: "Marsivity",
      hook: "a Mars-outpost game on real NASA data, made at NASA Space Apps",
      status: "done",
      image: "",
      goal: "Our team's Unity game for the NASA Space Apps 2026 Junior Astronaut Mission Trainer challenge. I added the home screen, the expedition tools, base camp and survey sites, and co-built an Arduino knob panel meant to control it.",
      facts: [
        { label: "Code",  value: "[github.com/aren-gg/NASA-SpaceAppsChallenge2026](https://github.com/aren-gg/NASA-SpaceAppsChallenge2026)" },
        { label: "Stack", value: "Unity, C#, Arduino Uno" },
      ],
      images: [
        { image: "assets/marsivity_terrain_tracks.png", alt: "The astronaut beside the rover and its tracks in Gale Crater at night, with the outpost behind" },
        { image: "assets/marsivity_garden_ripe.png", alt: "Ripe crops in the outpost's greenhouse beds" },
      ],
      log: [],
    },

    {
      type: "gallery",
      slug: "prints",
      title: "3D-printed parts",
      hook: "parts I've designed and printed, and what each one is for", // DRAFT
      status: "ongoing",
      image: "",
      // Each item: a photo (optional), a name and what it's for.
      items: [
        { image: "", alt: "", caption: "[Part name]", purpose: "[What it does / why you made it]" },
        { image: "", alt: "", caption: "[Part name]", purpose: "[What it does / why you made it]" },
      ],
      log: [],
    },
  ],

  /* ---------------------------------------------------------------- Teams
     Student design teams. Optional images: same shape as a build's images. */
  team: [
    {
      name: "Waterloo Underwater Technology Team",
      role: "mechanical team member, 2026 – present",
      points: [
        "Cut and finished aluminum extrusion on a bandsaw and helped assemble the frame of our MATE ROV.",
        "Designed a two-part cable-management clamp in Onshape that mounts to the frame and keeps wiring secure.",
        "In progress: a modular Onshape enclosure for a vertical-profiling float.",
      ],
      images: [
        {
          image: "assets/cable_management_clamp.png",
          alt: "Onshape screenshot of the two-part cable-management clamp that mounts to the rover's aluminum extrusion",
          caption: "Cable-management clamp",
          purpose: "two parts, mounts to the frame's extrusion",
        },
      ],
    },
    {
      name: "Sustainable Physical AI Society",
      role: "systems engineer, 2026 – present",
      points: [
        "Early design of a modular farm robot: all-terrain base, robotic arm and sensors.",
        "Interviewed a local farmer on-site and turned their problems into requirements.",
      ],
    },
  ],

  /* ------------------------------------------------------------- Software
     Hidden while empty. Example:
     { title: "Line-follower sim", hook: "PID line follower in Python", url: "https://github.com/..." }, */
  software: [],
};
