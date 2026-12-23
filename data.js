/* ==========================================================================
   data.js — everything the site says lives here.
   --------------------------------------------------------------------------
   Edit this file, save, and refresh the page.

   To add a project, copy the block below into the projects list, fill it in,
   and put its photos in assets/. Everything else follows by itself: the row
   on the home page, the popout and its link (yoursite/#slug). Only slug,
   title, hook and skills are required; delete the lines you don't need.

    {
      slug: "power-board",               // lowercase, no spaces; the project's link
      title: "Power board",
      hook: "One line on what it is.",
      status: "In progress",             // leave out when it's finished
      team: "...", role: "...",          // for team projects
      skills: ["Electronics"],           // shown in the popout
      tools: "Altium, soldering iron",
      code: "https://github.com/...",
      text: "Why you made it and what you did.",
      points: ["Specific things you did."],
      media: [                           // the first one is the thumbnail; the rest fold away
        { image: "assets/board.webp", alt: "What the photo shows", caption: "A few words" },
        { video: "assets/test.mp4", image: "assets/test-still.webp", alt: "...", caption: "..." },
      ],
    },

   - Projects show in the order they're listed: strongest first.
   - Links work in text, points, team and captions: [the words](https://the-url).
     Not in the hook, since the whole row is already a link.
   - Keep a comma after every item in a list.
   ========================================================================== */

