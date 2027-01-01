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
      hook: "One line on what it is, for the home page.",
      status: "In progress",             // leave out when it's finished
      team: "...", role: "...",          // for team projects
      skills: ["Electronics"],           // filled bubbles in the popout
      tools: "Altium, Soldering iron",    // outlined bubbles, split at each comma
      code: "https://github.com/...",
      text: "What it is, why you made it and what you did.",
      points: ["**Part:** a specific thing you did."],
      card: { image: "assets/cards/power-board.webp" },   // the home page picture, 800x600; without it, the first photo
      media: [                           // the first is big, the rest sit in a row below it
        { image: "assets/board.webp", alt: "What the photo shows", caption: "A few words" },
        { image: "assets/wide.webp", alt: "...", ratio: "16 / 9" },       // photos are cropped to 4:3 unless you give their shape
        { video: "assets/test.mp4", image: "assets/test-still.webp", alt: "...", caption: "..." },
      ],
    },

   - Projects show in the order they're listed: strongest first. The first two get the big cards.
   - card can also have a shorter title, a silent looping video, or cutout: true for a picture with a see-through background.
   - Links work in text, points, team and captions: [the words](https://the-url). **Words** are bold.
     Not in the hook, since the whole row is already a link.
   - wide: true puts the first picture across the top with the text under it. Projects with more than three pictures do this by themselves.
   - Keep a comma after every item in a list.
   ========================================================================== */

const SITE = {
  updated: "1 January 2027",   // shown at the bottom of the page

  projects: [
    {
      slug: "rov", title: "Underwater ROV", status: "In progress",
      hook: "The frame, cable clamp and float enclosure for a competition ROV.",
      card: { image: "assets/cards/rov.webp", cutout: true },
      team: "[Waterloo Underwater Technology Team](https://wutt.info/)", role: "Mechanical team member, 2026 – present",
      skills: ["Mechanical", "Robotics"], tools: "Onshape, Aluminum extrusion, Bandsaw",
      text: "I'm working on an ROV for the [MATE ROV Competition](https://materovcompetition.org).",
      points: [
        "**Frame:** fabricated all 19 aluminum-extrusion members, including cutting, finishing and assembly.",
        "**Cable clamp:** designed a two-piece clamp in Onshape to attach to the frame and keep wiring in place.",
        "**Float:** currently designing a modular enclosure in Onshape for a vertical-profiling float.",
      ],
      media: [
        { image: "assets/wutt_rov_cad.webp", alt: "CAD model of the whole ROV: an aluminum-extrusion frame with pink foam on top, blue thrusters, a clear electronics tube and a gripper at the front", caption: "The team's CAD of the full ROV", ratio: "1600 / 1128" },
        { image: "assets/wutt_rov_thrusters.webp", alt: "The ROV on a shelf: an aluminum-extrusion frame around a clear electronics tube, with cables running out of it and blue thrusters on both sides", caption: "ROV during assembly" },
        { model: "assets/wutt_clamp.stl", image: "assets/wutt_clamp_cad.webp", alt: "CAD render of the two-piece cable clamp: a block with a rounded channel for the cable and slots through its sides, on a lower piece shaped to sit in the frame's channel", caption: "My cable clamp. Drag to turn it", ratio: "2 / 1" },
      ],
    },
    {
      slug: "lower-arm", title: "Humanoid robot lower arm",
      hook: "A robot forearm and wrist designed in SolidWorks.",
      card: { title: "Humanoid lower arm", image: "assets/cards/lower-arm.webp", cutout: true },
      skills: ["Mechanical", "Robotics"], tools: "SolidWorks, CNC design, Interference detection",
      text: "A CAD design for [WATonomous](https://www.watonomous.ca)'s humanoid hardware admission assignment. I designed the two frames, chose the motors and assembled the arm. WATonomous supplied the gripper and forearm motor models, and Claude walked me through SolidWorks and checked my math.",
      points: [
        "**Frames:** the forearm and wrist, in 6061-T6 aluminum for 3-axis CNC. The forearm frame is 159 g, under the 300 g limit.",
        "**Wrist:** turns 120° each way on a Damiao DM-J4340-2EC motor.",
        "**Elbow:** picked a motor to hold 10 lb at the fingertips, which I calculated needs 23.6 N·m with a 1.5x margin.",
        "**Gripper:** the linkages kept flipping and hitting the fingers. I traced it with interference detection and repositioned the horn.",
      ],
      wide: true,
      media: [{ model: "assets/lower_arm_moving.stl", runs: "arm", image: "assets/lower_arm.webp", alt: "3D model of the lower arm, with the forearm and wrist frames in orange", caption: "Drag the claw or a frame to move it, or the background to look around. My frames are in orange; the motors and gripper are simplified.", ratio: "9 / 4" }],
    },
    {
      slug: "robot-navigation", title: "Robot navigation in simulation",
      hook: "A simulated robot that maps its surroundings with lidar and drives from goal to goal.",
      card: { title: "Robot navigation", image: "assets/cards/robot-navigation.webp", video: "assets/cards/robot-navigation.mp4" },
      skills: ["Robotics", "Software"], tools: "ROS 2, C++, Docker, Gazebo, Foxglove",
      code: "https://github.com/wangjmryan/wato_asd_training",
      text: "A simulated robot that maps its surroundings with lidar and drives from goal to goal. I did this for [WATonomous](https://www.watonomous.ca)'s autonomous software bootcamp. I built it together with AI, starting from their [training repo](https://github.com/WATonomous/wato_asd_training) and following their guide.",
      points: [
        "**Costmap:** turns each lidar scan into a grid, with extra cost near obstacles.",
        "**Map memory:** joins those grids into one map, which fills in as the robot drives. It never forgets, so an obstacle that moved would leave a \"ghost wall\" behind.",
        "**Planner:** finds a path to the goal with A* search, and keeps replanning. The robot kept clipping walls, so I tuned this to stay further away.",
        "**Control:** steers towards a point a little further along the path (pure pursuit).",
      ],
      wide: true,
      media: [{ video: "assets/robot_navigation.mp4", image: "assets/robot_navigation.webp", alt: "The simulated robot following a green path around obstacles, seen from above, from behind and through its camera", caption: "Three goals in one run. The green line is the planned path; pink and purple are areas to avoid.", ratio: "959 / 407" }],
    },
    {
      slug: "cyberdeck", title: "Handheld cyberdeck",
      hook: "A Raspberry Pi Pico handheld with my own version of the Chrome Dino game.",
      card: { title: "Cyberdeck", image: "assets/cards/cyberdeck.webp" },
      skills: ["Electronics", "Software"], tools: "Raspberry Pi Pico, OLED (I2C), C++, Arduino IDE",
      text: "A Raspberry Pi Pico handheld with my own version of the Chrome Dino game. I started this at a [PRISM Collective](https://prismcollective.ca) cyberdeck workshop and kept working on it afterwards. I wired it, wrote the game in C++ and debugged it on the device.",
      points: [
        "**Game:** built a runner game that runs at 30 FPS and saves high scores.",
        "**Startup:** added a self-test and support for two common OLED controllers.",
        "**Display:** fixed issues including edge noise and sprites splitting across the screen's yellow band.",
      ],
      media: [{ image: "assets/cyberdeck.webp", alt: "The runner game on the OLED, with the Pico and wiring on a breadboard behind it", caption: "The game running on the device" }],
    },
    {
      slug: "farm-robot", title: "Farm robot", status: "In progress",
      hook: "Early concepts for a modular agricultural robot.",
      card: { image: "assets/cards/farm-robot.webp" },
      team: "[Sustainable Physical AI Society](https://uwspais.ca)", role: "Perception and vision, 2026 – present",
      skills: ["Robotics"],
      text: "We're exploring ways to use robotics in agriculture, with a modular robot that combines an all-terrain base, robotic arm and sensors.",
      points: ["**Farm visit:** went to a local strawberry farm to speak with a farmer and better understand the challenges our robot could address."],
      media: [
        { image: "assets/farm_robot_husky.webp", alt: "A yellow and black Clearpath Husky, a four-wheeled robot, on a harvested field at dusk with a laptop open on top", caption: "[Clearpath Husky](https://uwaterloo.ca/robohub/profiles/husky) in the field" },
        { image: "assets/farm_visit.webp", alt: "Two people seen from behind, walking along a gravel lane towards farm fields at sunset", caption: "Visiting the farm" },
        { video: "assets/farm_robot_walkaround.mp4", image: "assets/farm_robot_walkaround.webp", alt: "Walking around the parked Clearpath Husky beside rows of plants covered in straw", caption: "Walkaround" },
      ],
    },
    {
      slug: "marsivity", title: "Marsivity",
      hook: "A Mars survival game built with NASA data for the NASA Space Apps Challenge.",
      card: { image: "assets/cards/marsivity.webp" },
      skills: ["Software", "Electronics"], tools: "Unity, C#, Arduino Uno",
      code: "https://github.com/wangjmryan/MARSivity",
      text: "Our team built a Mars survival game with NASA data for the [Junior Astronaut Mission Trainer](https://www.spaceappschallenge.org/2026/challenges/junior-astronaut-mission-trainer/) challenge at [NASA Space Apps](https://www.spaceappschallenge.org). The team has since overhauled it.",
      points: [
        "**Hackathon version:** made most of the in-game tools and their UI, and helped with the rest of the game.",
        "**Overhaul:** made the new sprayer, shovel and lamp.",
        "**Control panel:** wrote the Arduino firmware for its knobs and LEDs, helped wire it, and designed knobs in CAD. The panel worked, but we left it out to focus on the game.",
      ],
      media: [
        { image: "assets/marsivity_solar_flare.webp", alt: "Green and purple lights in the night sky over the base", caption: "Solar flare", ratio: "16 / 9" },
        { image: "assets/marsivity_new_tools.webp", alt: "A tool shed in the greenhouse with a green sprayer, a shovel hanging on a pegboard and a lamp", caption: "My sprayer, shovel and lamp", ratio: "16 / 9" },
        { image: "assets/marsivity_crops.webp", alt: "Watermelons and tomatoes growing in a soil bed inside the greenhouse", caption: "Greenhouse", ratio: "16 / 9" },
        { image: "assets/marsivity_hub_hologram.webp", alt: "A glowing hologram of Mars in the middle of the base's domed hub", caption: "The hub", ratio: "16 / 9" },
        { image: "assets/marsivity_rover_front.webp", alt: "The rover from the front on red ground, with the base behind it", caption: "The rover", ratio: "16 / 9" },
        { image: "assets/marsivity_rover.webp", alt: "Driving the rover across red ground, hands on the wheel, with the base ahead", caption: "Driving through Gale Crater", ratio: "16 / 9" },
      ],
    },
    {
      slug: "baseline", title: "Baseline: Garmin training dashboard", status: "In daily use",
      hook: "A dashboard for tracking sleep, recovery, workouts and nutrition.",
      card: { title: "Baseline", image: "assets/cards/baseline.webp" },
      skills: ["Software"], tools: "Python, Streamlit, SQLite, Gemini API",
      code: "https://github.com/wangjmryan/baseline",
      text: "A dashboard for tracking sleep, recovery, workouts and nutrition. I built this to get a better picture of how I'm recovering and training for my first sprint triathlon.",
      points: ["**Garmin data:** syncs into SQLite.", "**Meals:** logged from photos with Gemini."],
      media: [{ image: "assets/garmin_today.webp", alt: "Today tab showing sleep, recovery, bedtime and a suggested workout using sample data", caption: "Today tab, sample data", ratio: "1400 / 984" }],
    },
    {
      slug: "cad", title: "CAD projects",
      hook: "A Stirling engine in Onshape and a pressure plate in SolidWorks.",
      card: { image: "assets/cards/cad.webp", video: "assets/cards/cad.mp4" },
      skills: ["Mechanical"], tools: "Onshape, SolidWorks, 2D drawings",
      text: "A Stirling engine in Onshape and a pressure plate in SolidWorks, modelled by following tutorials to learn each program.",
      points: ["**Stirling engine:** 15 parts, with 12 mates connecting the piston, displacer and flywheel.", "**Pressure plate:** the part and its 2D drawing."],
      media: [
        { model: "assets/stirling_engine.stl", runs: true, image: "assets/stirling_engine.webp", alt: "CAD model of the Stirling engine assembly", caption: "Stirling engine. Drag the wheel to run it", ratio: "1 / 1" },
        { model: "assets/pressure_plate.stl", image: "assets/pressure_plate.webp", alt: "CAD model of the pressure plate, a round plate with six hollow posts", caption: "Pressure plate. Drag to turn it", ratio: "1 / 1" },
        { image: "assets/pressure_plate_drawing.webp", alt: "2D drawing of the pressure plate with front, section and detail views and their dimensions", caption: "Pressure plate drawing", ratio: "2000 / 1099" },
      ],
    },
  ],

  // Newest first. href makes the card a link. Or give it a slug, with text, points and
  // media like a project's, and it opens a popout. logo is a picture with a
  // see-through background.
  experience: [
    {
      title: "Waterloo Underwater Technology Team", dates: "Sep 2026 – now", role: "Mechanical team",
      href: "https://wutt.info/",
      logo: "assets/logos/wutt.webp",
    },
    {
      title: "Sustainable Physical AI Society", dates: "Nov 2026 – now", role: "Perception and vision",
      href: "https://uwspais.ca",
      logo: "assets/logos/spais.webp",
    },
    {
      title: "CUTC 2027", dates: "Nov 2026 – now", role: "Operations team",
      href: "https://www.cutc.ca",
      logo: "assets/logos/cutc.webp",
    },
    {
      title: "Town of Newmarket, Champion Swimming", dates: "Jul 2025 – Nov 2026", role: "Lifeguard and swim instructor",
      href: "https://www.newmarket.ca/swimming",
      logo: "assets/logos/newmarket.webp",
    },
    {
      title: "Central York Leadership Group", dates: "Nov 2023 – Jun 2026", role: "Co-president",
      logo: "assets/logos/cylg.webp",
      slug: "cylg",
      text: "A youth group that runs community events in Newmarket and Aurora. I joined in 2023, became events chair, then co-led about 20 students.",
      points: [
        "**Career Carnival:** a career fair with carnival games. I planned its return in April 2026, with 10 professionals and 60+ visitors.",
        "**Committees:** quieter members weren't speaking up, so I suggested small teams, each with one point person. More people started sharing ideas.",
        "**Community:** 70+ meals with the food pantry, park cleanups, and $1,500+ raised for youth programs.",
        "**In the news:** [Newmarket Today](https://www.newmarkettoday.ca/inspire/inspire-students-lead-group-that-builds-leadership-skills-through-volunteering-11792120) and [YorkRegion.com](https://www.yorkregion.com/news/new-youth-speakers-series-ignites-spark-in-teens-from-newmarket-aurora-stouffville-markham-richmond-hill/article_e8db6be3-d671-5eb6-bf37-39dd39384154.html).",
      ],
      media: [
        { image: "assets/cylg_prizes.webp", alt: "Rows of small stuffed animals, basketballs and soccer balls laid out on a table", caption: "Career Carnival prizes" },
      ],
    },
    {
      title: "Coins & Connections", dates: "Nov 2023 – 2026", role: "Co-founder",
      logo: "assets/logos/coins-and-connections.webp",
      slug: "coins-and-connections",
      text: "Free money workshops for kids in York Region, which I started with a classmate in high school. We ran 8 workshops, then online seminars, for 100+ youth.",
      points: [
        "**Workshops:** budgeting, saving, credit and investing, with activities like making origami piggy banks.",
        "**Turnout:** hardly anyone came at first. We built a [website](https://sites.google.com/view/coins-and-connections), put up posters and got into the local papers, and people started showing up.",
        "**Funding:** $2,000+ in Promise1000 grants.",
        "**In the news:** [Aurora Today](https://www.auroratoday.ca/local-news/aurora-students-set-up-financial-literacy-workshops-for-peers-9627487), [YorkRegion.com](https://www.yorkregion.com/news/path-to-financial-independence-aurora-students-launch-financial-literacy-program-for-youth/article_9a8bebac-5bd7-5577-9c5b-0fbad6437e32.html) and [The Auroran](https://www.newspapers-online.com/auroran/williams-students-working-to-spread-financial-literacy-through-coins-connections/).",
      ],
      media: [
        { image: "assets/coins_piggy_banks.webp", alt: "Two hands holding up blue origami boxes with pig faces drawn on them", caption: "Piggy banks from the credit workshop" },
        { image: "assets/coins_workshop.webp", alt: "A meeting room with a slide on the screen: Session 2, Intro to the Stock Market", caption: "Before the stock market workshop", ratio: "16 / 9" },
      ],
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
