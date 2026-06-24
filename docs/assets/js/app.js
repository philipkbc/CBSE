// App rendering and interaction logic. Data lives in data/ by subject and chapter.
const state = {
  mode: "lab",
  station: "hammer",
  selectedMaterial: materials[0],
  selectedCircuit: materials[0],
  selectedSound: materials[0],
  heatStarted: false,
  rustDays: 0,
  quizAnswers: new Map(),
  labCounts: new Map()
};

const storageKeys = {
  name: "class7Interactive.studentName",
  quiz: "class7Interactive.quizAnswers",
  labs: "class7Interactive.labRows",
  learned: "class7Interactive.revisionLearned"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Local storage can be unavailable in privacy modes; the app still works in memory.
  }
}

function loadMap(key) {
  return new Map(Object.entries(readStorage(key, {})));
}

function saveMap(key, map) {
  writeStorage(key, Object.fromEntries(map));
}

function hydrateStateFromStorage() {
  state.quizAnswers = loadMap(storageKeys.quiz);
}

function params() {
  return new URLSearchParams(window.location.search);
}

function getSubject() {
  const id = params().get("subject") || "science";
  return subjects.find((subject) => subject.id === id) || subjects[0];
}

function getLesson(subject = getSubject()) {
  const id = params().get("lesson") || "4";
  return subject.lessons.find((lesson) => lesson.id === id) || subject.lessons[0];
}

function getLessonKey(subject = getSubject(), lesson = getLesson(subject)) {
  return `${subject.id}-${lesson.id}`;
}

function getLessonPack(subject = getSubject(), lesson = getLesson(subject)) {
  return lessonPacks[getLessonKey(subject, lesson)];
}

function subjectUrl(subject) {
  return `lessons.html?subject=${encodeURIComponent(subject.id)}`;
}

function lessonUrl(subject, lesson) {
  return `lesson.html?subject=${encodeURIComponent(subject.id)}&lesson=${encodeURIComponent(lesson.id)}`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const subjectStudios = {
  science: {
    label: "Discovery studio",
    headline: "Plan, test, observe, explain.",
    intro: "This chapter is ready to become a full experiment page. The starter studio shows how the lesson will grow into lab work, notes, question practice, and projects.",
    visual: "science",
    chips: ["Prediction", "Observation", "Inference", "Safety"],
    prompts: {
      lab: "A guided experiment will let students change one variable, watch the result, and record observations.",
      notes: "Notes will be split into small, exam-friendly cards with key terms and must-know facts.",
      qa: "Question practice will include short answers, long answers, blanks, matching, and instant feedback.",
      revision: "Revision mode will turn the chapter into flashcards and printable worksheets.",
      projects: "Projects will connect the chapter to home, classroom, and local examples."
    }
  },
  maths: {
    label: "Maths practice studio",
    headline: "Move numbers, spot patterns, solve step by step.",
    intro: "This starter animation turns a future maths lesson into a visual practice space with worked examples, quick checks, and timed revision.",
    visual: "maths",
    chips: ["Example", "Pattern", "Practice", "Speed"],
    prompts: {
      lab: "An animated number board will show how each rule changes the answer one step at a time.",
      notes: "Formula cards and worked examples will keep the method visible while solving.",
      qa: "Practice will mix one-mark, two-mark, word problems, and challenge problems.",
      revision: "Flashcards will test formulas, definitions, and common mistake traps.",
      projects: "Maths projects can use shopping bills, measurements, graphs, and classroom data."
    }
  },
  social: {
    label: "Map and timeline studio",
    headline: "Connect places, people, dates, and ideas.",
    intro: "This starter animation prepares social science chapters for maps, timelines, source reading, and exam-answer practice.",
    visual: "social",
    chips: ["Map", "Timeline", "Cause", "Effect"],
    prompts: {
      lab: "Interactive map and timeline activities will help students place events and regions correctly.",
      notes: "Notes will separate key dates, places, vocabulary, and cause-effect links.",
      qa: "Question practice will train point-wise answers for history, civics, and geography.",
      revision: "Revision will focus on fast facts, map labels, and keyword recall.",
      projects: "Projects can include posters, local surveys, timelines, and map notebooks."
    }
  },
  english: {
    label: "Reading studio",
    headline: "Read, notice, speak, write.",
    intro: "This starter animation prepares English lessons for comprehension, vocabulary, grammar, and writing practice.",
    visual: "language",
    chips: ["Read", "Meaning", "Grammar", "Write"],
    prompts: {
      lab: "The activity area will animate story flow, word meanings, sentence building, and paragraph planning.",
      notes: "Notes will capture summary, characters, themes, vocabulary, and grammar points.",
      qa: "Practice will include comprehension, meanings, grammar, and writing prompts.",
      revision: "Revision cards will drill spellings, meanings, grammar rules, and key lines.",
      projects: "Projects can include speech practice, diary writing, posters, and book reviews."
    }
  },
  hindi: {
    label: "Bhasha studio",
    headline: "Shabd, arth, vakya, abhyas.",
    intro: "This starter animation prepares Hindi lessons for meanings, grammar, reading, and answer writing practice.",
    visual: "language",
    chips: ["Pathan", "Shabdarth", "Vyakaran", "Lekhan"],
    prompts: {
      lab: "The activity area will animate word meanings, sentence order, grammar patterns, and writing flow.",
      notes: "Notes will include summary, difficult words, grammar, and value points.",
      qa: "Question practice will cover short answers, long answers, meanings, blanks, and grammar.",
      revision: "Revision will use flashcards for shabdarth, rules, and important answers.",
      projects: "Projects can include recitation, paragraph writing, posters, and speaking practice."
    }
  },
  sanskrit: {
    label: "Sanskrit studio",
    headline: "Patha, shabda, dhatu, prayoga.",
    intro: "This starter animation prepares Sanskrit lessons for word forms, meanings, grammar tables, and translation practice.",
    visual: "language",
    chips: ["Shloka", "Artha", "Roop", "Anuvaad"],
    prompts: {
      lab: "The activity area will animate sentence order, word forms, meanings, and translation steps.",
      notes: "Notes will include meanings, grammar tables, important forms, and chapter summary.",
      qa: "Question practice will include meanings, translations, fill blanks, matching, and grammar.",
      revision: "Revision cards will drill shabdaroop, dhaturoop, meanings, and grammar rules.",
      projects: "Projects can include chanting, grammar charts, vocabulary cards, and translation notebooks."
    }
  },
  computer: {
    label: "Computer lab studio",
    headline: "Click, connect, debug, create.",
    intro: "This starter animation prepares computer chapters for diagrams, practical tasks, concept checks, and small build challenges.",
    visual: "computer",
    chips: ["Input", "Process", "Output", "Debug"],
    prompts: {
      lab: "Animated practicals will show data moving through devices, software steps, networks, or simple programs.",
      notes: "Notes will separate definitions, diagrams, commands, shortcuts, and common uses.",
      qa: "Practice will include definitions, differences, diagrams, MCQs, and practical questions.",
      revision: "Revision will drill terms, full forms, diagrams, and step sequences.",
      projects: "Projects can include typing tasks, presentations, spreadsheets, posters, and simple coding."
    }
  }
};

function studioForSubject(subject) {
  return subjectStudios[subject.id] || subjectStudios.science;
}

function renderStudioVisual(studio, lesson) {
  if (studio.visual === "maths") {
    return `
      <div class="starter-visual maths-motion" aria-hidden="true">
        <div class="number-track"><span>2</span><span>4</span><span>8</span><span>16</span></div>
        <div class="math-orbit"><b>+</b><b>-</b><b>x</b><b>=</b></div>
        <div class="answer-pop">Rule</div>
      </div>`;
  }

  if (studio.visual === "social") {
    return `
      <div class="starter-visual social-motion" aria-hidden="true">
        <div class="map-card"><span></span><span></span><span></span></div>
        <div class="timeline"><i></i><i></i><i></i><i></i></div>
        <div class="compass">N</div>
      </div>`;
  }

  if (studio.visual === "language") {
    return `
      <div class="starter-visual language-motion" aria-hidden="true">
        <div class="page-stack"><span>${lesson.chapter}</span></div>
        <div class="word-card one">Read</div>
        <div class="word-card two">Mean</div>
        <div class="word-card three">Write</div>
      </div>`;
  }

  if (studio.visual === "computer") {
    return `
      <div class="starter-visual computer-motion" aria-hidden="true">
        <div class="screen-grid"><span></span><span></span><span></span><span></span></div>
        <div class="data-dot one"></div>
        <div class="data-dot two"></div>
        <div class="data-dot three"></div>
        <div class="chip-core">CPU</div>
      </div>`;
  }

  return `
    <div class="starter-visual science-motion" aria-hidden="true">
      <div class="flask"><span></span></div>
      <div class="spark one"></div>
      <div class="spark two"></div>
      <div class="spark three"></div>
      <div class="meter-pulse">Observe</div>
    </div>`;
}

function init() {
  hydrateStateFromStorage();
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "lessons") renderLessonsPage();
  if (page === "lesson") renderLessonPage();
}

