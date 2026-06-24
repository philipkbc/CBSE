// Science Chapter 3 experiment lab logic and animations.
// Loaded before app.js so shared rendering can call these chapter-specific functions.

function renderCircuitLabConsole(pack) {
  const topics = ["Torch switch", "Cell terminals", "Battery order", "Incandescent lamp", "Complete circuit", "LED polarity", "Switch action", "Circuit symbols", "Conductor tester", "Fault finder", "Series lamps", "Power cut planner"];
  return renderAnimatedLabShell({
    lessonKey: "science-3",
    title: "Electric Circuits Animated Lab",
    intro: pack.labIntro,
    materials: ["Electric cell", "Battery", "Lamp", "LED", "Switch", "Wires", "Metal key", "Rubber eraser", "Plastic scale", "Aluminium foil"],
    steps: [
      "Select a circuit topic.",
      "Choose a setup or object.",
      "Run the circuit.",
      "Observe glow or no glow.",
      "Read the reason.",
      "Record the conclusion."
    ],
    controls: `
      <label>Circuit Topic
        <select id="labCircuitTopic">${topics.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>
      <label>Setup / Object
        <select id="labCircuitCase"></select>
      </label>`,
    actionLabel: "Run Circuit",
    stage: `
      <div id="circuitStage" class="topic-stage circuit-topic-stage"></div>`,
    guide: `
      <div class="guide-grid">
        <div class="base">Closed circuit: current flows and lamp glows</div>
        <div class="acid">Open circuit: gap stops current</div>
        <div class="neutral">LED: correct polarity is needed</div>
      </div>`,
    columns: ["Topic", "Setup", "Observation", "Conclusion"]
  });
}


function updateCircuitScene(details = {}) {
  const stage = $("#circuitStage");
  if (!stage) return;
  const topic = $("#labCircuitTopic")?.value || "Torch switch";
  const caseLabel = $("#labCircuitCase")?.value || "";
  stage.innerHTML = circuitSceneHTML(topic, caseLabel, details);
}

function circuitSceneHTML(topic, caseLabel, details = {}) {
  const active = details.phase === "run" ? " active" : "";
  const on = details.glows ? " on" : "";
  const off = details.phase === "run" && !details.glows ? " off" : "";
  const label = caseLabel || "Choose setup";
  if (topic === "Torch switch") {
    return `<div class="scene-title">Torch switch model</div><div class="torch-scene${active}${on}${off}"><div class="torch-body"><span>${details.glows ? "ON" : "OFF"}</span></div><div class="torch-slider"></div><div class="torch-beam"></div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Cell terminals" || topic === "Battery order") {
    return `<div class="scene-title">${topic}</div><div class="battery-scene${active}${on}${off}"><div class="cell positive">+</div><div class="cell negative">-</div><div class="cell ${/reversed|positives/i.test(label) ? "wrong" : "positive"}">+</div><div class="terminal-leads"></div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Incandescent lamp") {
    return `<div class="scene-title">Incandescent lamp</div><div class="lamp-scene${active}${on}${off}"><div class="glass-bulb"><span class="filament ${details.glows ? "hot" : "broken"}"></span></div><div class="lamp-base"></div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "LED polarity") {
    return `<div class="scene-title">LED polarity</div><div class="led-scene${active}${on}${off}"><div class="led-diode">LED</div><div class="long-leg">+</div><div class="short-leg">-</div><div class="battery-mini"></div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Switch action") {
    return `<div class="scene-title">Safety-pin switch</div><div class="switch-scene${active}${on}${off}"><div class="drawing-pin left"></div><div class="drawing-pin right"></div><div class="safety-pin"></div><div class="mini-bulb">${details.glows ? "ON" : "OFF"}</div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Circuit symbols") {
    return `<div class="scene-title">Symbol reader</div><div class="symbol-scene${active}${on}${off}"><div class="symbol-cell"><span></span><b></b></div><div class="symbol-switch"></div><div class="symbol-lamp"></div><div class="symbol-led"></div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Conductor tester") {
    return `<div class="scene-title">Conductor tester</div><div class="tester-scene${active}${on}${off}"><div class="clip left"></div><div class="test-object">${label}</div><div class="clip right"></div><div class="test-bulb">${details.glows ? "ON" : "OFF"}</div></div><p class="scene-caption">The object is placed between tester clips.</p>`;
  }
  if (topic === "Fault finder") {
    return `<div class="scene-title">Fault finder bench</div><div class="fault-scene${active}${on}${off}"><div class="fault-cell"></div><div class="fault-wire"></div><div class="fault-lamp">${details.glows ? "Fixed" : "Fault"}</div><div class="tool-label">${label}</div></div><p class="scene-caption">Repair one part and check whether the circuit closes.</p>`;
  }
  if (topic === "Series lamps") {
    return `<div class="scene-title">Series lamp circuit</div><div class="series-scene${active}${on}${off}"><div class="series-wire"></div><div class="series-bulb b1">${details.glows ? "ON" : "OFF"}</div><div class="series-bulb b2">${details.glows ? "ON" : "OFF"}</div></div><p class="scene-caption">${label}</p>`;
  }
  if (topic === "Power cut planner") {
    return `<div class="scene-title">Power-cut planner</div><div class="power-scene${active}${on}${off}"><div class="device-card torch">Torch</div><div class="device-card phone">Phone</div><div class="device-card solar">Solar</div><div class="device-card socket">Socket</div></div><p class="scene-caption">${label}</p>`;
  }
  return `<div class="scene-title">Complete circuit</div><div class="complete-circuit-scene${active}${on}${off}"><div class="cell-pack"><span>+</span><span>-</span></div><div class="wire-path"></div><div class="lab-bulb${on}">${details.glows ? "ON" : "OFF"}</div><div class="lab-switch${on}">${details.glows ? "ON" : "OFF"}</div></div><p class="scene-caption">${label}</p>`;
}