const SITE = {
  name: "Ryan Wang",
  updated: "22 December 2026",   // shown at the bottom of the page

  intro: "I'm a first-year Systems Design Engineering student at [Waterloo](https://uwaterloo.ca), interested in robotics and looking for a Summer 2027 co-op.",
  about: "Outside of engineering, I'm training for my first triathlon, practising Muay Thai and BJJ, and usually reading or trying out a new baking recipe.",

  links: {
    resume:   "assets/resume.pdf",
    email:    "wangjmryan@gmail.com",
    linkedin: "https://www.linkedin.com/in/wjmryan",
    github:   "https://github.com/wangjmryan",
  },

  projects: [
    {
      slug: "rov", title: "Underwater ROV", status: "In progress",
      hook: "The frame, cable clamp and float enclosure for a competition ROV.",
      team: "Waterloo Underwater Technology Team", role: "Mechanical team member, 2026 – present",
      skills: ["Mechanical", "Robotics"], tools: "Aluminum extrusion, bandsaw, Onshape",
      text: "I'm part of the mechanical team at Waterloo Underwater Technology Team, where I'm working on an ROV for the [MATE ROV Competition](https://materovcompetition.org).",
      points: [
        "Fabricated all 19 aluminum-extrusion members of our ROV frame: cutting, finishing and assembly.",
        "Designed a two-piece cable-management clamp in Onshape to attach to the frame and keep wiring in place.",
        "Currently designing a modular enclosure in Onshape for a vertical-profiling float.",
      ],
      media: [
        { image: "assets/wutt_rov_frame.webp", alt: "The ROV on a workshop floor: an aluminum-extrusion frame around a clear electronics tube, with Blue Robotics thrusters at the corners", caption: "ROV during assembly" },
        { image: "assets/wutt_clamp_cad.webp", alt: "CAD render of the two-piece cable clamp: a block with a rounded channel for the cable and slots through its sides, on a lower piece shaped to sit in the frame's channel", caption: "My cable clamp in CAD" },
        { image: "assets/wutt_rov_wiring.webp", alt: "The end of the ROV's electronics tube, with black and red cables running out through the aluminum frame", caption: "Electronics tube" },
      ],
    },
    {
      slug: "robot-navigation", title: "Robot navigation in simulation",
      hook: "A simulated robot that maps its surroundings with lidar and drives to a goal.",
      skills: ["Robotics", "Software"], tools: "ROS 2, C++, Docker, Gazebo, Foxglove",
      code: "https://github.com/wangjmryan/wato_asd_training",
      text: "I did this for [WATonomous](https://www.watonomous.ca)'s autonomous software bootcamp. You click a goal on the map, and the robot plans a path around the obstacles and drives there. I built it together with AI, starting from WATonomous's [training repo](https://github.com/WATonomous/wato_asd_training) and following their guide.",
      points: [
        "Costmap: turns each lidar scan into a grid of what's around the robot, with extra cost near obstacles.",
        "Map memory: adds those grids to one map as the robot moves. It never forgets, so an obstacle that moved would leave a \"ghost wall\" behind.",
        "Planner: uses A* search to find a path to the goal, and keeps replanning on the way.",
        "Control: steers towards a point a little further along the path (pure pursuit).",
        "The robot kept clipping walls, so I tuned the planner to keep it further away from them.",
      ],
      media: [{ video: "assets/robot_navigation.mp4", image: "assets/robot_navigation.webp", alt: "Top-down view of the simulated robot following a green path around obstacles", caption: "4x speed. Green is the planned path; pink and purple are areas to avoid." }],
    },
    {
      slug: "cyberdeck", title: "Handheld cyberdeck",
      hook: "A Raspberry Pi Pico handheld with my own version of the Chrome Dino game.",
      skills: ["Electronics", "Software"], tools: "Raspberry Pi Pico, OLED (I2C), C++, Arduino IDE",
      text: "I started this at a [PRISM Collective](https://prismcollective.ca) cyberdeck workshop and continued working on it afterwards. I wired the components, wrote the game in C++, and tested and debugged it directly on the device.",
      points: [
        "Added a startup self-test and support for two common OLED controllers.",
        "Built a runner game that runs at 30 FPS and saves high scores.",
        "Fixed display issues, including edge noise and sprites splitting across the screen's yellow band.",
      ],
      media: [{ image: "assets/cyberdeck.webp", alt: "The runner game on the OLED, with the Pico and wiring on a breadboard behind it", caption: "The game running on the device" }],
    },
    {
      slug: "farm-robot", title: "Farm robot", status: "In progress",
      hook: "Early concepts for a modular agricultural robot.",
      team: "[Sustainable Physical AI Society](https://uwspais.ca)", role: "Perception and vision, 2026 – present",
      skills: ["Robotics"],
      text: "We're exploring ways to use robotics in agriculture, with a modular robot that combines an all-terrain base, robotic arm and sensors.",
      points: ["Visited a local strawberry farm to speak with a farmer and better understand the challenges our robot could address."],
      media: [
        { image: "assets/farm_robot_husky.webp", alt: "A yellow and black Clearpath Husky, a four-wheeled robot, on a harvested field at dusk with a laptop open on top", caption: "[Clearpath Husky](https://uwaterloo.ca/robohub/profiles/husky) in the field" },
        { video: "assets/farm_robot_walkaround.mp4", image: "assets/farm_robot_walkaround.webp", alt: "Walking around the parked Clearpath Husky beside rows of plants covered in straw", caption: "Walkaround" },
      ],
    },
    {
      slug: "stirling", title: "Stirling engine CAD",
      hook: "A 15-part Stirling engine assembly modelled in Onshape.",
      skills: ["Mechanical"], tools: "Onshape",
      text: "Modelled the engine in Onshape by following a step-by-step tutorial. This was a CAD exercise; I haven't built the physical engine.",
      points: ["15 parts across 5 part studios.", "12 mates connecting the piston, displacer and flywheel."],
      media: [{ model: "assets/stirling_engine.stl", image: "assets/stirling_engine.webp", alt: "CAD render of the Stirling engine assembly", caption: "Drag to turn it" }],
    },
    {
      slug: "marsivity", title: "Marsivity",
      hook: "A Mars survival game built with NASA data for the NASA Space Apps Challenge.",
      skills: ["Software", "Electronics"], tools: "Unity, C#, Arduino Uno",
      code: "https://github.com/aren-gg/NASA-SpaceAppsChallenge2026",
      text: "Our team built a Unity game for the [Junior Astronaut Mission Trainer](https://www.spaceappschallenge.org/2026/challenges/junior-astronaut-mission-trainer/) challenge at [NASA Space Apps](https://www.spaceappschallenge.org). I made most of the in-game tools and their UI, and helped with the rest of the game. I also wrote the Arduino firmware for a control panel with knobs and LEDs and helped wire it, and designed knobs in CAD to fit its different potentiometers, plus a gauge, though we didn't end up using those. The panel worked, but we left it out of the final submission to focus on the software.",
      media: [
        { image: "assets/marsivity_hub.webp", alt: "The astronaut inside the outpost's domed command hub", caption: "Command hub" },
        { image: "assets/marsivity_terrain_tracks.webp", alt: "Astronaut beside the rover and its tracks, with the outpost in the background", caption: "Gale Crater" },
        { image: "assets/marsivity_knobs_cad.webp", alt: "CAD render of a half-circle gauge with a needle and three knobs, two of them turned over to show different shaft holes", caption: "Knobs and gauge for the control panel, not used in the end" },
      ],
    },
    {
      slug: "baseline", title: "Baseline: Garmin training dashboard", status: "In daily use",
      hook: "A dashboard for tracking sleep, recovery, workouts and nutrition.",
      skills: ["Software"], tools: "Python, Streamlit, SQLite, Gemini API",
      code: "https://github.com/wangjmryan/baseline",
      text: "I built this to get a better picture of how I'm recovering and training for my first sprint triathlon. It syncs Garmin data into SQLite and uses Gemini to log meals from photos.",
      media: [{ image: "assets/garmin_today.webp", alt: "Today tab showing sleep, recovery, bedtime and a suggested workout using sample data", caption: "Today tab, sample data" }],
    },
  ],

  // Newest first. Links work in text.
  experience: [
    {
      title: "Waterloo Underwater Technology Team", dates: "Sep 2026 – now", role: "Mechanical team.",
      text: "Made the frame of our [underwater ROV](#rov) and its cable clamp. Now designing an enclosure for a float.",
    },
    {
      title: "Sustainable Physical AI Society", dates: "Nov 2026 – now", role: "Perception and vision.",
      text: "Interviewed a strawberry farmer on their farm and wrote the requirements for our [farm robot](#farm-robot).",
    },
    {
      title: "CUTC 2027", dates: "Nov 2026 – now", role: "Operations team.",
      text: "Listed 100+ potential speakers for the Canadian Undergraduate Technology Conference.",
    },
    {
      title: "Lifeguard and swim instructor", dates: "Jul 2025 – Nov 2026", role: "Town of Newmarket and Champion Swimming.",
      text: "Guarded two public pools and taught 60+ young people to swim.",
    },
    {
      title: "Central York Leadership Group", dates: "Nov 2023 – Jun 2026", role: "Co-president.",
      text: "Led about 20 students through 15+ community events that reached 900+ people.",
    },
    {
      title: "Coins & Connections", dates: "Nov 2023 – 2026", role: "Co-founder.",
      text: "Ran free money workshops for 100+ young people, with $2,000+ in grants.",
    },
  ],

  // image and alt are optional.
  aboutMe: [
    { title: "Triathlon", text: "I've been swimming since I was six. Now I'm adding the bike and the run for my first sprint triathlon in 2027, and I built [a dashboard](#baseline) to keep my training on track." },
    { title: "Muay Thai and BJJ", text: "Started in summer 2025. I train about six hours a week." },
    { title: "Baking", text: "Usually trying out a new recipe." },
    { title: "Reading and philosophy", text: "I once wrote 4,000 words on existentialism." },
  ],
};