function renderHome() {
  bindEditableGreeting();
  $("#subjectGrid").innerHTML = subjects
    .map((subject) => {
      const readyCount = subject.lessons.filter((lesson) => lesson.ready).length;
      return `
        <a class="subject-card glass" href="${subjectUrl(subject)}" style="--accent:${subject.accent}">
          <strong>${subject.name}</strong>
          <p>${subject.description}</p>
          <span class="mini-stat">${readyCount || "Next"} ready lesson${readyCount === 1 ? "" : "s"}</span>
        </a>`;
    })
    .join("");
}

function bindEditableGreeting() {
  const greeting = $("#greetingName");
  if (!greeting) return;
  const savedName = readStorage(storageKeys.name, "Roshan");
  greeting.textContent = `Hello, ${savedName}`;
  greeting.addEventListener("click", () => {
    const current = readStorage(storageKeys.name, "Roshan");
    const next = window.prompt("What name should I use?", current);
    if (!next) return;
    const clean = next.trim().slice(0, 28);
    if (!clean) return;
    writeStorage(storageKeys.name, clean);
    greeting.textContent = `Hello, ${clean}`;
  });
}

function renderLessonsPage() {
  const subject = getSubject();
  const readyCount = subject.lessons.filter((lesson) => lesson.ready).length;

  document.title = `${subject.name} Lessons | Class 7 Interactive`;
  $("#subjectCrumb").textContent = `${subject.name} lessons`;
  $("#lessonEyebrow").textContent = "Class 7 subject";
  $("#lessonPageTitle").textContent = `${subject.name} Lessons`;
  $("#lessonPageIntro").textContent = subject.description;
  $("#lessonReadyCount").textContent = readyCount;

  $("#subjectRail").innerHTML = subjects
    .map((item) => {
      const active = item.id === subject.id ? " active" : "";
      return `<a class="rail-btn${active}" href="${subjectUrl(item)}">${item.name}</a>`;
    })
    .join("");

  $("#lessonGrid").innerHTML = subject.lessons
    .map((lesson) => {
      const ready = lesson.ready ? "ready" : "";
      const status = lesson.ready ? "Open interactive lesson" : "Page ready, content next";
      return `
        <a class="lesson-card ${ready}" href="${lessonUrl(subject, lesson)}">
          <span class="chapter">Chapter ${lesson.chapter}${lesson.page ? ` - page ${lesson.page}` : ""}</span>
          <strong>${lesson.title}</strong>
          <p>${lesson.ready ? "Includes lab, notes, quiz, textbook answers, and projects." : "This lesson has its own page shell ready for notes, Q and A, and lab content."}</p>
          <span class="status">${status}</span>
        </a>`;
    })
    .join("");
}

