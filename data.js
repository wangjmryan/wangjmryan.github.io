/* ==========================================================================
   data.js — everything under the tabs lives here. (The name, bio and links
   at the top of the page are in index.html.)
   --------------------------------------------------------------------------
   Edit this file, save, and refresh the page.

   To add a project, copy the block below into the projects list, fill it in,
   and put its photos in assets/. Everything else follows by itself: the row
   on the home page, the popout and its link (yoursite/#slug). Only slug,
   title, hook and skills are required; delete the lines you don't need.

    {
      slug: "power-board",               // lowercase, no spaces; the project's link
      title: "Power board",
      hook: "What it is, in a few words",
      status: "In progress",             // leave out when it's finished
      team: "...", role: "...",          // for team projects
      skills: ["Electronics"],           // filled bubbles in the popout
      tools: "Altium, Soldering iron",    // outlined bubbles, split at each comma
      code: "https://github.com/...",
      text: "Why you made it and what you did.",
      points: ["Specific things you did, a short line each."],
      more: ["Longer details, shown after a click on More."],
      thumb: "assets/thumbs/power-board.webp",   // a small crop for the home page, 480x360; without it, the first photo
      media: [                           // two to a row; an odd one out gets its own row
        { image: "assets/board.webp", alt: "What the photo shows", caption: "A few words" },
        { image: "assets/wide.webp", alt: "...", ratio: "16 / 9" },       // photos are cropped to 4:3 unless you give their shape
        { video: "assets/test.mp4", image: "assets/test-still.webp", alt: "...", caption: "..." },
      ],
    },

   - Projects show in the order they're listed: strongest first.
   - Links work in text, points, more, team and captions: [the words](https://the-url). **Words** are bold.
     Not in the hook, since the whole row is already a link.
   - Keep a comma after every item in a list.
   ========================================================================== */

