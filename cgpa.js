/* All the maths, with no page code, so Node can test it. */
(function (root) {
  const POINTS = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };

  const CLASSES = [
    { min: 4.5, name: "First class" },
    { min: 3.5, name: "Second class upper" },
    { min: 2.4, name: "Second class lower" },
    { min: 1.5, name: "Third class" },
    { min: 1.0, name: "Pass" },
    { min: 0, name: "Below pass" },
  ];

  /** Add up units and quality points. Rows without a grade or units are skipped. */
  function totals(courses) {
    let units = 0;
    let points = 0;
    for (const c of courses) {
      const u = Number(c.units);
      if (!(c.grade in POINTS) || !Number.isInteger(u) || u < 1) continue;
      units += u;
      points += u * POINTS[c.grade];
    }
    return { units, points };
  }

  /** Two decimals, cut not rounded: 4.499 is not a first class. */
  const cut = (x) => Math.floor(x * 100 + 1e-9) / 100;

  const average = ({ units, points }) => (units ? points / units : null);

  const classify = (cgpa) => CLASSES.find((c) => cut(cgpa) >= c.min).name;

  /**
   * What average do you need over `remaining` units to finish on `target`?
   * status: "safe" (any pass will do), "possible", or "impossible".
   */
  function plan({ units, points }, target, remaining) {
    if (!(remaining > 0) || !(target > 0 && target <= 5)) return null;
    const needed = (target * (units + remaining) - points) / remaining;
    const best = (points + 5 * remaining) / (units + remaining);
    const status = needed <= 0 ? "safe" : needed > 5 + 1e-9 ? "impossible" : "possible";
    return { needed: Math.max(0, needed), best, status };
  }

  const api = { POINTS, CLASSES, totals, average, classify, plan, cut };
  if (typeof module !== "undefined") module.exports = api;
  else root.CGPA = api;
})(globalThis);
