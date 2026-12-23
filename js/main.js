/* ==========================================================================
   main.js — builds the page from SITE (defined in data.js).
   --------------------------------------------------------------------------
   You shouldn't need to edit this to change content. In order:
     1. Helpers   — making HTML elements, inline links, icons
     2. Home      — header buttons, tabs, the list under them
     3. Popout    — one project or poem, opened over the page at #slug
     4. Theme     — light / dark
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Helpers ------------------------------------------------------------ */

  const $ = (sel) => document.querySelector(sel);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // h("p", { class: "x" }, "text", childEl) → <p class="x">text…</p>
  // Real DOM elements, so text from data.js can never break the page.
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === null || value === undefined || value === false) continue;
      if (typeof value === "function") el.addEventListener(key.slice(2), value);
      else el.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false || child === "") continue;
      el.append(child instanceof Node ? child : text(String(child)));
    }
    return el;
  }

  // [the words](https://url) → a link, *words* → italics
  function text(str) {
    const frag = document.createDocumentFragment();
    let last = 0;
    for (const m of str.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*([^*]+)\*/g)) {
      frag.append(str.slice(last, m.index), m[3] ? h("em", null, m[3]) : h("a", { href: m[2] }, document.createTextNode(m[1])));
      last = m.index + m[0].length;
    }
    frag.append(str.slice(last));
    return frag;
  }

  // Icons are drawn in the text colour. GitHub and LinkedIn marks: Simple Icons (CC0).
  const ICONS = {
    github: '<path fill="currentColor" stroke="none" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    linkedin: '<path fill="currentColor" stroke="none" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    email: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m2.5 6.5 9.5 7 9.5-7"/>',
    theme: '<g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g>' +
      '<path class="moon" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };
  // The label is read aloud by screen readers and shown on hover.
  function iconButton(icon, label, attrs) {
    const el = h(attrs.href ? "a" : "button", { class: "icon", "aria-label": label, title: label, ...attrs });
    el.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + ICONS[icon] + "</svg>";
    return el;
  }


  /* 2. Home --------------------------------------------------------------- */

  function actions() {
    const L = SITE.links;
    return h("nav", { class: "actions", "aria-label": "Résumé and contact" },
      h("a", { class: "button", href: L.resume }, "Résumé", h("span", { class: "sr-only" }, " (PDF)")),
      iconButton("email", "Email " + L.email, { href: "mailto:" + L.email }),
      iconButton("linkedin", "LinkedIn", { href: L.linkedin }),
      iconButton("github", "GitHub", { href: L.github }),
      iconButton("theme", "Switch between light and dark", { onclick: switchTheme }));
  }

  // Each tab has its own address too: #experience, #about. No address means projects.
  const TABS = {
    projects: ["Projects", () => SITE.projects.map((p) => h("a", { class: "item", href: "#" + p.slug },
      h("b", null, p.title), h("span", null, p.hook),
      p.media && h("img", { src: p.media[0].image, alt: "", width: 80, height: 60 })))],
    experience: ["Experience", () => SITE.experience.map((e) => h("div", { class: "item job" },
      e.logo && h("img", { class: e.oneColour && "one-colour", src: e.logo, alt: "" }),
      h("b", null, e.title, h("small", null, e.dates)), h("span", null, h("em", null, e.role), " ", e.text)))],
    about: ["About me", () => SITE.aboutMe.map((t) => t.image ? figure(t) : tile(t))],
  };

  function tile(t) {
    const poem = t.poem && SITE.poems.find((p) => p.slug === t.poem).poem;
    const href = poem ? "#" + t.poem : t.href;
    return h(href ? "a" : "div", { class: "tile" + (poem ? " verse" : ""), href },
      poem && h("span", null, poem.split("\n").slice(0, 12).join("\n")),
      t.numbers && sisyphus(h("dl", null, t.numbers.map(([n, what, size]) =>
        h("div", { style: "flex-grow: " + size }, h("dt", null, n), h("dd", null, what))))),
      t.title && h("div", null, h("b", null, t.title), t.quote && h("q", null, t.quote)),
      t.tags && h("p", { class: "tags" }, t.tags.map((tag) => h("span", null, tag))),
      t.text && h("small", null, t.text));
  }

  // Easter egg: hover over the bars and Sisyphus struggles uphill with a boulder that paints them.
  // Each click makes him brace and push hard, and without them his feet keep slipping. Each finished leg earns a trophy, and at the end it all rolls back down.
  function sisyphus(dl) {
    const track = h("div", { class: "track", "aria-hidden": "true" });
    track.innerHTML = '<svg viewBox="-151 -112 206 112">' + "<path/>".repeat(7) + "</svg>";
    const svg = track.firstChild, [rock, back, ...limbs] = svg.children, head = limbs.pop();
    const LUMPS = [51, 45, 50, 53, 44, 49, 52, 46, 53, 48, 44];     // the boulder's radius, all the way round

    let mood = "", hovering = false, tapped = false;
    const HOME = 34, OFFSTAGE = -44;              // where it rolls back to, and out of sight past the edge of the tile
    let x = 0, speed = 0, wait = 0, last = 0, began = 0;     // x is where the boulder touches the bar, in px
    let asks = 0, shove = Infinity, tired = 0;    // clicks waiting, and how long he's been on the current one
    let slip = Infinity, footing = 0, idle = 0;   // how long he's been slipping, how long until he does, and since the last click
    const pose = [40, 26, 0, 0], sway = [0, 0, 0, 0];     // lean, reach, how far his head is thrown back, crouch, and how fast each is changing
    const feet = [{}, {}];      // x, the spot it is heading for, its lift, and t, how far through a step it is (1 is on the ground)

    // Each line is redrawn slightly differently a few times a second, as if by hand.
    let redraw = 0, seed = 0;
    const shaky = ([px, py]) => `${(px + 0.6 * Math.sin(++seed * 12.9 + redraw * 7.3)).toFixed(1)} ${(-py + 0.6 * Math.sin(seed * 4.1 + redraw * 5.7)).toFixed(1)}`;
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    function loop(points) {
      const ends = points.map((p, i) => shaky(mid(p, points[(i + 1) % points.length])));
      return "M" + ends.at(-1) + points.map((p, i) => "Q" + shaky(p) + " " + ends[i]).join("") + "Z";
    }
    // An arm or leg from a to b, bent at a soft joint. Each half is `half` long.
    function limb(a, b, half, bend) {
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]], length = Math.hypot(dx, dy), [mx, my] = mid(a, b);
      const out = bend * Math.sqrt(Math.max(0, half * half - length * length / 4)) / length;
      const joint = [mx - dy * out, my + dx * out];
      return `M${shaky(a)}L${shaky(mid(a, joint))}Q${shaky(joint)} ${shaky(mid(joint, b))}L${shaky(b)}`;
    }

    function draw(now) {
      const [lean, reach, recoil, crouch] = pose;
      const scale = svg.clientHeight / 112, walked = x / scale;
      redraw = Math.floor(now / 170);
      seed = 0;

      const turn = walked / 48;
      const outline = LUMPS.map((r, i) => {
        const angle = i / LUMPS.length * 2 * Math.PI - turn;
        return [r * Math.cos(angle), r * Math.sin(angle)];
      });
      const centre = 4 - Math.min(...outline.map((p) => p[1])) - 1.5;       // it bobs as it rolls over its lumps
      rock.setAttribute("d", loop(outline.map(([px, py]) => [px, py + centre])));

      // His hands stay on the surface, so its lumps push him around too.
      const hands = [3.03, 3.33].map((angle) => {
        const place = (((angle + turn) / (2 * Math.PI) % 1) + 1) % 1 * LUMPS.length, i = Math.floor(place), part = place - i;
        const radius = LUMPS[i] * (1 - part) + LUMPS[(i + 1) % LUMPS.length] * part + 3;
        return [radius * Math.cos(angle), radius * Math.sin(angle) + centre];
      });
      const shoulder = [hands[1][0] - reach, 51 - lean / 14 - crouch], angle = lean * Math.PI / 180;
      const hip = [shoulder[0] - 27 * Math.sin(angle), shoulder[1] - 27 * Math.cos(angle)];
      back.setAttribute("d", limb(hip, shoulder, 13.6, 1));
      const nod = angle * 0.6 - recoil * 0.5, face = [shoulder[0] + 18.5 * Math.sin(nod), shoulder[1] + 18.5 * Math.cos(nod)];
      head.setAttribute("d", loop([0, 1, 2, 3, 4, 5].map((i) => [face[0] + 11.5 * Math.cos(i * 1.047), face[1] + 11.5 * Math.sin(i * 1.047)])));
      limbs.forEach((path, i) => {
        if (i < 2) return path.setAttribute("d", limb(shoulder, hands[i], 16.5, -1));
        const foot = feet[i - 2], leg = [foot.x - walked - hip[0], 4 + foot.lift - hip[1]], short = Math.min(1, 39.5 / Math.hypot(...leg));     // at full stretch his heel comes up
        path.setAttribute("d", limb(hip, [hip[0] + leg[0] * short, hip[1] + leg[1] * short], 20, Math.max(0.35, Math.min(1, 0.75 + leg[0] / 45))));     // the leg behind him bends less, or his shin would lie flat
      });

      svg.style.transform = `translateX(${x - 151 * scale}px)`;
      for (const bar of dl.children) {
        const painted = (x * Math.min(1, (now - began) / 400) - bar.offsetLeft) / (bar.offsetWidth - 2);
        bar.style.setProperty("--painted", Math.min(1, Math.max(0, painted)));
        if (painted >= 1) bar.classList.add("won");
        else if (mood === "fall") bar.classList.remove("won");       // a small slip doesn't cost him a trophy
      }
    }

    // A foot stays where it is on the bar until his body has moved well past it, then swings ahead.
    function walk(dt, unit, planted, reach) {
      const hip = x / unit - 100, rear = feet[0].x < feet[1].x ? feet[0] : feet[1];
      const ease = (rate) => 1 - Math.exp(-rate * dt), sliding = speed < -5;
      if (!planted && !sliding && feet.every((foot) => foot.t === 1) && rear.x < hip - reach) {
        Object.assign(rear, { t: 0, from: rear.x, spot: hip + 13 });
      }
      for (const foot of feet) {
        if (sliding) {            // pushed back, his legs braced behind him
          foot.t = 1;
          foot.x += speed * dt / unit;
          foot.spot = hip + (foot === rear ? -23 : 5);
        } else if (planted && foot.t < 1) {     // a foot in the air comes straight down, on whichever side is nearer
          foot.spot = hip + (foot.t < 0.5 ? -22 : 13);
          foot.t = 1;
        }
        if (foot.t < 1) {
          foot.t = Math.min(1, foot.t + speed * dt / unit / 40);
          foot.spot += (hip + 13 - foot.spot) * ease(20);
          foot.x = foot.from + (foot.spot - foot.from) * foot.t * foot.t * (3 - 2 * foot.t);
        } else {
          foot.x += (foot.spot - foot.x) * ease(sliding ? 9 : 18);
        }
        foot.lift += (10 * Math.sin(foot.t * Math.PI) - foot.lift) * ease(30);
      }
    }

    function frame(now) {
      const dt = Math.min(now - last, 32) / 1000, end = dl.clientWidth, rest = hovering ? HOME : OFFSTAGE;
      last = now;
      wait -= dt;
      idle += dt;
      tired *= Math.exp(-dt / 3);
      const heave = -Math.cos(Math.min(feet[0].t, feet[1].t) * 2 * Math.PI);     // he pushes hardest in the middle of a step
      const drift = Math.sin(now / 710) + Math.sin(now / 1130);     // nobody pushes perfectly evenly
      let target, planted = true, stiff = 130;

      if (mood === "push") {
        if (asks && shove > 1) { asks--; shove = 0; tired = Math.min(1, tired + 0.25); }
        if (shove > 0.45 || speed > -10) shove += dt;
        slip += dt;
        // The boulder is heavy: it takes on his speed gradually, and coasts when he stops.
        let push = 0, grip = 3.5;
        if (shove < 0.45) {             // brace: a deep lunge with his back straight, winding up
          grip = 9;
          stiff = 260;
          target = [58, 23, 0.4, 8];
        } else if (shove < 1) {         // and drive, heel to hands in one line
          push = 62 - 14 * tired;
          grip = 6;
          stiff = 200;
          planted = false;
          target = [67 + Math.sin(now / 40), 32, 0.2, shove < 0.75 ? 4 : 1];
        } else if (slip < 0.4) {        // his feet go from under him
          push = -190 - 90 * x / end;
          grip = 1;
          target = [60, 21, 0, 8];
        } else if (wait > 0 || speed < -3) {
          grip = 6;
          target = [44 + 2.5 * Math.sin(now / 230), 24, 0.6, 2];
        } else {
          footing -= dt;
          if (footing < 0) {
            slip = 0;
            wait = 1.5;
            footing = 2 + 1.3 * Math.random();
            if (tapped && idle > 8) { mood = "fall"; hovering = false; }     // a finger never hovers away
          }
          push = 16 * (1.15 - 0.3 * x / end) * (1 + 0.4 * heave + 0.08 * drift - 0.3 * tired);
          planted = false;
          target = [52 + 5 * heave + 2 * drift, 27 + 2 * heave, 0, 0];
        }
        speed += (push - speed) * grip * dt;
        if (x > end - 1) { mood = "top"; wait = 1.1; asks = 0; shove = Infinity; }
      } else if (mood === "top") {
        speed += (60 * (end + Math.sin(now / 90) - x) - 11 * speed) * dt;     // teetering
        target = [66 + Math.sin(now / 60), 29, 0, 0];
        if (wait <= 0) { mood = "fall"; hovering &&= !tapped; }
      } else {
        speed = Math.max(speed - 270 * dt, -Math.sqrt(2 * 300 * Math.max(0, x - rest)) - 40, -320);
        target = [50 + 2 * Math.sin(now / 50), 22, 0.8, 5];
        if (x <= rest) { mood = hovering ? "push" : ""; wait = 0.8; }     // catches his breath
      }
      x += speed * dt;
      // His body is springy, so each movement builds up and settles.
      pose.forEach((now, i) => {
        sway[i] += (stiff * (target[i] - now) - 1.5 * Math.sqrt(stiff) * sway[i]) * dt;
        pose[i] += sway[i] * dt;
      });
      walk(dt, svg.clientHeight / 112, planted, shove < 0.75 ? 34 : 26);

      draw(now);
      race.classList.toggle("on", mood !== "");
      if (mood && track.isConnected) requestAnimationFrame(frame);
    }

    function enter() {
      hovering = true;
      if (mood) return;
      mood = "push";
      x = HOME;
      speed = 0;
      tired = wait = asks = 0;
      shove = slip = Infinity;
      footing = 3;
      feet.forEach((foot, i) => { foot.x = foot.spot = x / svg.clientHeight * 112 - 122 + 26 * i; foot.t = 1; foot.lift = 0; });
      last = began = performance.now();
      requestAnimationFrame(frame);
    }
    function leave() {
      hovering = false;
      if (mood === "push") mood = "fall";
    }

    // The bars tilt inside the race, which stays still, so the tilt can't slip out from under the mouse.
    const race = h("div", { class: "race" }, h("div", { class: "hill" }, dl, track));
    race.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch" && !reduceMotion.matches) enter(); });
    race.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") leave(); });
    race.addEventListener("click", (e) => {
      if (reduceMotion.matches) return;
      tapped = e.pointerType === "touch";
      idle = 0;
      if (!mood) return enter();
      hovering = true;
      if (mood === "top") return;
      mood = "push";             // even on the way down, where he catches it
      wait = 0;
      slip = Infinity;
      footing = Math.max(footing, 2);
      asks = Math.min(2, asks + 1);
    });
    return race;
  }

  let tab = null;

  function showTab(name) {
    if (name === tab) return;
    tab = name;
    for (const a of $("[data-tabs]").children) a.setAttribute("aria-current", String(a.hash === "#" + name));
    $("[data-heading]").textContent = TABS[name][0];
    $("[data-items]").className = name === "about" ? "tiles" : "items";
    $("[data-items]").replaceChildren(...TABS[name][1]().map((row) => h("li", null, row)));
  }


  /* 3. Popout --------------------------------------------------------------
     Each project has its own address (#slug), so it can be linked to, and
     the back button closes it. */

  const pop = $("#pop"), zoom = $("#zoom");
  let openedHere = false;   // opened from the list, so closing can simply go back

  // Addresses from the previous version of the site still work.
  const OLD = { garmin: "baseline" };
  function current() {
    const slug = location.hash.replace(/^#(build\/)?/, "");
    return [...SITE.projects, ...SITE.poems].find((p) => p.slug === (OLD[slug] || slug));
  }

  function close() {
    if (openedHere) { openedHere = false; history.back(); return; }
    history.replaceState(null, "", "#" + tab);
    sync();
  }

  function sync() {
    zoom.close();
    const p = current(), name = location.hash.slice(1);
    showTab(p ? tab || (p.poem ? "about" : "projects") : Object.hasOwn(TABS, name) ? name : "projects");
    if (!p) {
      if (pop.open) pop.close();
      pop.replaceChildren();
      document.title = SITE.name;
      return;
    }
    const list = SITE.projects, i = list.indexOf(p);
    const step = (icon, word, by) => {
      const to = list[(i + by + list.length) % list.length];
      return iconButton(icon, word + ": " + to.title, { onclick: () => location.replace("#" + to.slug) });
    };
    const title = h("h2", { id: "pop-title", tabindex: "-1" }, p.title);
    pop.replaceChildren(h("div", { class: "pop" },
      h("header", null, title,
        h("div", { class: "pop-buttons" }, !p.poem && [step("prev", "Previous", -1), step("next", "Next", 1)], iconButton("close", "Close", { onclick: close }))),
      p.hook && h("p", { class: "hook" }, p.hook),
      p.poem ? h("p", { class: "poem" }, p.poem) : h("div", { class: "body" + (p.media ? "" : " no-media") }, media(p),
        h("div", null, p.text && h("p", null, p.text),
          p.points && h("ul", { class: "points" }, p.points.map((t) => h("li", null, t))),
          facts(p)))));
    if (!pop.open) pop.showModal();
    pop.scrollTop = 0;
    title.focus({ preventScroll: true });
    document.title = p.title + " — " + SITE.name;
  }

  function facts(p) {
    const rows = [["Status", p.status], ["Team", p.team], ["Role", p.role], ["Tools", p.tools], ["Skills", p.skills.join(", ")],
      ["Code", p.code && "[GitHub](" + p.code + ")"]].filter((r) => r[1]);
    return h("dl", { class: "facts" }, rows.map(([k, v]) => h("div", null, h("dt", null, k), h("dd", null, v))));
  }

  // The first picture shows, or the first two side by side with pair: true;
  // any others wait behind a line that opens.
  function media(p) {
    if (!p.media) return null;
    const n = p.pair ? 2 : 1, rest = p.media.slice(n);
    return h("div", { class: "media" }, h("div", { class: p.pair && "pair" }, p.media.slice(0, n).map((m) => figure(m, p))), rest.length > 0 && h("details", null,
      h("summary", null, "Show " + rest.length + " more"), h("div", { class: p.pair && "pair" }, rest.map((m) => figure(m, p)))));
  }

  function figure(m, p) {
    const img = () => h("button", { class: "full", "aria-label": "Enlarge photo: " + m.alt, onclick: () => enlarge(m) },
      h("img", { src: m.image, alt: "" }));
    return h("figure", { style: m.ratio && "--ratio: " + m.ratio },
      m.model ? modelViewer(m.model, p.title, img)
        : m.video ? h("video", { src: m.video, poster: m.image, "aria-label": m.alt, controls: true, playsinline: true, preload: "none" })   // downloads only when played
          : img(),
      m.caption && h("figcaption", null, m.caption));
  }

  // The photo as large as the screen allows, over the popout. A click anywhere or Esc closes it.
  function enlarge(m) {
    zoom.replaceChildren(iconButton("close", "Close photo", {}), h("img", { src: m.image, alt: m.alt }));
    zoom.showModal();
  }

  // A binary STL drawn with plain WebGL in light grey with thin outlines, turning slowly;
  // drag to turn it. No WebGL or no file: show the fallback pictures instead.
  function modelViewer(url, title, fallback) {
    const canvas = h("canvas", { class: "model", role: "img", tabindex: "0", "aria-label": "3D model of the " + title + ". Drag, or use the arrow keys, to turn it." });
    const fig = h("div", null, canvas);
    const gl = canvas.getContext("webgl");
    if (!gl) return fallback();
    const giveUp = () => { const pics = fallback(); if (pics) fig.replaceWith(pics); else fig.remove(); };

    fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((buf) => {
      // Binary STL: 80-byte header, triangle count, then 50 bytes per triangle.
      const dv = new DataView(buf);
      const n = dv.getUint32(80, true);
      const pos = new Float32Array(n * 9), nor = new Float32Array(n * 9);
      const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
      for (let i = 0; i < n * 9; i++) {
        const v = dv.getFloat32(84 + Math.floor(i / 9) * 50 + 12 + (i % 9) * 4, true);
        pos[i] = v; lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v);
      }
      const c = lo.map((l, k) => (l + hi[k]) / 2);
      const r = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
      for (let i = 0; i < n * 9; i++) pos[i] = (pos[i] - c[i % 3]) / r;
      for (let t = 0; t < n * 9; t += 9) {   // face normals from the edges; STL normals are often blank
        const ax = pos[t + 3] - pos[t], ay = pos[t + 4] - pos[t + 1], az = pos[t + 5] - pos[t + 2];
        const bx = pos[t + 6] - pos[t], by = pos[t + 7] - pos[t + 1], bz = pos[t + 8] - pos[t + 2];
        const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
        const len = Math.hypot(nx, ny, nz) || 1;
        for (let k = 0; k < 9; k += 3) { nor[t + k] = nx / len; nor[t + k + 1] = ny / len; nor[t + k + 2] = nz / len; }
      }

      // Outline every edge where two faces meet at more than 30°.
      const lines = [], open = new Map();
      const key = (i) => pos[i].toFixed(4) + "," + pos[i + 1].toFixed(4) + "," + pos[i + 2].toFixed(4);
      for (let t = 0; t < n * 9; t += 9) {
        for (let k = 0; k < 9; k += 3) {
          const a = t + k, b = t + (k + 3) % 9, ka = key(a), kb = key(b);
          const id = ka < kb ? ka + "|" + kb : kb + "|" + ka, other = open.get(id);
          if (other === undefined) { open.set(id, t); continue; }
          open.delete(id);
          if (nor[t] * nor[other] + nor[t + 1] * nor[other + 1] + nor[t + 2] * nor[other + 2] < 0.866)
            lines.push(pos[a], pos[a + 1], pos[a + 2], pos[b], pos[b + 1], pos[b + 2]);
        }
      }

      const shader = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
      const prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER,
        "attribute vec3 p,n;uniform mat4 mv,pr;varying vec3 vn;" +
        "void main(){vn=mat3(mv)*n;gl_Position=pr*mv*vec4(p,1.);}"));
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER,
        "precision mediump float;uniform float line;varying vec3 vn;" +
        "void main(){float d=max(dot(normalize(vn),normalize(vec3(-.45,.75,.5))),0.);" +
        "gl_FragColor=vec4(line>.5?vec3(.25,.27,.26):vec3(.87,.89,.875)*(.66+.36*d),1.);}"));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return giveUp();
      gl.useProgram(prog);
      const buffer = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
      const posB = buffer(pos), norB = buffer(nor), lineB = buffer(new Float32Array(lines));
      const use = (name, b) => { const loc = gl.getAttribLocation(prog, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0); };
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.POLYGON_OFFSET_FILL);   // push faces back a hair so the outlines sit on top
      gl.polygonOffset(1, 1);
      const u = (name) => gl.getUniformLocation(prog, name);

      let yaw = 0.6, last = 0, dragX = null;
      canvas.addEventListener("pointerdown", (e) => { dragX = e.clientX; canvas.setPointerCapture(e.pointerId); });
      canvas.addEventListener("pointermove", (e) => { if (dragX !== null) { yaw += (e.clientX - dragX) * 0.01; dragX = e.clientX; } });
      canvas.addEventListener("pointerup", () => { dragX = null; });
      canvas.addEventListener("pointercancel", () => { dragX = null; });
      canvas.addEventListener("keydown", (e) => {
        const step = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key];
        if (step) { yaw += step; e.preventDefault(); }
      });

      function frame(now) {
        if (!canvas.isConnected) return;              // the popout closed or changed
        if (dragX === null && !reduceMotion.matches) yaw += Math.min(now - last, 50) * 0.0003;
        last = now;
        const dpr = window.devicePixelRatio || 1;
        const w = Math.round(canvas.clientWidth * dpr), ht = Math.round(canvas.clientHeight * dpr);
        if (canvas.width !== w || canvas.height !== ht) { canvas.width = w; canvas.height = ht; }
        gl.viewport(0, 0, w, ht);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        // Model is Z-up: turn about Z, stand it up, tip it 20° towards the viewer, move it back.
        const cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(0.35), st = Math.sin(0.35);
        gl.uniformMatrix4fv(u("mv"), false, [
          cy, sy * st, -sy * ct, 0,
          -sy, cy * st, -cy * ct, 0,
          0, ct, st, 0,
          0, 0, -3.2, 1]);
        const f = 1 / Math.tan(0.3), a = w / ht;
        gl.uniformMatrix4fv(u("pr"), false, [f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, -1.06, -1, 0, 0, -0.62, 0]);
        use("p", posB); use("n", norB);
        gl.uniform1f(u("line"), 0);
        gl.drawArrays(gl.TRIANGLES, 0, n * 3);
        use("p", lineB); gl.disableVertexAttribArray(gl.getAttribLocation(prog, "n"));
        gl.uniform1f(u("line"), 1);
        gl.drawArrays(gl.LINES, 0, lines.length / 3);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }).catch(giveUp);
    return fig;
  }


  /* 4. Theme --------------------------------------------------------------
     Light unless the visitor switches; their choice is saved (as "mode", so choices
     saved by the old site, under "theme", no longer count). */

  const root = document.documentElement;

  function syncTheme() {   // keep the phone's browser bar the same colour as the page
    $('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
  }
  function switchTheme() {
    root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
    try { localStorage.setItem("mode", root.dataset.mode); } catch (e) { /* private mode: fine */ }
    syncTheme();
  }


  /* Start ----------------------------------------------------------------- */

  $("[data-intro]").replaceChildren(text(SITE.intro));
  $("[data-actions]").replaceChildren(actions());
  $("[data-about]").replaceChildren(text(SITE.about));
  $("[data-updated]").replaceChildren("Last updated ", SITE.updated);
  $("[data-tabs]").replaceChildren(...Object.entries(TABS).map(([name, [label]]) => h("a", { href: "#" + name }, label)));
  syncTheme();

  $("[data-items]").addEventListener("click", (e) => { if (e.target.closest('a[href^="#"]') && !e.ctrlKey && !e.metaKey && !e.shiftKey) openedHere = true; });
  pop.addEventListener("cancel", (e) => { e.preventDefault(); close(); });        // Esc
  pop.addEventListener("click", (e) => { if (e.target === pop) close(); });        // outside the popout
  zoom.addEventListener("click", () => zoom.close());
  window.addEventListener("hashchange", sync);
  sync();
})();
