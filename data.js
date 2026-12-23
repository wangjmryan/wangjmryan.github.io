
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
  updated: "2026-12-22",   // Last updated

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
     images: Optional photos on the project page. For a video, add
             video: "assets/clip.mp4"; image is then its still frame.
     type:   "log" for a build log or "gallery" for a collection. */
  builds: [
    {
      type: "log",
      slug: "robot-navigation",
      title: "Robot navigation in simulation",
      hook: "A simulated robot that maps its surroundings with lidar and drives to a goal.",
      status: "done",
      image: "",
      goal: "I did this for WATonomous's autonomous software bootcamp. You click a goal on the map, and the robot plans a path around the obstacles and drives there. I built it together with AI, starting from WATonomous's training repo and following their guide.",
      facts: [
        { label: "Code", value: "[GitHub](https://github.com/wangjmryan/wato_asd_training)" },
        { label: "Stack", value: "ROS 2, C++, Docker, Gazebo, Foxglove" },
        { label: "From WATonomous", value: "Starter code, simulation, robot model and the robot's exact position" },
      ],
      images: [
        { video: "assets/robot_navigation.mp4", image: "assets/robot_navigation.webp", alt: "Top-down view of the simulated robot following a green path around obstacles, which glow pink and purple where the map marks them as costly to go near", caption: "The robot driving to its goals.", purpose: "Played at 4x speed. Green is the planned path; pink and purple are areas to avoid." },
      ],
      done: [
        "Costmap: turns each lidar scan into a grid of what's around the robot, with extra cost near obstacles.",
        "Map memory: adds those grids to one map as the robot moves. It never forgets, so an obstacle that moved would leave a \"ghost wall\" behind.",
        "Planner: uses A* search to find a path to the goal, and keeps replanning on the way.",
        "Control: steers towards a point a little further along the path (pure pursuit).",
        "The robot kept clipping walls, so I tuned the planner to keep it further away from them.",
      ],
      log: [],
    },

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
      goal: "Our team built a Unity game for the Junior Astronaut Mission Trainer challenge. I made most of the in-game tools and their UI, and helped with the rest of the game. I also wrote the Arduino firmware for a control panel with knobs and LEDs and helped wire it. The panel worked, but we left it out of the final submission to focus on the software.",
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
      images: [
        { image: "assets/wutt_rov_frame.webp", alt: "The ROV on a workshop floor: an aluminum-extrusion frame around a clear electronics tube, with thrusters at the corners", caption: "The ROV during assembly.", purpose: "I made the frame members; the thrusters are from Blue Robotics." },
        { image: "assets/wutt_rov_wiring.webp", alt: "The end of the ROV's electronics tube, with black and red cables running out through the aluminum frame", caption: "The electronics tube and its wiring." },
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
