const assert = require("node:assert/strict");
const { test } = require("node:test");
const { average, classify, cut, plan, totals } = require("../cgpa.js");

test("CGPA is weighted by units", () => {
  const t = totals([{ units: 3, grade: "A" }, { units: 1, grade: "C" }]);
  assert.deepEqual(t, { units: 4, points: 18 });
  assert.equal(average(t), 4.5);
});

test("an F still counts its units", () => {
  assert.equal(average(totals([{ units: 2, grade: "A" }, { units: 2, grade: "F" }])), 2.5);
});

test("unfinished rows are ignored", () => {
  assert.deepEqual(totals([{ units: "", grade: "A" }, { units: 3, grade: "" }, { units: -2, grade: "A" }]), { units: 0, points: 0 });
  assert.equal(average({ units: 0, points: 0 }), null);
});

test("class boundaries cut, not round", () => {
  assert.equal(classify(4.5), "First class");
  assert.equal(classify(4.499), "Second class upper");
  assert.equal(cut(4.499), 4.49);
  assert.equal(cut(0.29 * 10), 2.9); // floating point says 2.9 is 2.8999999999999995
  assert.equal(classify(2.4), "Second class lower");
  assert.equal(classify(0), "Below pass");
});

test("target planning", () => {
  const now = { units: 40, points: 160 }; // 4.0
  const p = plan(now, 4.5, 40);
  assert.equal(p.status, "possible");
  assert.ok(Math.abs(p.needed - 5) < 1e-9);
  assert.equal(plan(now, 4.6, 40).status, "impossible");
  assert.equal(plan(now, 4.6, 40).best, 4.5);
  assert.equal(plan(now, 1, 40).status, "safe");
  assert.equal(plan(now, 4.5, 0), null);
});

test("hitting the needed average lands exactly on the target", () => {
  const now = { units: 37, points: 141 };
  const p = plan(now, 4.1, 50);
  assert.ok(Math.abs((now.points + p.needed * 50) / 87 - 4.1) < 1e-9);
});
