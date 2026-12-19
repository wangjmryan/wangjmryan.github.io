
/* ==========================================================================
   data.js — All of the site's content lives here.
   --------------------------------------------------------------------------
   Edit this file, save, and refresh the page. You don't need to edit
   index.html to change the content.

   Conventions
   - Links inside text: [link text](https://the-url).
   - Anything in [SQUARE BRACKETS] without a URL is a placeholder.
   - Replace placeholders with your own content.
   - Dates use YYYY-MM-DD format, e.g. "2026-11-18".
   - Keep a comma after every item in a list.
   ========================================================================== */

const SITE = {
  name: "Ryan Wang",
  updated: "2026-12-10",   // Last updated

  /* ---------------------------------------------------------------- About
     A short introduction. Start with what you're studying and what
     you're interested in. Keep it conversational. */
  bio: [
    "I'm a first-year Systems Design Engineering student at [Waterloo](https://uwaterloo.ca), interested in robotics and looking for a Summer 2027 co-op.",
    "I'm part of the mechanical team at Waterloo Underwater Technology Team, where I'm working on an ROV for the MATE competition. I'm also on the perception and vision team at SPAIS, where we're exploring ways to use robotics in agriculture.",
    "Outside of engineering, I'm training for my first triathlon, practising Muay Thai and BJJ, and usually reading or trying out a new baking recipe.",
  ],

  links: {
    email:    "wangjmryan@gmail.com",
    resume:   "assets/resume.pdf",
    linkedin: "https://www.linkedin.com/in/wjmryan",
    github:   "https://github.com/wangjmryan",
  },

  /* ---------------------------------------------------------- Projects
     Projects I've worked on, listed in order.
     Each project has its own page at #build/<slug>.

     status: Current state of the project.
     image:  Optional thumbnail for the project list.
     images: Optional photos on the project page.
     type:   "log" for a build log or "gallery" for a collection. */
  builds: [
    {
      type: "log",
      slug: "garmin",
      title: "Baseline: Garmin training dashboard",
      hook: "A dashboard for tracking sleep, recovery, workouts and nutrition.",
      status: "in daily use",
      image: "",
      goal: "I built this to get a better picture of how I'm recovering and training for my first sprint triathlon. It syncs Garmin data into SQLite and uses Gemini to log meals from photos.",
      facts: [
        { label: "Code", value: "[GitHub](https://github.com/wangjmryan/baseline)" },
        { label: "Stack", value: "Python, Streamlit, SQLite, Gemini API" },
      ],
      images: [
        { image: "assets/garmin_today.png", alt: "Today tab showing sleep, recovery, bedtime and a suggested workout using sample data" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "drone",
      title: "Autonomous quadcopter",
      hook: "Building an F450 quadcopter for GPS-guided flight and payload release.",
      status: "sourcing parts",
      image: "",
      goal: "I'm putting together a budget quadcopter that can fly a GPS waypoint mission and release a small payload. I've selected the main components, but haven't started building or flying it yet.",
      facts: [
        { label: "Frame", value: "F450, 930KV motors, 30A BLHeli_S ESCs, 3S 5200mAh LiPo" },
        { label: "Flight controller", value: "MicoAir743 V2" },
        { label: "Navigation", value: "GPS module, ELRS 2.4 GHz" },
        { label: "Payload", value: "MG995 servo release" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "cyberdeck",
      title: "Handheld cyberdeck",
      hook: "A Raspberry Pi Pico handheld with my own version of the Chrome Dino game.",
      status: "done",
      image: "",
      goal: "I started this at a PRISM Collective cyberdeck workshop and continued working on it afterwards. I wired the components, wrote the game in C++, and tested and debugged it directly on the device.",
      facts: [
        { label: "Hardware", value: "Raspberry Pi Pico, 128×64 OLED (I2C), buttons, buzzer" },
        { label: "Software", value: "C++, Arduino IDE" },
      ],
      images: [
        { image: "assets/cyberdeck.webp", alt: "The runner game displayed on the OLED, with the Pico and wiring on a breadboard in the background" },
      ],
      done: [
        "Added a startup self-test and support for two common OLED controllers.",
        "Built a runner game that runs at 30 FPS and saves high scores.",
        "Fixed display issues, including edge noise and sprites splitting across the screen's yellow band.",
      ],
      log: [],
    },

    {
      type: "log",
      slug: "stirling",
      title: "Stirling engine CAD",
      hook: "A 15-part Stirling engine assembly modelled in Onshape.",
      status: "done",
      image: "",
      goal: "Modelled the engine in Onshape by following a step-by-step tutorial. This was a CAD exercise; I haven't built the physical engine.",
      facts: [
        { label: "Parts", value: "15 parts across 5 part studios" },
        { label: "Assembly", value: "12 mates connecting the piston, displacer and flywheel" },
      ],
      model: "assets/stirling_engine.stl",
      images: [
        { image: "assets/stirling_engine.png", alt: "Onshape render of the Stirling engine assembly" },
      ],
      log: [],
    },

    {
      type: "log",
      slug: "marsivity",
      title: "Marsivity",
      hook: "A Mars survival game built with NASA data for the NASA Space Apps Challenge.",
      status: "done",
      image: "",
      goal: "Our team built a Unity game for the Junior Astronaut Mission Trainer challenge. I worked on the home screen, expedition tools, base camp and survey sites. I also helped build an Arduino knob controller intended to interact with the game.",
      facts: [
        { label: "Code", value: "[GitHub](https://github.com/aren-gg/NASA-SpaceAppsChallenge2026)" },
        { label: "Stack", value: "Unity, C#, Arduino Uno" },
      ],
      images: [
        { image: "assets/marsivity_terrain_tracks.png", alt: "Astronaut beside the rover and its tracks in Gale Crater, with the outpost in the background" },
        { image: "assets/marsivity_hub.png", alt: "The astronaut inside the outpost's domed command hub" },
      ],
      log: [],
    },

    {
      type: "gallery",
      slug: "prints",
      title: "3D-printed parts",
      hook: "A collection of parts I've designed, printed and tested.",
      status: "ongoing",
      image: "",
      // Add a photo, part name and a short description for each item.
      items: [
        { image: "", alt: "", caption: "[Part name]", purpose: "[What it does and what you made it for]" },
        { image: "", alt: "", caption: "[Part name]", purpose: "[What it does and what you made it for]" },
      ],
      log: [],
    },
  ],

  /* ------------------------------------------------------------- Teams
     Student design teams and what I've worked on with them. */
  team: [
    {
      name: "Waterloo Underwater Technology Team",
      role: "Mechanical team member, 2026 – present",
      points: [
        "Fabricated all 19 aluminum-extrusion members of our ROV frame for the MATE ROV competition: cutting, finishing and assembly.",
        "Designed a two-piece cable-management clamp in Onshape to attach to the frame and keep wiring in place.",
        "Currently designing a modular enclosure in Onshape for a vertical-profiling float.",
      ],
    },
    {
      name: "Sustainable Physical AI Society",
      role: "Perception and vision, 2026 – present",
      points: [
        "Working on early concepts for a modular agricultural robot, combining an all-terrain base, robotic arm and sensors.",
        "Visited a local strawberry farm to speak with a farmer and better understand the challenges our robot could address.",
      ],
    },
  ],

  /* ---------------------------------------------------------- Software
     Additional software projects. Hidden while empty.

     Example:
     {
       title: "Line-follower simulation",
       hook: "A PID line follower built in Python",
       url: "https://github.com/..."
     } */
  software: [],
};
