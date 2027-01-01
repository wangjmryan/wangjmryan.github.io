# Design

A wall of project cards. The pictures and the work carry the page; everything
else stays quiet. Chosen by Ryan in December 2026, with the cards in January 2027.

- **Type**: Familjen Grotesk only. 600 for names and headings, 400 for the rest.
  Sizes are large for names, small and grey for captions. No bold captions.
- **Colour**: ink on a pale grey, one grey (`--muted`) for secondary text, and
  one orange-red (`--accent`) for hover and focus only. Every colour has a
  dark twin.
- **404 page**: a fork in the road from Frost's "The Road Not Taken". One road goes home, the
  other to a random project. Its trees are the only yellow, and it carries its own styles.
- **Cards**: projects, experience and About me all sit on raised tiles with 16px corners. Anything you can click lifts on hover and sinks when pressed, with a soft shadow on cards. What isn't a link stays flat and still.
- **Bubbles**: interests, and each project's skills (filled) and tools (outlined). They aren't links.
- **Home**: name, short bio, buttons, three tabs (Projects, Experience, About me), then the cards:
  picture, name, one line. The first two projects are big and the rest go in threes. Experience gets a logo, name, role and dates, with no description. The tabs stay in reach at the top.
- **Buttons**: the résumé is the only filled button, because it's what recruiters
  want most. Everything else is a 44px icon with a label that shows on hover and
  is read out by screen readers.
- **Popout**: a project opens over the page (full screen on phones) with its
  pictures beside the text, all of them showing: one big, the rest in a row below, as wide as the popout. With more than three pictures, the big one goes across the top, the text under it, and the rest in pairs. Each bullet starts with a bold word or two. Videos wait
  behind a play button. It has its own address; the arrow keys step through the
  projects, and Esc, the back button or a click outside closes it.
- **Links**: one arrow means another page, which opens in a new tab. Two arrows
  mean a popout here.
- **Motion**: the popout rises in, the tab highlight slides and new content fades
  in, all in under 300ms. The exceptions are Sisyphus, hidden on the
  triathlon bars, the 3D models, and the silent clips on two project cards, which play only on screen. Nothing moves with reduced motion on.
