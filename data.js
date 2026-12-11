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
     images: optional pictures shown on the build page, each
             { image: "assets/x.png", alt: "what it shows", caption: "", purpose: "" }.
             A picture whose file isn't there yet is simply left out.
     type:   "log" (a build log) or "gallery" (a set of items, e.g. prints). */
  builds: [
    {
      type: "log",
      slug: "garmin",
      title: "Garmin sleep & training dashboard",
      hook: "a Streamlit app on my own Garmin data that suggests a bedtime and a workout (Python, SQLite)",
      status: "in daily use",
      image: "",

      goal:
        "Turn my Garmin sleep, HRV and workout data into two answers I use every day: " +
        "what time to go to bed, and what workout to do.",

      facts: [
        { label: "Code",  value: "[github.com/wangjmryan/baseline](https://github.com/wangjmryan/baseline)" },
        { label: "Stack", value: "Python, Streamlit, pandas, SQLite" },
        { label: "Size",  value: "3,900+ lines of Python" },
        { label: "Data",  value: "6 Garmin Connect data streams, stored in SQLite" },
      ],

      done: [
        "Garmin Connect sync that handles token expiry, rate limits and paging.",
        "Bedtime target and workout recommendation from sleep, HRV and training data.",
        "Photo-based meal logging with the Gemini API.",
      ],
      next: [],

      log: [],
    },

    {
      type: "log",
      slug: "drone",
      title: "Autonomous quadcopter",
      hook: "a $150 quad that flies a GPS waypoint mission and drops a payload",
      status: "sourcing parts",
      image: "",

      goal:
        "Build an autonomous quadcopter on INAV that can fly a GPS waypoint mission and drop a " +
        "payload with a servo-actuated release. Keep the whole build near $150. It hasn't been built or flown yet.",

      // Key facts, shown as a short list on the build page.
      facts: [
        { label: "Budget",   value: "about $150 [CAD?]" },
        { label: "Firmware", value: "INAV" },
        { label: "Frame",    value: "F450" },
        { label: "Flight controller", value: "SpeedyBee F405 Wing Mini" },
        { label: "Payload",  value: "servo-actuated release" },
      ],

      done: [
        "Selected the parts: frame, motors, ESCs, props, flight controller, GPS/compass, receiver, payload servo and battery.",
      ],
      next: [
        "Finish sourcing the parts.",
        "Bench-test the flight controller and servo output with props off.",
      ],

      constraints: [
        "Total budget around $150. [Is your transmitter included?]",
        "Must run open-source firmware that supports waypoint missions.",
      ],
      decisions: [
        {
          title: "F450 frame",
          body: "[Why: e.g. cheap, rugged, lots of room to mount a GPS mast and the payload servo, spare arms are easy to find.]",
        },
        {
          title: "SpeedyBee F405 Wing Mini flight controller",
          body: "[Why: e.g. price, spare PWM outputs for the servo, built-in BEC. It's sold as a fixed-wing board, so say how you'll set it up for a quad in INAV.]",
        },
        {
          title: "INAV over Betaflight or ArduPilot",
          body: "[Why: e.g. INAV has GPS navigation and missions, which Betaflight doesn't, and it runs on this cheap F405 board.]",
        },
      ],

      // cost = price for ONE unit, as a number (no $). null if you don't know yet.
      parts: [
        { part: "F450 frame",                qty: 1, cost: null, why: "frame" },
        { part: "2212 1400KV motor",         qty: 4, cost: null, why: "motors" },
        { part: "40A ESC",                   qty: 4, cost: null, why: "motor speed control" },
        { part: "8045 props",                qty: 4, cost: null, why: "props" },
        { part: "SpeedyBee F405 Wing Mini",  qty: 1, cost: null, why: "flight controller, runs INAV" },
        { part: "M100 GPS / compass",        qty: 1, cost: null, why: "position and heading for waypoints" },
        { part: "ELRS 2.4 GHz receiver",     qty: 1, cost: null, why: "radio link" },
        { part: "MG995 servo",               qty: 1, cost: null, why: "payload release" },
        { part: "3S LiPo",                   qty: 1, cost: null, why: "battery" },
      ],

      learning: [
        "[What has surprised you so far? e.g. how much of the budget goes to the battery and radio, not the frame.]",
      ],

      // Dated updates, NEWEST FIRST. Add new entries at the top.
      log: [
        { date: "2026-11-18", text: "Started this log. Parts selected; sourcing them now." },
      ],
    },

    {
      type: "log",
      slug: "cyberdeck",
      title: "Handheld cyberdeck / runner game",
      hook: "a Raspberry Pi Pico handheld with an OLED, buttons, a buzzer and a servo, running an endless-runner game",
      status: "done",
      image: "",

      goal:
        "Started at the PRISM Collective “Build Your Own Cyberdeck” workshop, then extended on my own: " +
        "a breadboard handheld that runs an endless-runner game, with a servo that shows the game speed like a speedometer. " +
        "I wired the hardware, then uploaded, tested and debugged the firmware on the device. " +
        "The game code was written with help from an AI assistant; I directed the fixes and tuned it by playtesting.",

      facts: [
        { label: "Board",    value: "Raspberry Pi Pico (RP2040)" },
        { label: "Display",  value: "128×64 two-colour OLED over I2C, on a second I2C bus" },
        { label: "Inputs and outputs", value: "2 push buttons, a PWM buzzer, a hobby servo" },
        { label: "Firmware", value: "C++ in the Arduino IDE, Arduino Mbed OS RP2040 core, AI-assisted" },
        { label: "Started at", value: "PRISM Collective cyberdeck workshop, 1 December 2026" },
      ],

      images: [
        {
          image: "assets/cyberdeck.mp4",
          alt: "Video: the runner game playing on the OLED, held in my hand, with the Pico and breadboard wiring behind it",
          caption: "The game running on the device",
          purpose: "",
        },
      ],

      done: [
        "Wired the Pico, OLED, buttons, buzzer and servo on a breadboard.",
        "Power-on self-test: a buzzer tone, a 0–180° servo sweep, an I2C bus scan that finds the display's address, and a full-screen pixel test.",
        "A display driver that works with both SSD1306 and SH1106 controllers.",
        "An endless runner with original pixel-art sprites at about 30 fps: delta-time physics (gravity, variable-height jumps, fast-fall, speed that ramps up), random obstacles spaced by speed so every pattern can be cleared, bounding-box collisions, high scores, and title / playing / game-over screens.",
        "The servo sweeps with the game speed, a physical speedometer.",
      ],
      next: [],

      learning: [
        "Noise along the display's edge went away once I cleared the controller's full 132-column memory, not just the 128 columns the panel shows.",
        "The OLED's top band is fixed yellow, so I moved the gameplay below it to stop sprites splitting across two colours.",
        "The difficulty only felt right after playtesting on the device and tuning it.",
      ],

      log: [
        { date: "2026-12-01", text: "Built the first version at the PRISM Collective “Build Your Own Cyberdeck” workshop." },
      ],
    },

    {
      type: "log",
      slug: "stirling",
      title: "Stirling engine (CAD)",
      hook: "a Stirling engine modelled in Onshape from a step-by-step tutorial: 15 parts, one assembly, 2D drawings",
      status: "done",
      image: "",

      goal:
        "Learn Onshape parts, assemblies and drawings by modelling a complete Stirling engine, following a " +
        "step-by-step design and assembly tutorial. The power piston, displacer and flywheel are linked so the " +
        "mechanism moves together. This is CAD only; it hasn't been printed or built.",

      facts: [
        { label: "Tool",         value: "Onshape" },
        { label: "Method",       value: "followed a step-by-step design and assembly tutorial" },
        { label: "Parts",        value: "15, across 5 part studios" },
        { label: "Part studios", value: "Main Mechanism, Flywheel, Connecting Rod, Pins, Displacer" },
        { label: "Assembly",     value: "one assembly, 12 mates" },
        { label: "Drawings",     value: "2D engineering drawings of the components" },
      ],

      images: [
        {
          image: "assets/stirling_engine.png",
          alt: "Onshape render of the Stirling engine: a green spoked flywheel on a post above two round plates, with the glass piston sleeve and displacer between them",
          caption: "The assembly in Onshape",
          purpose: "power piston, displacer and flywheel joined with 12 mates",
        },
      ],

      done: [
        "Modelled the lower and upper plates, glass sleeve, piston and piston sleeve, piston rod, displacer and displacer rod, connecting rods, flywheel, flywheel post, hub and pins.",
        "Joined them in one assembly with 12 mates linking the power piston, displacer and flywheel.",
        "Made 2D engineering drawings of the components.",
      ],
      next: [],

      log: [],
    },

    {
      type: "log",
      slug: "game-panel",
      title: "Arduino game control panel",
      hook: "NASA Space Apps hackathon: an Arduino Uno panel of LEDs, a stepper and knobs, built to control our Mars game",
      status: "done",
      image: "",

      goal:
        "Built with a teammate at the NASA Space Apps hackathon: an Arduino Uno panel with 9 LEDs, a stepper motor and " +
        "3 potentiometers, meant to show our game's live state and let the knobs set its three power channels. " +
        "The game side is ready for it, but we didn't get the panel connected to the game before the end of the hackathon.",

      facts: [
        { label: "Event",  value: "NASA Space Apps Challenge 2026, Junior Astronaut Mission Trainer challenge" },
        { label: "Game",   value: "Marsivity, our team's Unity game about running a Mars outpost in Gale Crater on real NASA data" },
        { label: "Code",   value: "[github.com/aren-gg/NASA-SpaceAppsChallenge2026](https://github.com/aren-gg/NASA-SpaceAppsChallenge2026)" },
        { label: "Board",  value: "Arduino Uno" },
        { label: "Parts",  value: "9 LEDs, a stepper motor, 3 potentiometers" },
      ],

      done: [],
      next: [],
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