const SITE = {
  updated: "29 December 2026",   // shown at the bottom of the page

  projects: [
    {
      slug: "rov", title: "Underwater ROV", status: "In progress",
      hook: "Frame, cable clamp and float",
      thumb: "assets/thumbs/rov.webp",
      team: "[Waterloo Underwater Technology Team](https://wutt.info/)", role: "Mechanical team member, 2026 – present",
      skills: ["Mechanical", "Robotics"], tools: "Onshape, Aluminum extrusion, Bandsaw",
      text: "For the [MATE ROV Competition](https://materovcompetition.org).",
      points: [
        "Cut, finished and assembled all 19 members of the frame.",
        "Designed a two-piece clamp that keeps the wiring in place.",
        "Now designing a modular enclosure for a float.",
      ],
      media: [
        { image: "assets/wutt_rov_thrusters.webp", alt: "The ROV on a shelf: an aluminum-extrusion frame around a clear electronics tube, with cables running out of it and blue thrusters on both sides", caption: "ROV during assembly" },
        { image: "assets/wutt_rov_cad.webp", alt: "CAD model of the whole ROV: an aluminum-extrusion frame with pink foam on top, blue thrusters, a clear electronics tube and a gripper at the front", caption: "The team's CAD of the full ROV", ratio: "640 / 451" },
        { model: "assets/wutt_clamp.stl", image: "assets/wutt_clamp_cad.webp", alt: "CAD render of the two-piece cable clamp: a block with a rounded channel for the cable and slots through its sides, on a lower piece shaped to sit in the frame's channel", caption: "My cable clamp. Drag to turn it", ratio: "2 / 1" },
      ],
    },
    {
      slug: "robot-navigation", title: "Robot navigation in simulation",
      hook: "Lidar mapping and path planning",
      thumb: "assets/thumbs/robot-navigation.webp",
      skills: ["Robotics", "Software"], tools: "ROS 2, C++, Docker, Gazebo, Foxglove",
      code: "https://github.com/wangjmryan/wato_asd_training",
      text: "I built this together with AI for [WATonomous](https://www.watonomous.ca)'s software bootcamp, from their [training repo](https://github.com/WATonomous/wato_asd_training) and guide.",
      points: ["The robot maps with lidar, plans a path and drives to a goal.", "It kept clipping walls, so I tuned the planner to stay further away."],
      more: [
        "**Costmap**: turns each lidar scan into a grid, with extra cost near obstacles.",
        "**Map memory**: joins those grids into one map. It never forgets, so an obstacle that moved would leave a \"ghost wall\" behind.",
        "**Planner**: finds a path to the goal with A* search, and keeps replanning.",
        "**Control**: steers towards a point a little further along the path (pure pursuit).",
      ],
      media: [{ video: "assets/robot_navigation.mp4", image: "assets/robot_navigation.webp", alt: "Top-down view of the simulated robot following a green path around obstacles", caption: "4x speed. Green is the planned path", ratio: "1 / 1" }],
    },
    {
      slug: "cyberdeck", title: "Handheld cyberdeck",
      hook: "My own Chrome Dino game",
      thumb: "assets/thumbs/cyberdeck.webp",
      skills: ["Electronics", "Software"], tools: "Raspberry Pi Pico, OLED (I2C), C++, Arduino IDE",
      text: "I started this at a [PRISM Collective](https://prismcollective.ca) workshop, then wired it and wrote the game.",
      points: [
        "The game runs at 30 FPS and saves high scores.",
      ],
      more: [
        "Added a startup self-test and support for two common OLED controllers.",
        "Fixed display issues, including edge noise and sprites splitting across the screen's yellow band.",
      ],
      media: [{ image: "assets/cyberdeck.webp", alt: "The runner game on the OLED, with the Pico and wiring on a breadboard behind it", caption: "The game running on the device" }],
    },
    {
      slug: "farm-robot", title: "Farm robot", status: "In progress",
      hook: "Early concepts",
      thumb: "assets/thumbs/farm-robot.webp",
      team: "[Sustainable Physical AI Society](https://uwspais.ca)", role: "Perception and vision, 2026 – present",
      skills: ["Robotics"],
      text: "We're exploring a modular robot for farms, with an all-terrain base, an arm and sensors.",
      points: ["Visited a strawberry farm to ask a farmer about their challenges."],
      media: [
        { image: "assets/farm_visit.webp", alt: "Two people seen from behind, walking along a gravel lane towards farm fields at sunset", caption: "Visiting the farm" },
        { image: "assets/farm_robot_husky.webp", alt: "A yellow and black Clearpath Husky, a four-wheeled robot, on a harvested field at dusk with a laptop open on top", caption: "[Clearpath Husky](https://uwaterloo.ca/robohub/profiles/husky) in the field" },
        { video: "assets/farm_robot_walkaround.mp4", image: "assets/farm_robot_walkaround.webp", alt: "Walking around the parked Clearpath Husky beside rows of plants covered in straw", caption: "Walkaround" },
      ],
    },
    {
      slug: "marsivity", title: "Marsivity",
      hook: "Mars survival game",
      thumb: "assets/thumbs/marsivity.webp",
      skills: ["Software", "Electronics"], tools: "Unity, C#, Arduino Uno",
      code: "https://github.com/wangjmryan/MARSivity",
      text: "Our team's game for the [Junior Astronaut Mission Trainer](https://www.spaceappschallenge.org/2026/challenges/junior-astronaut-mission-trainer/) challenge at [NASA Space Apps](https://www.spaceappschallenge.org), since overhauled.",
      points: [
        "Made most of the tools and their UI in the hackathon version.",
        "Made the new sprayer, shovel and lamp.",
      ],
      more: ["Wrote the Arduino firmware for a control panel with knobs and LEDs, helped wire it, and designed knobs in CAD. The panel worked, but we left it out to focus on the game."],
      media: [
        { image: "assets/marsivity_new_tools.webp", alt: "A tool shed in the greenhouse with a green sprayer, a shovel hanging on a pegboard and a lamp", caption: "My sprayer, shovel and lamp", ratio: "16 / 9" },
        { image: "assets/marsivity_hologram.webp", alt: "Gloved hands in front of a glowing hologram of Mars inside the base", caption: "The hub", ratio: "16 / 9" },
        { image: "assets/marsivity_rover.webp", alt: "Driving the rover across red ground, hands on the wheel, with the base ahead", caption: "Driving through Gale Crater", ratio: "16 / 9" },
        { image: "assets/marsivity_solar_flare.webp", alt: "Green and purple lights in the night sky over the base", caption: "Solar flare", ratio: "16 / 9" },
      ],
    },
    {
      slug: "baseline", title: "Baseline", status: "In daily use",
      hook: "Garmin training dashboard",
      thumb: "assets/thumbs/baseline.webp",
      skills: ["Software"], tools: "Python, Streamlit, SQLite, Gemini API",
      code: "https://github.com/wangjmryan/baseline",
      text: "I built this to train for my first sprint triathlon. It syncs my Garmin data and logs meals from photos.",
      media: [{ image: "assets/garmin_today.webp", alt: "Today tab showing sleep, recovery, bedtime and a suggested workout using sample data", caption: "Today tab, sample data", ratio: "1400 / 984" }],
    },
    {
      slug: "cad", title: "CAD projects",
      hook: "Stirling engine and pressure plate",
      thumb: "assets/thumbs/stirling.webp",
      skills: ["Mechanical"], tools: "Onshape, SolidWorks, 2D drawings",
      text: "Modelled by following tutorials.",
      points: ["Stirling engine: 15 parts and 12 mates, in Onshape.", "Pressure plate: the part and its 2D drawing, in SolidWorks."],
      media: [
        { model: "assets/stirling_engine.stl", runs: true, image: "assets/stirling_engine.webp", alt: "CAD model of the Stirling engine assembly", caption: "Stirling engine. Drag the wheel to run it", ratio: "1 / 1" },
        { model: "assets/pressure_plate.stl", image: "assets/pressure_plate.webp", alt: "CAD model of the pressure plate, a round plate with six hollow posts", caption: "Pressure plate. Drag to turn it", ratio: "1 / 1" },
        { image: "assets/pressure_plate_drawing.webp", alt: "2D drawing of the pressure plate with front, section and detail views and their dimensions", caption: "Pressure plate drawing", ratio: "2000 / 1099" },
      ],
    },
  ],

  // Newest first. Keep each text to one short line. Links work in title, role and text. logo is a picture with a
  // see-through background; oneColour lets it turn white in dark mode.
  experience: [
    {
      title: "[Waterloo Underwater Technology Team](https://wutt.info/)", dates: "Sep 2026 – now", role: "Mechanical team",
      logo: "assets/logos/wutt.webp",
      text: "Built our [underwater ROV](#rov)'s frame. Now designing a float.",
    },
    {
      title: "[Sustainable Physical AI Society](https://uwspais.ca)", dates: "Nov 2026 – now", role: "Perception and vision",
      logo: "assets/logos/spais.webp", oneColour: true,
      text: "Wrote the requirements for our [farm robot](#farm-robot).",
    },
    {
      title: "[CUTC 2027](https://www.cutc.ca)", dates: "Nov 2026 – now", role: "Operations team",
      logo: "assets/logos/cutc.webp",
      text: "Finding speakers for a student tech conference.",
    },
    {
      title: "[Lifeguard and swim instructor](https://www.newmarket.ca/swimming)", dates: "Jul 2025 – Nov 2026", role: "Town of Newmarket, Champion Swimming",
      logo: "assets/logos/newmarket.webp", oneColour: true,
      text: "Taught 60+ youth to swim.",
    },
    {
      title: "Central York Leadership Group", dates: "Nov 2023 – Jun 2026", role: "Co-president",
      logo: "assets/logos/cylg.webp",
      text: "Led about 20 students through 15+ community events.",
    },
    {
      title: "Coins & Connections", dates: "Nov 2023 – 2026", role: "Co-founder",
      logo: "assets/logos/coins-and-connections.webp",
      text: "Ran free financial literacy workshops for 100+ youth.",
    },
  ],

  // The tiles. Each has a big line (title or numbers), a quote if you like, and a small one (text).
  // href makes the whole tile a link; poem shows a poem's first lines and opens it;
  // tags is a list of words, each in a rounded outline; image, alt and caption make a photo.
  aboutMe: [
    { poem: "lachrymose", text: "Lachrymose, a poem on human emotion" },
    { image: "assets/photo_tetons.webp", alt: "Ryan from behind, sitting on a rock and facing the Teton mountains", caption: "I love exploring the great outdoors!" },
    { numbers: [["750 m", "swim", 0.75], ["20 km", "bike", 20], ["5 km", "run", 5]],   // the last value sets the line's length
      text: "My first sprint triathlon: [Supertri Toronto](https://supertri.com/toronto-triathlon/sprint/), July 2027. I built [a dashboard](#baseline) to keep my training on track." },
    { title: "Faith or revolt?", quote: "Ignoring these questions is to drift through life without truly living.", text: "From my 3,700-word essay on Kierkegaard, Camus and finding meaning", href: "assets/existentialism_essay.pdf" },
    { title: "Interests", tags: ["Triathlon", "Mixed Martial Arts", "Snowboarding", "Baking", "Reading", "Poetry", "Guitar", "Philosophy"] },
  ],

  // Each opens in a popout at #slug. Line breaks are kept; *stars* make italics.
  poems: [
    { slug: "lachrymose", title: "Lachrymose", poem: `Why do we cry?
Our body is a
Machine
With its tell-tale signs.
Sweat weeps of exertion,
and blood wells up from a wound.
Predictable,
For each has its function.
But tears?
Something is
Wrong.
Why do we cry?
Do we cry to wash our eyes
In hopes of seeing something new?
To dilute the pain?
Your tears are but a feeble cry
A vain attempt to challenge fate.
But these tears are of sweat from a toil impalpable.
These tears, are of blood from a wound unseen.
Something so futile yet so…
Human.
So why do we cry?
Sweat, blood, and tears
Are a reminder,
Perhaps,
That we still hurt.
That we still *live*.` },
  ],
};