function renderLessonPage() {
  const subject = getSubject();
  const lesson = getLesson(subject);
  const ready = Boolean(getLessonPack(subject, lesson));

  document.title = `${lesson.title} | Class 7 Interactive`;
  $("#lessonCrumb").textContent = `${subject.name} Chapter ${lesson.chapter}`;
  $("#backToLessons").href = subjectUrl(subject);
  renderLessonBanner(subject, lesson, ready);
  bindModeTabs(subject, lesson, ready);
  renderLessonContent(subject, lesson, ready);
}

function renderLessonBanner(subject, lesson, ready) {
  $("#lessonBanner").innerHTML = `
    <div>
      <p class="eyebrow">${subject.name} - Chapter ${lesson.chapter}${lesson.page ? ` - page ${lesson.page}` : ""}</p>
      <h1>${lesson.title}</h1>
      <p>${ready ? "Explore this chapter through live experiments, compact notes, instant practice, and textbook-style answers." : "This lesson page is ready. We can now fill it with notes, Q and A, and labs from the book chapter."}</p>
    </div>
    <div class="lesson-actions">
      <a class="primary-link" href="${subjectUrl(subject)}">All Lessons</a>
    </div>`;
}

function bindModeTabs(subject, lesson, ready) {
  $$(".mode-tab").forEach((button) => {
    const selected = button.dataset.mode === state.mode;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    button.addEventListener("click", () => {
      $$(".mode-tab").forEach((tab) => tab.classList.remove("active"));
      $$(".mode-tab").forEach((tab) => {
        tab.setAttribute("aria-selected", "false");
        tab.tabIndex = -1;
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      button.tabIndex = 0;
      state.mode = button.dataset.mode;
      renderLessonContent(subject, lesson, ready);
    });
    button.addEventListener("keydown", (event) => {
      const tabs = $$(".mode-tab");
      const index = tabs.indexOf(button);
      const keyMap = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: tabs.length - index - 1 };
      if (!(event.key in keyMap)) return;
      event.preventDefault();
      const nextIndex = (index + keyMap[event.key] + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });
}

function renderLessonContent(subject, lesson, ready) {
  const content = $("#lessonContent");
  const pack = getLessonPack(subject, lesson);
  if (!ready) {
    content.innerHTML = renderLockedPanel(subject, lesson);
    return;
  }

  if (state.mode === "lab") content.innerHTML = renderLabView(subject, lesson, pack);
  if (state.mode === "notes") content.innerHTML = renderNotesView(pack);
  if (state.mode === "qa") content.innerHTML = renderQAView(pack, getLessonKey(subject, lesson));
  if (state.mode === "revision") content.innerHTML = renderRevisionView(pack, getLessonKey(subject, lesson));
  if (state.mode === "projects") content.innerHTML = renderProjectsView(pack);
  bindLessonInteractions();
  if (state.mode === "lab") restoreLabTable(getLessonKey(subject, lesson));
}

function renderLockedPanel(subject, lesson) {
  const studio = studioForSubject(subject);
  const prompt = studio.prompts[state.mode] || studio.intro;
  return `
    <section class="locked-panel starter-panel">
      <div class="starter-copy">
        <p class="eyebrow">${studio.label}</p>
        <h2>${subject.name} Chapter ${lesson.chapter}: ${lesson.title}</h2>
        <p>${prompt}</p>
        <div class="locked-options">
          ${studio.chips.map((chip) => `<span>${chip}</span>`).join("")}
        </div>
      </div>
      ${renderStudioVisual(studio, lesson)}
      <div class="starter-roadmap">
        <article><strong>1</strong><span>Collect exact textbook points</span></article>
        <article><strong>2</strong><span>Add animated activities</span></article>
        <article><strong>3</strong><span>Build exam practice</span></article>
        <article><strong>4</strong><span>Publish revision sheets</span></article>
      </div>
    </section>`;
}

function renderLabView(subject, lesson, pack) {
  const lessonKey = getLessonKey(subject, lesson);
  if (lessonKey === "science-2") return renderIndicatorLabConsole(pack);
  if (lessonKey === "science-3") return renderCircuitLabConsole(pack);
  if (lessonKey === "science-4") return renderMetalsLabConsole(pack);

  return renderGuidedLabView(pack);
}

function renderAnimatedLabShell(config) {
  return `
    <section class="animated-lab-hero">
      <div>
        <p class="eyebrow">Animated lab</p>
        <h2>${config.title}</h2>
        <p>${config.intro}</p>
      </div>
      <div class="lab-floaters" aria-hidden="true">
        <span>Observe</span><span>Test</span><span>Record</span>
      </div>
    </section>
    <section class="lab-card">
      <h3>Materials Needed</h3>
      <div class="materials">${config.materials.map((item) => `<span>${item}</span>`).join("")}</div>
    </section>
    <section class="lab-card">
      <h3>Step-by-Step Procedure</h3>
      <div class="step-grid">${config.steps.map((step, index) => `<div><b>${index + 1}</b><p>${step}</p></div>`).join("")}</div>
    </section>
    <section class="lab-card animated-lab" data-lab-key="${config.lessonKey}">
      <h3>Do the Experiment</h3>
      <p class="hint">Choose the options, run the test, then record the observation.</p>
      <div class="controls">
        ${config.controls}
        <button class="primary-btn" type="button" data-action="runAnimatedLab" data-lab-key="${config.lessonKey}">${config.actionLabel}</button>
        <button class="ghost-btn" type="button" data-action="resetAnimatedLab">Reset</button>
      </div>
      <div class="experiment-area">
        ${config.stage}
        <div class="result-box">
          <h3>Observation</h3>
          <p id="labObservation">Your result will appear here.</p>
          <p id="labNature" class="nature"></p>
        </div>
      </div>
    </section>
    <section class="lab-card">
      <h3>Observation Table</h3>
      <div class="table-actions">
        <button class="primary-btn" type="button" data-action="downloadLabCSV" data-lab-key="${config.lessonKey}">Download Observations</button>
        <button class="ghost-btn" type="button" data-action="clearLabTable" data-lab-key="${config.lessonKey}">Clear Table</button>
      </div>
      <div class="table-wrap">
        <table class="obs-table" id="obsTable">
          <thead>
            <tr><th>#</th>${config.columns.map((col) => `<th>${col}</th>`).join("")}</tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
    </section>
    <section class="lab-card guide">
      <h3>Quick Guide</h3>
      ${config.guide}
      <p><strong>Safety:</strong> Do not taste unknown substances. Use only cells for electricity experiments. Handle hot water, flames, and chemicals only with adult supervision.</p>
    </section>`;
}

function renderGuidedLabView(pack) {
  return `
    <section class="lesson-hero">
      <div class="hero-copy">
        <p class="eyebrow">Guided lab studio</p>
        <h2>Choose, observe, explain.</h2>
        <p>${pack.labIntro}</p>
      </div>
      <div class="guided-visual" aria-hidden="true">
        <div class="visual-card one">Predict</div>
        <div class="visual-card two">Test</div>
        <div class="visual-card three">Explain</div>
      </div>
    </section>
    <section class="guided-lab-grid">
      ${pack.labs.map((lab, labIndex) => `
        <article class="guided-lab-card">
          <span class="tag">${lab.tag}</span>
          <h3>${lab.title}</h3>
          <p>${lab.prompt}</p>
          <div class="guided-options">
            ${lab.options.map(([label, result], optionIndex) => `
              <button class="lab-option" type="button" data-lab="${labIndex}" data-result="${escapeAttr(result)}">
                ${label}
              </button>`).join("")}
          </div>
          <p class="lab-result" id="labResult-${labIndex}">Select an option to see the observation.</p>
        </article>`).join("")}
    </section>`;
}

function renderStationTabs() {
  return stations
    .map((station) => {
      const active = station.id === state.station ? " active" : "";
      return `<button class="station-tab${active}" type="button" data-station="${station.id}">${station.label}</button>`;
    })
    .join("");
}

function renderExperiment() {
  const renderers = {
    hammer: renderHammerLab,
    sound: renderSoundLab,
    heat: renderHeatLab,
    circuit: renderCircuitLab,
    rust: renderRustLab,
    oxide: renderOxideLab
  };
  return renderers[state.station]();
}

function materialChips(group, selectedName) {
  return materials
    .map((item) => {
      const active = item.name === selectedName ? " active" : "";
      return `<button class="chip${active}" type="button" data-group="${group}" data-name="${item.name}">${item.name}</button>`;
    })
    .join("");
}

function renderHammerLab() {
  const m = state.selectedMaterial;
  const shapeClass = m.hammer === "flattens" ? "flatten" : m.hammer === "breaks" ? "break" : "unchanged";
  const tone = m.type === "metal" ? "" : m.name === "Wood" ? " wood" : " nonmetal";
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activity 4.1</p>
        <h3>Malleability hammer test</h3>
        <p>Pick a material and tap the hammer to see whether it flattens, breaks, or stays almost unchanged.</p>
        <div class="chip-grid">${materialChips("hammer", m.name)}</div>
        <button class="primary-btn" type="button" data-action="hammer">Tap Hammer</button>
      </div>
      <div class="result-card">
        <div class="lab-stage" id="hammerStage">
          <div class="sample ${shapeClass}${tone}">${m.name}</div>
          <div class="stage-label">${m.note}</div>
        </div>
        <ul class="property-list">
          <li><span>Appearance</span><strong>${m.appearance}</strong></li>
          <li><span>Hardness</span><strong>${m.hardness}</strong></li>
          <li><span>Hammering effect</span><strong>${m.hammer}</strong></li>
          <li><span>Conclusion</span><strong>${m.hammer === "flattens" ? "malleable" : m.hammer === "breaks" ? "brittle" : "not malleable"}</strong></li>
        </ul>
      </div>
    </div>`;
}

function renderSoundLab() {
  const m = state.selectedSound;
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activity 4.2</p>
        <h3>Sonority sound drop</h3>
        <p>Drop different objects. Metals ring; many non-metals make a dull sound.</p>
        <div class="chip-grid">${materialChips("sound", m.name)}</div>
        <button class="primary-btn" type="button" data-action="drop">Drop Object</button>
      </div>
      <div class="result-card">
        <div class="lab-stage sound-stage" id="soundStage">
          <div class="drop-object"></div>
          <div class="stage-label">${m.name} gives a ${m.sound} sound. ${m.sound === "ringing" ? "It is sonorous." : "It is not sonorous."}</div>
        </div>
      </div>
    </div>`;
}

function renderHeatLab() {
  const metalHeat = state.heatStarted ? "92%" : "8%";
  const woodHeat = state.heatStarted ? "28%" : "8%";
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activity 4.3</p>
        <h3>Metal spoon vs wooden spoon</h3>
        <p>Both spoons touch hot water, but heat travels faster through the metal spoon.</p>
        <button class="primary-btn" type="button" data-action="heat">Start Heat Flow</button>
        <button class="ghost-btn" type="button" data-action="resetHeat">Cool Again</button>
      </div>
      <div class="result-card">
        <div class="lab-stage">
          <div class="heat-race">
            <div class="heat-row"><strong>Metal</strong><div class="heat-bar" style="--heat:${metalHeat}"></div></div>
            <div class="heat-row"><strong>Wood</strong><div class="heat-bar wood" style="--heat:${woodHeat}"></div></div>
          </div>
          <div class="stage-label">Metals are good conductors of heat; wood is a poor conductor.</div>
        </div>
      </div>
    </div>`;
}

function renderCircuitLab() {
  const m = state.selectedCircuit;
  const bulbClass = m.electric === "good" ? " on" : "";
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activity 4.4</p>
        <h3>Electric circuit tester</h3>
        <p>Place a material between the tester clips. The bulb glows only if the material conducts electricity.</p>
        <div class="chip-grid">${materialChips("circuit", m.name)}</div>
      </div>
      <div class="result-card">
        <div class="lab-stage">
          <div class="circuit">
            <div class="bulb${bulbClass}">${m.electric === "good" ? "ON" : "OFF"}</div>
            <div class="wire-line"></div>
            <div class="tester-sample">${m.name}: ${m.electric} conductor</div>
          </div>
          <div class="stage-label">${m.electric === "good" ? "The bulb glows because electricity passes through this material." : "The bulb does not glow because this material blocks the circuit."}</div>
        </div>
      </div>
    </div>`;
}

function renderRustLab() {
  const rusted = state.rustDays >= 8;
  const rustOpacity = Math.min(0.9, state.rustDays / 10).toFixed(2);
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activity 4.5</p>
        <h3>What makes iron rust?</h3>
        <p>Move the days slider. Rust appears only when the nail gets both air and water.</p>
        <label for="daysRange"><strong>Days observed: <span>${state.rustDays}</span></strong></label>
        <input id="daysRange" type="range" min="0" max="10" value="${state.rustDays}" />
      </div>
      <div class="result-card">
        <div class="lab-stage">
          <div class="rust-bottles" style="--rustLevel:${rustOpacity}">
            <div class="bottle"><strong>A</strong><div class="nail"></div><div class="silica"></div></div>
            <div class="bottle"><strong>B</strong><div class="nail"></div><div class="water"></div><div class="oil"></div></div>
            <div class="bottle ${rusted ? "rusted" : ""}"><strong>C</strong><div class="nail"></div><div class="water half"></div></div>
          </div>
          <div class="stage-label">A: dry air only, no rust. B: water without air, no rust. C: air plus water, rust forms.</div>
        </div>
      </div>
    </div>`;
}

function renderOxideLab() {
  return `
    <div class="experiment-layout">
      <div class="control-card">
        <p class="eyebrow">Activities 4.6 and 4.7</p>
        <h3>Metal oxide vs non-metal oxide</h3>
        <p>Compare magnesium and sulfur burning in air. Use the litmus result to identify the nature of the solution.</p>
        <button class="primary-btn" type="button" data-action="oxideMg">Test Magnesium</button>
        <button class="ghost-btn" type="button" data-action="oxideS">Test Sulfur</button>
      </div>
      <div class="result-card">
        <div class="lab-stage">
          <div class="oxide-stage">
            <div class="reaction-card" id="mgCard">
              <h3>Magnesium</h3>
              <div class="reaction-flame"></div>
              <p>Forms magnesium oxide.</p>
              <div class="litmus"><span class="strip red" id="mgRed"></span><span class="strip blue"></span></div>
            </div>
            <div class="reaction-card" id="sCard">
              <h3>Sulfur</h3>
              <div class="reaction-flame"></div>
              <p>Forms sulfur dioxide.</p>
              <div class="litmus"><span class="strip red"></span><span class="strip blue" id="sBlue"></span></div>
            </div>
          </div>
          <div class="stage-label" id="oxideLabel">Metal oxides are generally basic. Non-metal oxides are generally acidic.</div>
        </div>
      </div>
    </div>`;
}

function renderNotesView(pack) {
  return `
    <section class="section-head">
      <div>
        <p class="eyebrow">Revision notes</p>
        <h2>Small notes, strong memory</h2>
      </div>
    </section>
    <section class="notes-grid">
      ${pack.notes.map((note) => `
        <article class="note-card">
          <span class="tag">${note.tag}</span>
          <h3>${note.title}</h3>
          <p>${note.body}</p>
        </article>`).join("")}
    </section>
    ${pack === lessonPacks["science-4"] ? `<section class="comparison">
      <h3>Metals vs Non-metals</h3>
      <div class="compare-table">
        ${compareRows.map((row, rowIndex) => row.map((cell) => `<div class="${rowIndex === 0 ? "head" : ""}">${cell}</div>`).join("")).join("")}
      </div>
    </section>` : ""}`;
}

function renderQAView(pack, lessonKey) {
  const score = pack.quiz.reduce((sum, item, index) => sum + (state.quizAnswers.get(`${lessonKey}-${index}`) === item.answer ? 1 : 0), 0);
  return `
    <section class="section-head">
      <div>
        <p class="eyebrow">Practice corner</p>
        <h2>Questions, answers, and quick checks</h2>
      </div>
      <button class="primary-btn" type="button" data-action="resetQuiz">Reset Practice</button>
    </section>
    <div class="quiz-score">Score: ${score} / ${pack.quiz.length}</div>
    <section class="quiz-list">
      ${pack.quiz.map((item, index) => renderQuizCard(item, index, lessonKey)).join("")}
    </section>
    <section class="answer-bank">
      <h3>Textbook-style answer bank</h3>
      <div class="answer-grid">
        ${pack.answerBank.map((item) => `
          <details class="answer-card">
            <summary>${item.q}</summary>
            <p>${item.a}</p>
          </details>`).join("")}
      </div>
    </section>
    ${renderExamPractice(pack.examPractice)}`;
}

function renderExamPractice(exam) {
  if (!exam) return "";
  return `
    <section class="exam-practice">
      <div class="section-head compact">
        <div>
          <p class="eyebrow">Exam practice</p>
          <h2>2 marks, 5 marks, blanks, and matching</h2>
        </div>
      </div>
      <div class="exam-grid">
        <article class="exam-section">
          <span class="tag">2 marks</span>
          <h3>Short Answers</h3>
          ${exam.twoMarks.map(([q, a], index) => `
            <details class="exam-card">
              <summary>${index + 1}. ${q}</summary>
              <p>${a}</p>
            </details>`).join("")}
        </article>
        <article class="exam-section">
          <span class="tag">5 marks</span>
          <h3>Long Answers</h3>
          ${exam.fiveMarks.map(([q, a], index) => `
            <details class="exam-card">
              <summary>${index + 1}. ${q}</summary>
              <p>${a}</p>
            </details>`).join("")}
        </article>
      </div>
      <div class="exam-grid lower">
        <article class="exam-section">
          <span class="tag">Fill blanks</span>
          <h3>Fill in the Blanks</h3>
          <div class="fill-list">
            ${exam.fillBlanks.map(([q, a], index) => `
              <details class="fill-card">
                <summary>${index + 1}. ${q}</summary>
                <p>${a}</p>
              </details>`).join("")}
          </div>
        </article>
        <article class="exam-section">
          <span class="tag">Matching</span>
          <h3>Match the Following</h3>
          <div class="match-table">
            <div class="head">Column A</div><div class="head">Column B</div>
            ${exam.matchFollowing.map(([left, right]) => `<div>${left}</div><div>${right}</div>`).join("")}
          </div>
        </article>
      </div>
    </section>`;
}

function revisionCards(pack) {
  return pack.answerBank.map((item, index) => ({
    id: `answer-${index}`,
    front: item.q.replace(/^\d+\.\s*/, ""),
    back: item.a
  }));
}

function mustKnowFacts(pack) {
  const noteFacts = pack.notes.slice(0, 6).map((note) => `${note.title}: ${note.body}`);
  const fillFacts = pack.examPractice?.fillBlanks?.slice(0, 4).map(([q, a]) => q.replace("____", a)) || [];
  return [...noteFacts, ...fillFacts].slice(0, 10);
}

function learnedSet(lessonKey) {
  const learned = readStorage(storageKeys.learned, {});
  return new Set(learned[lessonKey] || []);
}

function saveLearnedSet(lessonKey, set) {
  const learned = readStorage(storageKeys.learned, {});
  learned[lessonKey] = Array.from(set);
  writeStorage(storageKeys.learned, learned);
}

function renderRevisionView(pack, lessonKey) {
  const cards = revisionCards(pack);
  const learned = learnedSet(lessonKey);
  const mastered = cards.filter((card) => learned.has(card.id)).length;
  const percent = cards.length ? Math.round((mastered / cards.length) * 100) : 0;
  return `
    <section class="revision-hero">
      <div>
        <p class="eyebrow">Revision mode</p>
        <h2>Flashcards, must-know facts, and a printable sheet</h2>
        <p>Tap a card to reveal the answer, then mark it as learned. Progress is saved on this device.</p>
      </div>
      <div class="progress-ring" style="--progress:${percent}">
        <strong>${percent}%</strong>
        <span>${mastered}/${cards.length} learned</span>
      </div>
    </section>
    <section class="revision-actions">
      <button class="primary-btn" type="button" data-action="printRevision" data-lesson="${lessonKey}">Print revision sheet</button>
      <button class="ghost-btn" type="button" data-action="resetRevision" data-lesson="${lessonKey}">Reset learned cards</button>
    </section>
    <section class="facts-panel">
      <h3>Must-know facts</h3>
      <ul>
        ${mustKnowFacts(pack).map((fact) => `<li>${fact}</li>`).join("")}
      </ul>
    </section>
    <section class="flashcard-grid">
      ${cards.map((card, index) => {
        const isLearned = learned.has(card.id);
        return `
          <article class="flashcard ${isLearned ? "learned" : ""}" data-card="${card.id}">
            <button class="flashcard-face" type="button" aria-expanded="false">
              <span class="tag">Card ${index + 1}</span>
              <strong>${card.front}</strong>
              <p>${isLearned ? "Learned" : "Tap to reveal"}</p>
            </button>
            <div class="flashcard-back" hidden>
              <p>${card.back}</p>
              <button class="primary-btn" type="button" data-action="markLearned" data-card="${card.id}" data-lesson="${lessonKey}">
                ${isLearned ? "Marked learned" : "Mark as learned"}
              </button>
            </div>
          </article>`;
      }).join("")}
    </section>`;
}

function renderQuizCard(item, index, lessonKey) {
  const picked = state.quizAnswers.get(`${lessonKey}-${index}`);
  const cardClass = picked === undefined ? "" : picked === item.answer ? " correct" : " wrong";
  return `
    <article class="quiz-card${cardClass}">
      <h3>${index + 1}. ${item.q}</h3>
      ${item.options.map((option, optionIndex) => {
        let choiceClass = "";
        if (picked !== undefined && optionIndex === item.answer) choiceClass = " correct";
        if (picked === optionIndex && picked !== item.answer) choiceClass = " wrong";
        return `<button class="choice${choiceClass}" type="button" data-q="${index}" data-lesson="${lessonKey}" data-option="${optionIndex}">${option}</button>`;
      }).join("")}
      <p class="feedback">${picked === undefined ? "" : item.why}</p>
    </article>`;
}

function renderProjectsView(pack) {
  return `
    <section class="section-head">
      <div>
        <p class="eyebrow">Exploratory work</p>
        <h2>Mini projects for home or class</h2>
      </div>
    </section>
    <section class="project-grid">
      ${pack.projects.map((project) => `
        <article class="project-card">
          <span class="project-type">${project.type}</span>
          <h3>${project.title}</h3>
          <p>${project.body}</p>
        </article>`).join("")}
    </section>`;
}

function bindLessonInteractions() {
  $$(".station-tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.station = button.dataset.station;
      renderLessonContent(getSubject(), getLesson(), true);
    });
  });

  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const picked = materials.find((item) => item.name === chip.dataset.name);
      if (chip.dataset.group === "hammer") state.selectedMaterial = picked;
      if (chip.dataset.group === "sound") state.selectedSound = picked;
      if (chip.dataset.group === "circuit") state.selectedCircuit = picked;
      renderLessonContent(getSubject(), getLesson(), true);
    });
  });

  const hammer = $('[data-action="hammer"]');
  if (hammer) {
    hammer.addEventListener("click", () => {
      const sample = $(".sample");
      if (!sample) return;
      sample.animate(
        [
          { transform: "translateY(-14px) scale(1.02)" },
          { transform: "translateY(0) scale(1)" }
        ],
        { duration: 260, easing: "ease-out" }
      );
    });
  }

  const drop = $('[data-action="drop"]');
  if (drop) {
    drop.addEventListener("click", () => {
      const stage = $("#soundStage");
      if (!stage) return;
      stage.classList.remove("play");
      void stage.offsetWidth;
      stage.classList.add("play");
      playTone(state.selectedSound.sound === "ringing");
    });
  }

  const heat = $('[data-action="heat"]');
  if (heat) {
    heat.addEventListener("click", () => {
      state.heatStarted = true;
      renderLessonContent(getSubject(), getLesson(), true);
    });
  }

  const resetHeat = $('[data-action="resetHeat"]');
  if (resetHeat) {
    resetHeat.addEventListener("click", () => {
      state.heatStarted = false;
      renderLessonContent(getSubject(), getLesson(), true);
    });
  }

  const range = $("#daysRange");
  if (range) {
    range.addEventListener("input", () => {
      state.rustDays = Number(range.value);
      renderLessonContent(getSubject(), getLesson(), true);
    });
  }

  const mg = $('[data-action="oxideMg"]');
  if (mg) {
    mg.addEventListener("click", () => {
      $("#mgCard").classList.add("active");
      $("#sCard").classList.remove("active");
      $("#mgRed").classList.add("to-blue");
      $("#sBlue").classList.remove("to-red");
      $("#oxideLabel").textContent = "Magnesium oxide turns red litmus blue, so its solution is basic.";
    });
  }

  const sulfur = $('[data-action="oxideS"]');
  if (sulfur) {
    sulfur.addEventListener("click", () => {
      $("#sCard").classList.add("active");
      $("#mgCard").classList.remove("active");
      $("#sBlue").classList.add("to-red");
      $("#mgRed").classList.remove("to-blue");
      $("#oxideLabel").textContent = "Sulfur dioxide dissolves in water to form an acidic solution, turning blue litmus red.";
    });
  }

  $$(".choice").forEach((choice) => {
    choice.addEventListener("click", () => {
      state.quizAnswers.set(`${choice.dataset.lesson}-${choice.dataset.q}`, Number(choice.dataset.option));
      saveMap(storageKeys.quiz, state.quizAnswers);
      renderLessonContent(getSubject(), getLesson(), true);
    });
  });

  const reset = $('[data-action="resetQuiz"]');
  if (reset) {
    reset.addEventListener("click", () => {
      const lessonKey = getLessonKey();
      Array.from(state.quizAnswers.keys())
        .filter((key) => key.startsWith(`${lessonKey}-`))
        .forEach((key) => state.quizAnswers.delete(key));
      saveMap(storageKeys.quiz, state.quizAnswers);
      renderLessonContent(getSubject(), getLesson(), true);
    });
  }

  $$(".flashcard-face").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".flashcard");
      const back = card?.querySelector(".flashcard-back");
      if (!card || !back) return;
      const open = card.classList.toggle("open");
      back.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    });
  });

  $$('[data-action="markLearned"]').forEach((button) => {
    button.addEventListener("click", () => {
      const lessonKey = button.dataset.lesson;
      const learned = learnedSet(lessonKey);
      learned.add(button.dataset.card);
      saveLearnedSet(lessonKey, learned);
      renderLessonContent(getSubject(), getLesson(), true);
    });
  });

  const resetRevision = $('[data-action="resetRevision"]');
  if (resetRevision) {
    resetRevision.addEventListener("click", () => {
      saveLearnedSet(resetRevision.dataset.lesson, new Set());
      renderLessonContent(getSubject(), getLesson(), true);
    });
  }

  const printRevision = $('[data-action="printRevision"]');
  if (printRevision) {
    printRevision.addEventListener("click", () => {
      const subject = getSubject();
      const lesson = getLesson(subject);
      printRevisionSheet(getLessonPack(subject, lesson), getLessonKey(subject, lesson), lesson.title);
    });
  }

  $$(".lab-option").forEach((button) => {
    button.addEventListener("click", () => {
      const output = document.getElementById(`labResult-${button.dataset.lab}`);
      if (!output) return;
      output.textContent = button.dataset.result;
      output.classList.add("active");
    });
  });

  const circuitTopic = $("#labCircuitTopic");
  if (circuitTopic) {
    populateCircuitCases();
    circuitTopic.addEventListener("change", populateCircuitCases);
    $("#labCircuitCase")?.addEventListener("change", () => {
      setLabResult("Your result will appear here.", "", "");
      updateCircuitScene();
    });
  }

  const indicatorTopic = $("#labIndicatorTopic");
  if (indicatorTopic) {
    populateIndicatorControls();
    indicatorTopic.addEventListener("change", populateIndicatorControls);
    $("#labIndicator")?.addEventListener("change", () => {
      setLabResult("Your result will appear here.", "", "");
      updateIndicatorScene();
    });
    $("#labSubstance")?.addEventListener("change", () => {
      setLabResult("Your result will appear here.", "", "");
      updateIndicatorScene();
    });
  }

  const metalTopic = $("#labMetalTopic");
  if (metalTopic) {
    populateMetalSamples();
    metalTopic.addEventListener("change", populateMetalSamples);
    $("#labMetalSample")?.addEventListener("change", () => {
      setLabResult("Your result will appear here.", "", "");
      updateMetalScene();
    });
  }

  $$('[data-action="runAnimatedLab"]').forEach((button) => {
    button.addEventListener("click", () => runAnimatedLab(button.dataset.labKey));
  });

  $$('[data-action="resetAnimatedLab"]').forEach((button) => {
    button.addEventListener("click", resetAnimatedLab);
  });

  $$('[data-action="clearLabTable"]').forEach((button) => {
    button.addEventListener("click", () => clearLabTable(button.dataset.labKey));
  });

  $$('[data-action="downloadLabCSV"]').forEach((button) => {
    button.addEventListener("click", () => downloadLabCSV(button.dataset.labKey));
  });
}

function runAnimatedLab(lessonKey) {
  if (lessonKey === "science-2") runIndicatorExperiment();
  if (lessonKey === "science-3") runCircuitExperiment();
  if (lessonKey === "science-4") runMetalsExperiment();
}

function setLabResult(observation, nature, className = "") {
  const observationEl = $("#labObservation");
  const natureEl = $("#labNature");
  if (observationEl) observationEl.textContent = observation;
  if (natureEl) {
    natureEl.textContent = nature;
    natureEl.className = `nature ${className}`;
  }
}

function addLabRow(lessonKey, cells) {
  const tbody = $("#obsTable tbody");
  if (!tbody) return;
  const next = (state.labCounts.get(lessonKey) || 0) + 1;
  state.labCounts.set(lessonKey, next);
  const row = document.createElement("tr");
  row.innerHTML = `<td>${next}</td>${cells.map((cell) => `<td>${cell}</td>`).join("")}`;
  tbody.appendChild(row);
  saveLabRows(lessonKey);
}

function clearLabTable(lessonKey) {
  const tbody = $("#obsTable tbody");
  if (tbody) tbody.innerHTML = "";
  state.labCounts.set(lessonKey, 0);
  const labs = readStorage(storageKeys.labs, {});
  labs[lessonKey] = [];
  writeStorage(storageKeys.labs, labs);
}

function saveLabRows(lessonKey) {
  const table = $("#obsTable");
  if (!table) return;
  const rows = Array.from(table.querySelectorAll("tbody tr")).map((row) =>
    Array.from(row.cells).slice(1).map((cell) => cell.textContent)
  );
  const labs = readStorage(storageKeys.labs, {});
  labs[lessonKey] = rows;
  writeStorage(storageKeys.labs, labs);
}

function restoreLabTable(lessonKey) {
  const tbody = $("#obsTable tbody");
  if (!tbody) return;
  const labs = readStorage(storageKeys.labs, {});
  const rows = labs[lessonKey] || [];
  tbody.innerHTML = rows
    .map((cells, index) => `<tr><td>${index + 1}</td>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");
  state.labCounts.set(lessonKey, rows.length);
}

function printRevisionSheet(pack, lessonKey, lessonTitle) {
  const facts = mustKnowFacts(pack);
  const cards = revisionCards(pack).slice(0, 18);
  const exam = pack.examPractice;
  const printable = window.open("", "_blank");
  if (!printable) return;
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${lessonTitle} Revision Sheet</title>
        <style>
          body { margin: 28px; color: #172024; font-family: Arial, sans-serif; line-height: 1.45; }
          h1 { margin-bottom: 4px; }
          h2 { margin-top: 24px; border-bottom: 2px solid #247a61; padding-bottom: 6px; color: #247a61; }
          li { margin-bottom: 8px; }
          .qa { break-inside: avoid; margin: 0 0 12px; padding: 10px; border: 1px solid #d7e2e7; border-radius: 8px; }
          .q { font-weight: 700; }
          table { width: 100%; border-collapse: collapse; }
          td, th { padding: 8px; border: 1px solid #d7e2e7; text-align: left; }
          @media print { button { display: none; } body { margin: 18mm; } }
        </style>
      </head>
      <body>
        <button onclick="window.print()">Print</button>
        <h1>${lessonTitle}</h1>
        <p>Revision worksheet generated from the interactive lesson.</p>
        <h2>Must-know facts</h2>
        <ol>${facts.map((fact) => `<li>${fact}</li>`).join("")}</ol>
        <h2>Flashcard Q&A</h2>
        ${cards.map((card) => `<div class="qa"><p class="q">${card.front}</p><p>${card.back}</p></div>`).join("")}
        ${exam ? `
          <h2>2-mark practice</h2>
          ${exam.twoMarks.map(([q, a]) => `<div class="qa"><p class="q">${q}</p><p>${a}</p></div>`).join("")}
          <h2>Fill in the blanks</h2>
          <ol>${exam.fillBlanks.map(([q, a]) => `<li>${q} <strong>${a}</strong></li>`).join("")}</ol>
          <h2>Match the following</h2>
          <table><tr><th>Column A</th><th>Column B</th></tr>${exam.matchFollowing.map(([left, right]) => `<tr><td>${left}</td><td>${right}</td></tr>`).join("")}</table>
        ` : ""}
      </body>
    </html>`;
  printable.document.open();
  printable.document.write(html);
  printable.document.close();
}

function downloadLabCSV(lessonKey) {
  const table = $("#obsTable");
  if (!table) return;
  const rows = Array.from(table.querySelectorAll("tr")).map((row) =>
    Array.from(row.cells).map((cell) => `"${cell.textContent.replace(/"/g, '""')}"`).join(",")
  );
  const blob = new Blob([rows.join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${lessonKey}-observations.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function resetAnimatedLab() {
  setLabResult("Your result will appear here.", "", "");
  const liquid = $("#labLiquid");
  if (liquid) {
    liquid.style.height = "30%";
    liquid.style.background = "#dfe8f2";
    liquid.classList.remove("bubble");
  }
  const dropper = $("#labDropper");
  if (dropper) dropper.classList.remove("animate");
  const bulb = $("#labBulb");
  if (bulb) {
    bulb.textContent = "OFF";
    bulb.classList.remove("on");
  }
  const labSwitch = $("#labSwitch");
  if (labSwitch) {
    labSwitch.textContent = "OFF";
    labSwitch.classList.remove("on");
  }
  const sample = $("#metalSample");
  const effect = $("#metalEffect");
  const hammer = $("#metalHammer");
  if (sample) {
    sample.textContent = "Sample";
    sample.className = "metal-sample";
  }
  if (effect) {
    effect.textContent = "";
    effect.className = "metal-effect";
  }
  if (hammer) hammer.classList.remove("strike");
  const special = $("#labSpecialEffect");
  if (special) {
    special.textContent = "";
    special.className = "lab-special-effect";
  }
  updateIndicatorScene();
  updateCircuitScene();
  updateMetalScene();
}

function playTone(ringing) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (ringing ? 0.7 : 0.2));

  const osc = ctx.createOscillator();
  osc.type = ringing ? "sine" : "triangle";
  osc.frequency.setValueAtTime(ringing ? 880 : 130, ctx.currentTime);
  if (ringing) osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.68);
  osc.connect(gain);
  osc.start();
  osc.stop(ctx.currentTime + (ringing ? 0.72 : 0.22));
}

init();
