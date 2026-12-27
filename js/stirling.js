/* How the Stirling engine moves. Its STL holds the parts one after another, so
   each is a run of triangles; the measurements (in metres) are read off the model.
   The wheel turns about the Y axis, seen here in the X-Z plane. */

const STIRLING = (() => {
  const AXIS = [0, 0.094];                          // the shaft
  // Where each connecting rod meets the crank, from the shaft, and the rod's length.
  const PISTON = { pin: [-0.00228, 0.00388], length: 0.048 };
  const DISPLACER = { pin: [0.00302, 0.00177], length: 0.05 };

  // Where a rod's pin and its lower end, which only slides up and down, are once the wheel has turned by t.
  function rod({ pin: [x, z], length }, t) {
    const px = x * Math.cos(t) - z * Math.sin(t), pz = AXIS[1] + x * Math.sin(t) + z * Math.cos(t);
    return { pin: [px, pz], low: pz - Math.sqrt(length * length - px * px), lean: Math.asin(px / length) };
  }

  // A part's move: turn by `turn` about the point `from`, then carry that point to `to`.
  function linkage(r, t) {
    const a = rod(r, 0), b = rod(r, t);
    return {
      rod: { turn: a.lean - b.lean, from: a.pin, to: b.pin },
      slide: { turn: 0, from: [0, 0], to: [0, b.low - a.low] },
    };
  }

  return {
    // [first triangle, what it moves with]; each part runs to the next one's start.
    parts: [[0], [906, "wheel"], [1966], [5744, "piston"], [6412, "displacer"], [6832], [12764, "wheel"], [17988, "piston"],
      [18220, "pistonRod"], [20480, "displacerRod"], [22752], [25926, "displacer"], [26622]],
    wheel: { axis: AXIS, y: -0.0268, radius: 0.04 },
    pose(t) {
      const p = linkage(PISTON, t), d = linkage(DISPLACER, t);
      return { wheel: { turn: t, from: AXIS, to: AXIS }, pistonRod: p.rod, piston: p.slide, displacerRod: d.rod, displacer: d.slide };
    },
  };
})();
