(() => {
  const { POINTS, totals, average, classify, plan, cut } = CGPA;
  const $ = (id) => document.getElementById(id);
  const KEY = "cgpa-calculator";

  let state = { courses: [], target: "4.50", remaining: "" };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* private mode: start fresh */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* still works, just not saved */ } };

  function row(course, index) {
    const li = document.createElement("li");
    const n = index + 1;

    const name = Object.assign(document.createElement("input"), { value: course.name, placeholder: "Course code", maxLength: 40, autocomplete: "off" });
    name.setAttribute("aria-label", `Course ${n} name`);
    name.oninput = () => { course.name = name.value; save(); };

    const units = Object.assign(document.createElement("input"), { value: course.units, placeholder: "Units", inputMode: "numeric", className: "units", autocomplete: "off" });
    units.setAttribute("aria-label", `Course ${n} units`);
    units.oninput = () => {
      course.units = units.value.trim();
      units.setAttribute("aria-invalid", course.units !== "" && !/^[1-9]\d?$/.test(course.units));
      update();
    };

    const grade = Object.assign(document.createElement("select"), { className: "grade" });
    grade.setAttribute("aria-label", `Course ${n} grade`);
    grade.append(new Option("Grade", ""), ...Object.keys(POINTS).map((g) => new Option(g, g)));
    grade.value = course.grade;
    grade.onchange = () => { course.grade = grade.value; update(); };

    const remove = Object.assign(document.createElement("button"), { type: "button", className: "remove", textContent: "×" });
    remove.setAttribute("aria-label", `Remove ${course.name || `course ${n}`}`);
    remove.onclick = () => withUndo(`Removed ${course.name || "course"}`, () => state.courses.splice(state.courses.indexOf(course), 1));

    li.append(name, units, grade, remove);
    return li;
  }

  function update() {
    const t = totals(state.courses.map((c) => ({ ...c, units: /^[1-9]\d?$/.test(c.units) ? c.units : 0 })));
    const cgpa = average(t);
    $("score").textContent = (cgpa === null ? 0 : cut(cgpa)).toFixed(2);
    $("class").textContent = cgpa === null ? "Add a course to begin" : classify(cgpa);
    $("marker").style.left = `${((cgpa ?? 0) / 5) * 100}%`;
    $("units").textContent = t.units;
    $("points").textContent = t.points;
    $("empty").hidden = state.courses.length > 0;
    $("clear").hidden = state.courses.length === 0;

    const target = Number(state.target);
    const p = plan(t, target, Number(state.remaining));
    const goal = target.toFixed(2);
    $("advice").textContent = !p ? (target > 0 && target <= 5
        ? "Enter how many units you have left and I'll work out the average you need."
        : "The target should be between 0 and 5.")
      : p.status === "safe" ? `You're already there. Passing the rest keeps you above ${goal}.`
      : p.status === "impossible" ? `${goal} is out of reach now. Straight As from here would finish at ${cut(p.best).toFixed(2)}.`
      : `You need to average ${(Math.ceil(p.needed * 100 - 1e-9) / 100).toFixed(2)} over your next ${state.remaining} units to finish on ${goal}.`;
    save();
  }

  function render() {
    $("rows").replaceChildren(...state.courses.map(row));
    $("target").value = state.target;
    $("remaining").value = state.remaining;
    update();
  }

  let timer;
  function withUndo(message, change) {
    const before = structuredClone(state);
    change();
    render();
    const toast = $("toast");
    toast.firstElementChild.textContent = message;
    toast.hidden = false;
    toast.lastElementChild.onclick = () => { state = before; toast.hidden = true; render(); };
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 6000);
  }

  $("add").onclick = () => {
    state.courses.push({ name: "", units: "", grade: "" });
    render();
    $("rows").lastElementChild.querySelector("input").focus();
  };
  $("clear").onclick = () => withUndo("Cleared all courses", () => { state.courses = []; });
  $("demo").onclick = () => {
    const fill = () => {
      state.courses = [["CSC 201", "3", "A"], ["CSC 205", "3", "B"], ["MAT 203", "4", "A"], ["STA 201", "2", "B"], ["PHY 207", "3", "C"], ["GST 211", "2", "A"]]
        .map(([name, units, grade]) => ({ name, units, grade }));
      state.remaining = "60";
    };
    if (state.courses.length) withUndo("Replaced with an example", fill); else { fill(); render(); }
  };
  $("target").oninput = (e) => { state.target = e.target.value.trim(); update(); };
  $("remaining").oninput = (e) => { state.remaining = e.target.value.trim(); update(); };

  render();
})();