function circuitCases() {
  return {
    "Torch switch": [
      ["Switch slider ON", true, "Torch lamp glows", "The switch completes the circuit inside the torch."],
      ["Switch slider OFF", false, "Torch lamp does not glow", "The switch creates a gap in the circuit."],
      ["Loose torch spring", false, "Lamp flickers or stays off", "Loose contact breaks the path."],
      ["Cells reversed wrongly", false, "Lamp does not glow", "The battery arrangement is not correct."]
    ],
    "Cell terminals": [
      ["Metal cap connected as positive", true, "Circuit works", "The protruding cap is the positive terminal."],
      ["Flat disc connected as negative", true, "Circuit works", "The flat metal disc is the negative terminal."],
      ["Only one terminal connected", false, "No glow", "Both cell terminals are needed."],
      ["Plastic touching terminal", false, "No glow", "Insulator prevents current flow."]
    ],
    "Battery order": [
      ["Positive of one cell to negative of next", true, "Battery works", "Cells are connected in series correctly."],
      ["Two positives touching", false, "Circuit fails", "Cell order is wrong for a battery in this setup."],
      ["One cell reversed", false, "Lamp does not glow properly", "The cells oppose each other."],
      ["Four cells in correct series", true, "More energy is available", "Correct series connection makes a battery."]
    ],
    "Incandescent lamp": [
      ["Filament intact", true, "Lamp glows", "Current heats the filament."],
      ["Filament broken", false, "Lamp is fused", "A broken filament stops current."],
      ["Metal tip not connected", false, "Lamp does not glow", "Both lamp terminals must connect."],
      ["Metal case and tip connected", true, "Lamp glows", "Current passes through the filament path."]
    ],
    "Complete circuit": [
      ["Closed path: both lamp terminals connected", true, "Lamp glows", "Complete path allows current through the lamp."],
      ["Open path: one wire loose", false, "Lamp does not glow", "A gap breaks the circuit."],
      ["Insulation not removed", false, "Lamp does not glow", "Plastic insulation blocks metal contact."],
      ["Fused lamp filament", false, "Lamp does not glow", "Broken filament stops current."]
    ],
    "LED polarity": [
      ["Long LED wire to battery positive", true, "LED glows", "LED is connected in the correct direction."],
      ["Long LED wire to battery negative", false, "LED does not glow", "LED allows current in one direction only."],
      ["Only one cell for a two-cell LED setup", false, "LED may not glow", "Insufficient energy for this LED setup."],
      ["Loose LED terminal", false, "LED does not glow", "The circuit is incomplete."]
    ],
    "Switch action": [
      ["Safety pin touches both drawing pins", true, "Lamp glows", "Switch is ON and circuit is closed."],
      ["Safety pin touches one drawing pin only", false, "Lamp does not glow", "Switch is OFF and circuit is open."],
      ["Switch placed before lamp and closed", true, "Lamp glows", "A switch works anywhere in a series circuit."],
      ["Air gap left in switch", false, "Lamp does not glow", "Current cannot cross the gap."]
    ],
    "Circuit symbols": [
      ["Long cell line marked positive", true, "Correct symbol reading", "The long line in a cell symbol represents positive."],
      ["Short cell line marked negative", true, "Correct symbol reading", "The short line represents negative."],
      ["LED triangle direction followed", true, "LED glows", "LED symbol direction shows allowed current direction."],
      ["Switch symbol left open", false, "Circuit open", "Open switch symbol means no current."]
    ],
    "Conductor tester": [
      ["Metal key", true, "Lamp glows", "Metal is a conductor."],
      ["Aluminium foil", true, "Lamp glows", "Aluminium conducts electricity."],
      ["Rubber eraser", false, "Lamp does not glow", "Rubber is an insulator."],
      ["Plastic scale", false, "Lamp does not glow", "Plastic is an insulator."]
    ],
    "Fault finder": [
      ["Replace exhausted cell", true, "Lamp glows after replacement", "The cell was the fault."],
      ["Tighten loose wire", true, "Lamp glows after tightening", "Loose connection broke the circuit."],
      ["Do not remove insulation", false, "Lamp remains off", "Insulation still prevents contact."],
      ["Use fused lamp", false, "Lamp remains off", "Broken filament cannot carry current."]
    ],
    "Series lamps": [
      ["Both lamp filaments intact", true, "Both lamps glow", "The series path is complete."],
      ["One filament broken", false, "Both lamps go off", "A break anywhere in series stops current."],
      ["One lamp loose", false, "Both lamps go off", "Loose connection opens the path."],
      ["Both switches ON", true, "Lamps glow according to path", "Closed switches complete the circuit."]
    ],
    "Power cut planner": [
      ["Torch with working cells", true, "Light is available", "Battery devices help during power cuts."],
      ["Mobile battery discharged", false, "Device cannot be used", "Stored electrical energy is needed."],
      ["Solar panel in sunlight", true, "Toy fan can run", "Solar panel supplies electrical energy."],
      ["Wall socket during outage", false, "No supply", "Mains electricity is disrupted."]
    ]
  };
}

