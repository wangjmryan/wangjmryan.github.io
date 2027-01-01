/* How the robot arm moves. The two frames are the real CAD; the motors and gripper are
   simplified shapes. Like the Stirling engine, its STL holds the parts one after another,
   and the measurements (in metres) are read off the CAD. The arm points along X: the
   forearm turns about X, the wrist about Z, and the claw's horn about X. */

const ARM = (() => {
  const WRIST = 0.125;                                // from the elbow to the wrist's shaft
  const CRANK = Math.hypot(0.01524, 0.01722);         // the horn's pin, from its centre
  const PIN = [-0.01465, 0.04788], LINK = Math.hypot(0.00059, 0.03066);   // the finger's pin, and the linkage's length
  const OPEN = Math.atan2(0.01524, 0.01722), SHUT = 2.27;                 // the horn's angle at each end

  // Matrices are written column by column. turnX turns about X around the point `from`, which goes to `to`.
  const turnX = (a, from = [0, 0], to = from) => {
    const c = Math.cos(a), s = Math.sin(a);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, to[0] - c * from[0] + s * from[1], to[1] - s * from[0] - c * from[1], 1];
  };
  const turnZ = (a, x) => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, x - c * x, -s * x, 0, 1]; };
  const slide = (z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, z, 1];
  const times = (a, b) => a.map((_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[k * 4 + i % 4] * b[(i >> 2) * 4 + k], 0));
  const HAND = [0.24, 0, 0];

  return {
    // [first triangle, what it moves with, whether it's one of my frames]
    parts: [[0, ""], [860, "forearm", true], [4498, "forearm"], [6222, "wrist", true], [8842, "wrist"], [10594, "horn"], [14678, "linkA"], [15426, "linkB"], [16174, "fingerA"], [16548, "fingerB"]],
    joints: [
      { id: "claw", label: "Claw", min: 0, max: 1, start: 1 },              // 0 is shut
      { id: "wrist", label: "Wrist", min: -2.094, max: 2.094, start: 0 },   // 120 degrees each way
      { id: "forearm", label: "Forearm", min: -1.571, max: 1.571, start: 0 },
    ],
    // Dragging a part moves this joint; the point is a spot on the part that follows the pointer.
    // On the forearm it is whichever side faces the viewer, who is towards (y, z).
    grips: {
      fingerA: ["claw", [0.3, 0, 0.045]], fingerB: ["claw", [0.3, 0, -0.045]],
      wrist: ["wrist", HAND], horn: ["wrist", HAND], linkA: ["wrist", HAND], linkB: ["wrist", HAND],
      forearm: ["forearm", (at, y, z) => { const a = Math.atan2(z, y) - at.forearm; return [0.06, 0.04 * Math.cos(a), 0.04 * Math.sin(a)]; }],
    },
    pose(at) {
      const forearm = turnX(at.forearm), wrist = times(forearm, turnZ(at.wrist, WRIST));
      const angle = SHUT + (OPEN - SHUT) * at.claw;
      const pin = (a) => [-CRANK * Math.sin(a), CRANK * Math.cos(a)], from = pin(OPEN), to = pin(angle);
      const z = to[1] + Math.sqrt(LINK ** 2 - (PIN[0] - to[0]) ** 2);      // where the finger's pin is on its rail
      const lean = Math.atan2(z - to[1], PIN[0] - to[0]) - Math.atan2(PIN[1] - from[1], PIN[0] - from[0]);
      const back = (p) => [-p[0], -p[1]];                                  // the other side is the same, half a turn round
      return {
        forearm, wrist,
        horn: times(wrist, turnX(angle - OPEN)),
        linkA: times(wrist, turnX(lean, from, to)), linkB: times(wrist, turnX(lean, back(from), back(to))),
        fingerA: times(wrist, slide(z - PIN[1])), fingerB: times(wrist, slide(PIN[1] - z)),
      };
    },
    // Until someone touches it, the claw and wrist move gently. The forearm stays still.
    demo: (ms) => ({ claw: 0.5 + 0.5 * Math.cos(ms / 1400), wrist: 0.45 * Math.sin(ms / 2800), forearm: 0 }),
  };
})();
