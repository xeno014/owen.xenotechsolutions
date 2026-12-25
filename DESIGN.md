---
version: 1
name: Owen Lourd L. Ravina portfolio
description: A patch panel. One network cable connects an event to a result, and the port lights show how far each project is.
colors:
  rack: "#0b3d2f"        # hero, contact, portrait
  ink: "#0e1f1a"         # headings, screens, homelab
  body: "#3a4b45"
  paper: "#f5f7f6"
  panel: "#e2e9e6"
  link: "#0a6b4b"        # links and main buttons
  led-on: "#2fdb8a"      # live, online. A hollow light means tested by Owen
  led-busy: "#ffb020"    # being built
  led-off: "#7f918a"     # planned, offline
  cable-orange: "#e97824"
  cable-blue: "#2f6fe0"
  cable-green: "#1fa463"
  cable-brown: "#8a5a34"
typography:
  family: Mona Sans (one variable font, self-hosted, OFL)
  display: { weight: 750, width: 82%, size: "42 to 78px", lineHeight: 1.02 }
  heading: { weight: 750, width: 82%, size: "34 to 60px", lineHeight: 1.05 }
  body: { weight: 400, width: 100%, size: 17px, lineHeight: 1.6 }
rounded: { button: 6px, tile: 8px, panel: 14px }
---

# Idea

Owen's goal is to help small PisoNet owners innovate their business. He also wants to work in IT and development, and take on automation and consultation clients.
All of it has the same shape: something happens, a system handles it, someone gets a result.
The page shows that with a cable. Plug it in and see the result.

# Color

- Green is the link light on a network port: the connection works. Amber is the activity light. Red is not used, because in IT it means danger.
- Orange, blue, green and brown are the four wire pairs in an Ethernet cable. Use them only for cables.
- Light and dark mode: the switch is on the left of the name in the header, on every page. A first visit follows the device, then the choice is kept in the browser. See `js/theme.js` and the `data-mode=dark` colors in `css/style.css`. Use `--ink` only for text, and `--dark` for surfaces that are dark in both modes. Keep text contrast at 4.5 to 1 or more in both.
- XenoTech products keep their own black, white and red theme. This site is about Owen, so it does not use it.

# Rules

- Cables are the only decoration. They plug in on the loading screen, move in the opening, and zigzag down the patch panels in straight steps: across, down the middle, across between sections. The next section appears only when its cable is connected. On the way up the cable pulls out and the section goes off. See `js/lan.js`.
- First page: heading, goal, short introduction, the small patch board, then the two buttons. Owen stands on the right. On phones he stands behind the board.
- Keep the main page for projects and services. About and Resume have their own pages.
- Say the status in words beside every light. Never rely on color alone.
- Use sentence case, short words and real facts. Label every demo as a sample.
- Only the general resume in `files/` may be public. It has no phone number, photo, current employer or reference contacts. The full versions never go in this repository: visitors ask for them by email.
- Keep branch comments in the exact Bisaya words, with the English meaning below. Each comment is a bubble outlined by its own cable from the panel above. See `js/voices.js`.
- Do not publish client names, employer names, IP addresses, keys or webhook links.
- Say plainly that an LLM writes most of the code, and say what Owen does himself. The architecture and security are his. Never claim "coded alone".
- Preview videos are short, have captions in the picture and never play by themselves. Only one plays at a time, because they have music. The Play button sits at the bottom right, away from the captions. Say when the data is a sample, and say that the picture is animated. The videos use the black, white and red XenoTech look, and that red stays inside them.
- Private systems: show what they do, plus the simplified versions on the engineering page that Owen approved. Never publish security, licensing, the coin messages, real table names or real API addresses. Send other questions to Owen.
- Skill levels are Production, Project experience and Familiarity. Move a skill up only when Owen confirms it.
- Keep test results separate from real use.
- No numbers in front of headings, no glow, no gradients on backgrounds.

# Adding a project

Copy an `<article class="job">` block in `index.html`. Keep this order: name, status, one-line introduction, why it was built, what it does, built with, then one demo or picture.

# Credits

Direction checked with Taste Skill (MIT). File format from awesome-design-md (MIT).