function populateCircuitCases() {
  const topic = $("#labCircuitTopic")?.value;
  const select = $("#labCircuitCase");
  if (!topic || !select) return;
  select.innerHTML = circuitCases()[topic].map(([label]) => `<option>${label}</option>`).join("");
  setLabResult("Your result will appear here.", "", "");
  updateCircuitScene();
}


function runCircuitExperiment() {
  const topic = $("#labCircuitTopic").value;
  const caseLabel = $("#labCircuitCase").value;
  const match = circuitCases()[topic].find(([label]) => label === caseLabel);
  if (!match) return;
  const [, glows, observation, conclusion] = match;
  updateCircuitScene({ phase: "run", glows, observation, conclusion });
  const bulb = $("#labBulb");
  const labSwitch = $("#labSwitch");
  if (bulb) {
    bulb.textContent = glows ? "ON" : "OFF";
    bulb.classList.toggle("on", glows);
  }
  if (labSwitch) {
    labSwitch.textContent = glows ? "ON" : "OFF";
    labSwitch.classList.toggle("on", glows);
  }
  setLabResult(`${observation}. ${conclusion}`, glows ? "CURRENT FLOWS" : "NO CURRENT", glows ? "base" : "acid");
  addLabRow("science-3", [topic, caseLabel, observation, conclusion]);
}

