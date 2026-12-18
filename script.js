"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);

  /* ---------- 1. Full stack: request flow + layer tabs ---------- */
  const steps = document.querySelectorAll(".flow-step");
  const messages = [
    "1. The browser sends a request: “Give me this user’s profile.”",
    "2. The server receives it, checks the user is allowed, and runs the back-end code.",
    "3. The database finds the user’s record and returns it to the server.",
    "4. The server sends the data back and the browser displays the page."
  ];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let running = false;

  $("flowBtn").addEventListener("click", async () => {
    if (running) return;
    running = true;
    const order = [0, 1, 2, 1, 0];
    for (let i = 0; i < order.length; i++) {
      steps.forEach((s) => s.classList.remove("active"));
      steps[order[i]].classList.add("active");
      $("flowStatus").textContent = messages[Math.min(i, messages.length - 1)];
      await wait(1400);
    }
    steps.forEach((s) => s.classList.remove("active"));
    $("flowStatus").textContent = "Done. The whole round trip usually takes milliseconds.";
    running = false;
  });

  const layers = {
    front: "Front end: what the user sees and touches. Built with HTML for structure, CSS for style and JavaScript for behaviour.",
    back: "Back end: code on a server that handles requests, applies rules, checks logins and talks to the database.",
    data: "Database: where information is stored permanently, such as users, products or orders, so it survives restarts."
  };
  document.querySelectorAll("[data-layer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-layer]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $("layerText").textContent = layers[btn.dataset.layer];
    });
  });
  $("layerText").textContent = layers.front;

  /* ---------- 2. HTML live editor ---------- */
  const htmlInput = $("htmlInput");
  htmlInput.value = `<h1>Hello, world</h1>
<p>Edit this <em>HTML</em> and watch it update.</p>
<ul>
  <li>Headings</li>
  <li>Lists</li>
</ul>
<a href="https://developer.mozilla.org">Learn more on MDN</a>`;
  const renderHtml = () => {
    $("htmlPreview").srcdoc = `<body style="font-family:sans-serif;margin:12px">${htmlInput.value}</body>`;
  };
  htmlInput.addEventListener("input", renderHtml);
  renderHtml();

  /* ---------- 3. CSS playground ---------- */
  const cssIds = ["cRadius", "cShadow", "cGap", "cColor", "cJustify"];
  const updateCss = () => {
    const radius = $("cRadius").value, blur = $("cShadow").value, gap = $("cGap").value;
    const color = $("cColor").value, justify = $("cJustify").value;
    const stage = $("cssStage");
    stage.style.justifyContent = justify;
    stage.style.gap = gap + "px";
    stage.querySelectorAll(".css-item").forEach((box) => {
      box.style.background = color;
      box.style.borderRadius = radius + "px";
      box.style.boxShadow = `0 8px ${blur}px rgba(15, 27, 45, .35)`;
    });
    $("oRadius").textContent = radius;
    $("oShadow").textContent = blur;
    $("oGap").textContent = gap;
    $("cssOut").textContent =
`.container {
  display: flex;
  justify-content: ${justify};
  gap: ${gap}px;
}
.box {
  background: ${color};
  border-radius: ${radius}px;
  box-shadow: 0 8px ${blur}px rgba(15, 27, 45, .35);
}`;
  };
  cssIds.forEach((id) => $(id).addEventListener("input", updateCss));
  updateCss();

  /* ---------- 4. Bootstrap grid + alert ---------- */
  const layouts = [
    ["col-md-4", "col-md-4", "col-md-4"],
    ["col-md-6", "col-md-6"],
    ["col-md-3", "col-md-9"],
    ["col-6 col-md-3", "col-6 col-md-3", "col-6 col-md-3", "col-6 col-md-3"]
  ];
  const drawGrid = () => {
    const set = layouts[$("gridPick").value];
    $("gridDemo").innerHTML = "";
    set.forEach((cls, i) => {
      const col = document.createElement("div");
      col.className = cls;
      const inner = document.createElement("div");
      inner.textContent = "Column " + (i + 1);
      col.appendChild(inner);
      $("gridDemo").appendChild(col);
    });
    $("gridCode").textContent = set.join(" | ");
  };
  $("gridPick").addEventListener("change", drawGrid);
  drawGrid();

  $("alertBtn").addEventListener("click", () => {
    $("alertHolder").innerHTML =
      '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
      "Bootstrap alert: it is styled by classes and can be closed with a built-in button." +
      '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>';
  });

  /* ---------- 5. JavaScript task list ---------- */
  const KEY = "cet138-tasks";
  let tasks = [];
  try { tasks = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { tasks = []; }
  if (!Array.isArray(tasks)) tasks = [];
  if (!tasks.length) tasks = [
    { id: 1, text: "Read the assignment brief", done: true },
    { id: 2, text: "Build my portfolio", done: false }
  ];

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) { /* storage unavailable */ } };

  const renderTasks = () => {
    const list = $("todoList");
    list.innerHTML = "";
    if (!tasks.length) {
      const empty = document.createElement("li");
      empty.className = "todo-empty";
      empty.textContent = "No tasks yet. Add one above.";
      list.appendChild(empty);
    }
    tasks.forEach((task) => {
      const li = document.createElement("li");
      if (task.done) li.classList.add("done");

      const box = document.createElement("input");
      box.type = "checkbox";
      box.className = "form-check-input";
      box.checked = task.done;
      box.setAttribute("aria-label", "Mark “" + task.text + "” as done");
      box.addEventListener("change", () => { task.done = box.checked; save(); renderTasks(); });

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = task.text;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "btn btn-sm btn-outline-danger";
      del.textContent = "Delete";
      del.setAttribute("aria-label", "Delete “" + task.text + "”");
      del.addEventListener("click", () => { tasks = tasks.filter((t) => t.id !== task.id); save(); renderTasks(); });

      li.append(box, text, del);
      list.appendChild(li);
    });
    const left = tasks.filter((t) => !t.done).length;
    $("todoCount").textContent = left + (left === 1 ? " task left" : " tasks left");
  };

  $("todoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = $("todoInput").value.trim();
    $("todoError").classList.toggle("d-none", value !== "");
    if (!value) return;
    tasks.push({ id: Date.now(), text: value, done: false });
    $("todoInput").value = "";
    save();
    renderTasks();
  });

  $("todoClear").addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    save();
    renderTasks();
  });

  renderTasks();
});
