// Science Chapter 4 experiment lab logic and animations.
// Loaded before app.js so shared rendering can call these chapter-specific functions.

function renderMetalsLabConsole(pack) {
  const topics = ["Malleability", "Ductility", "Sonority", "Heat conduction", "Electric conduction", "Rusting", "Oxide nature", "Sodium storage", "Corrosion prevention", "Everyday uses", "Metal vs non-metal sort"];
  const samples = ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Wood", "Magnesium", "Sodium note", "Silver", "Gold", "Oxygen", "Nitrogen", "Chlorine", "Iodine", "Zinc coating"];
  return renderAnimatedLabShell({
    lessonKey: "science-4",
    title: "Metals and Non-metals Animated Lab",
    intro: pack.labIntro,
    materials: ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Wood", "Metal spoon", "Wooden spoon", "Magnesium ribbon", "Litmus paper"],
    steps: [
      "Choose the property or reaction.",
      "Choose a sample.",
      "Run the virtual test.",
      "Watch the animation.",
      "Read the property result.",
      "Record the conclusion."
    ],
    controls: `
      <label>Experiment Topic
        <select id="labMetalTopic">${topics.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>
      <label>Sample
        <select id="labMetalSample">${samples.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>`,
    actionLabel: "Run Test",
    stage: `
      <div id="metalStage" class="topic-stage metal-topic-stage"></div>`,
    guide: `
      <div class="guide-grid">
        <div class="base">Metals: lustrous, malleable, ductile, sonorous, conductors</div>
        <div class="acid">Non-metals: often dull, brittle, poor conductors</div>
        <div class="neutral">Rusting needs both air and water</div>
      </div>`,
    columns: ["Topic", "Sample", "Observation", "Conclusion"]
  });
}


function updateMetalScene(result = null) {
  const stage = $("#metalStage");
  if (!stage) return;
  const topic = $("#labMetalTopic")?.value || "Malleability";
  const sample = $("#labMetalSample")?.value || "";
  stage.innerHTML = metalSceneHTML(topic, sample, result);
}

function metalSceneHTML(topic, sample, result = null) {
  const active = result ? " active" : "";
  const className = result?.className || "";
  const effect = result?.effect || "Ready";
  if (topic === "Malleability") {
    return `<div class="scene-title">Hammering test</div><div class="hammer-scene${active}"><div class="metal-hammer ${active ? "strike" : ""}">HAMMER</div><div class="metal-sample ${className}">${sample || "Sample"}</div><div class="anvil"></div></div><p class="scene-caption">${result ? effect : "Hammer the sample and see whether it flattens or breaks."}</p>`;
  }
  if (topic === "Ductility") {
    return `<div class="scene-title">Wire drawing test</div><div class="ductility-scene${active}"><div class="draw-plate"></div><div class="metal-sample ${className}">${sample || "Sample"}</div><div class="pulled-wire"></div></div><p class="scene-caption">${result ? effect : "Pull the material through a draw plate."}</p>`;
  }
  if (topic === "Sonority") {
    return `<div class="scene-title">Sound test</div><div class="sonority-scene${active} ${className}"><div class="sound-object">${sample || "Object"}</div><div class="sound-stick"></div><div class="sound-waves"><span></span><span></span><span></span></div></div><p class="scene-caption">${result ? effect : "Strike the object and listen for ringing or dull sound."}</p>`;
  }
  if (topic === "Heat conduction") {
    return `<div class="scene-title">Heat conduction</div><div class="heat-scene${active} ${className}"><div class="hot-water">Hot water</div><div class="spoon ${className}">${sample || "Spoon"}</div><div class="heat-front"></div></div><p class="scene-caption">${result ? effect : "Place the object in hot water and watch heat travel."}</p>`;
  }
  if (topic === "Electric conduction") {
    return `<div class="scene-title">Electric tester</div><div class="tester-scene metal-test${active} ${className}"><div class="clip left"></div><div class="test-object">${sample || "Sample"}</div><div class="clip right"></div><div class="test-bulb ${result?.natureClass === "base" ? "on" : ""}">${result?.natureClass === "base" ? "ON" : "OFF"}</div></div><p class="scene-caption">${result ? effect : "Insert the sample between the clips."}</p>`;
  }
  if (topic === "Rusting") {
    return `<div class="scene-title">Rust condition jars</div><div class="rust-jar-scene${active} ${className}"><div class="bottle"><strong>Dry</strong><div class="nail"></div><div class="silica"></div></div><div class="bottle"><strong>Boiled water + oil</strong><div class="nail"></div><div class="water"></div><div class="oil"></div></div><div class="bottle ${className === "rust" ? "rusted" : ""}"><strong>${sample || "Moist air"}</strong><div class="nail"></div><div class="water half"></div></div></div><p class="scene-caption">${result ? effect : "Compare air, water, and protection."}</p>`;
  }
  if (topic === "Oxide nature") {
    return `<div class="scene-title">Oxide and litmus test</div><div class="oxide-topic-scene${active} ${result?.natureClass || ""}"><div class="burner-flame"></div><div class="oxide-sample">${sample || "Sample"}</div><div class="solution-cup"><span>${result?.nature || "Test solution"}</span></div><div class="litmus-pair"><span class="strip red"></span><span class="strip blue"></span></div></div><p class="scene-caption">${result ? effect : "Burn carefully, dissolve oxide, then test with litmus."}</p>`;
  }
  if (topic === "Sodium storage") {
    return `<div class="scene-title">Sodium storage</div><div class="sodium-scene${active} ${className}"><div class="storage-jar"><span>${sample || "Sodium"}</span></div><div class="kerosene-layer"></div><div class="reaction-alert">${result ? effect : "Keep away from air and water"}</div></div><p class="scene-caption">${result ? result.observation : "Sodium must be stored under kerosene."}</p>`;
  }
  if (topic === "Corrosion prevention") {
    return `<div class="scene-title">Corrosion protection</div><div class="corrosion-scene${active} ${className}"><div class="iron-gate"></div><div class="coat-brush"></div><div class="rain-cloud"></div><div class="rust-patch"></div></div><p class="scene-caption">${result ? effect : "Add a protective layer before rain reaches iron."}</p>`;
  }
  if (topic === "Everyday uses") {
    return `<div class="scene-title">Properties decide uses</div><div class="uses-scene${active} ${className}"><div class="use-card main-use">${sample || "Use"}</div><div class="use-prop">${result?.nature || "Property"}</div><div class="use-arrow"></div></div><p class="scene-caption">${result ? result.conclusion : "Choose an item to connect property with use."}</p>`;
  }
  return `<div class="scene-title">Sort materials</div><div class="sort-scene${active} ${className}"><div class="sort-item">${sample || "Sample"}</div><div class="sort-bin metal-bin">Metals</div><div class="sort-bin nonmetal-bin">Non-metals</div></div><p class="scene-caption">${result ? effect : "Drag mentally: which group does the sample belong to?"}</p>`;
}


function metalSampleOptions() {
  return {
    "Malleability": ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Wood", "Gold"],
    "Ductility": ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Gold"],
    "Sonority": ["Metal spoon", "Coin", "School bell", "Coal", "Wood", "Sulfur"],
    "Heat conduction": ["Metal spoon", "Wooden spoon", "Copper vessel", "Plastic handle", "Iron pan"],
    "Electric conduction": ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Wood", "Rubber", "Nylon rope"],
    "Rusting": ["Dry air nail", "Boiled water nail", "Moist air nail", "Painted iron", "Oiled iron"],
    "Oxide nature": ["Magnesium", "Sulfur", "Carbon", "Copper oxide note"],
    "Sodium storage": ["Sodium in kerosene", "Sodium in water", "Sodium in moist air"],
    "Corrosion prevention": ["Painted iron", "Oiled iron", "Greased iron", "Zinc coating", "Bare iron in rain"],
    "Everyday uses": ["Aluminium foil", "Copper wire", "Steel bridge rope", "Oxygen", "Nitrogen", "Chlorine", "Iodine"],
    "Metal vs non-metal sort": ["Copper", "Aluminium", "Iron nail", "Sulfur", "Coal", "Oxygen", "Nitrogen", "Wood", "Plastic"]
  };
}

function populateMetalSamples() {
  const topic = $("#labMetalTopic")?.value;
  const select = $("#labMetalSample");
  if (!topic || !select) return;
  select.innerHTML = metalSampleOptions()[topic].map((item) => `<option>${item}</option>`).join("");
  resetAnimatedLab();
}


function runMetalsExperiment() {
  const topic = $("#labMetalTopic").value;
  const sample = $("#labMetalSample").value;
  const result = metalObservation(topic, sample);
  updateMetalScene(result);
  const sampleEl = $("#metalSample");
  const effectEl = $("#metalEffect");
  const hammer = $("#metalHammer");
  if (hammer) {
    hammer.classList.remove("strike");
    void hammer.offsetWidth;
    hammer.classList.add("strike");
  }
  if (sampleEl) {
    sampleEl.textContent = sample;
    sampleEl.className = `metal-sample ${result.className}`;
  }
  if (effectEl) {
    effectEl.textContent = result.effect;
    effectEl.className = `metal-effect ${result.className}`;
  }
  if (topic === "Sonority") playTone(result.nature === "SONOROUS");
  setLabResult(`${sample}: ${result.observation}`, result.nature, result.natureClass);
  addLabRow("science-4", [topic, sample, result.observation, result.conclusion]);
}

function metalObservation(topic, sample) {
  const metals = ["Copper", "Aluminium", "Iron nail", "Magnesium", "Sodium note", "Gold", "Silver", "Metal spoon", "Coin", "School bell", "Copper vessel", "Iron pan", "Aluminium foil", "Copper wire", "Steel bridge rope"];
  const nonMetals = ["Sulfur", "Coal", "Oxygen", "Nitrogen", "Chlorine", "Iodine", "Carbon"];
  const isMetal = metals.includes(sample);
  const isNonMetal = nonMetals.includes(sample);
  if (topic === "Malleability") {
    if (isMetal) return { observation: "It flattens on hammering.", conclusion: "Metal is malleable.", effect: "FLATTENS", className: "flattened", nature: "MALLEABLE", natureClass: "base" };
    if (isNonMetal) return { observation: "It breaks into pieces.", conclusion: "Non-metal is brittle.", effect: "BREAKS", className: "broken", nature: "BRITTLE", natureClass: "acid" };
    return { observation: "It neither forms a sheet nor breaks like sulfur.", conclusion: "Wood is not classified as a metal/non-metal element.", effect: "UNCHANGED", className: "wooden", nature: "POOR TEST", natureClass: "neutral" };
  }
  if (topic === "Ductility") {
    return isMetal
      ? { observation: "It can be drawn into wire.", conclusion: "Metals are generally ductile.", effect: "WIRE", className: "wire", nature: "DUCTILE", natureClass: "base" }
      : { observation: "It cannot be drawn into wire.", conclusion: "Non-metals/materials are generally not ductile.", effect: "NO WIRE", className: "broken", nature: "NOT DUCTILE", natureClass: "acid" };
  }
  if (topic === "Sonority") {
    return isMetal
      ? { observation: "It gives a ringing sound.", conclusion: "Metals are sonorous.", effect: "RING", className: "ring", nature: "SONOROUS", natureClass: "base" }
      : { observation: "It gives a dull sound.", conclusion: "Non-metals and wood are not sonorous.", effect: "DULL", className: "wooden", nature: "DULL SOUND", natureClass: "neutral" };
  }
  if (topic === "Heat conduction") {
    return isMetal
      ? { observation: "Heat travels quickly through it.", conclusion: "Metals are good conductors of heat.", effect: "HOT", className: "hot", nature: "CONDUCTOR", natureClass: "base" }
      : { observation: "Heat travels poorly.", conclusion: "Non-metals/materials like wood are poor heat conductors.", effect: "COOL", className: "wooden", nature: "POOR CONDUCTOR", natureClass: "neutral" };
  }
  if (topic === "Electric conduction") {
    return isMetal
      ? { observation: "Tester bulb glows.", conclusion: "Metals conduct electricity.", effect: "BULB ON", className: "glow", nature: "CONDUCTOR", natureClass: "base" }
      : { observation: "Tester bulb does not glow.", conclusion: "This sample is a poor conductor.", effect: "BULB OFF", className: "broken", nature: "INSULATOR", natureClass: "acid" };
  }
  if (topic === "Rusting") {
    const rustMap = {
      "Dry air nail": ["No rust appears.", "Water is absent, so rusting does not happen.", "NO RUST", "glow", "SAFE", "base"],
      "Boiled water nail": ["No rust appears when air is excluded by oil.", "Air and oxygen are absent, so rusting does not happen.", "NO RUST", "glow", "SAFE", "base"],
      "Moist air nail": ["Brown rust forms.", "Both air and water are present.", "RUST", "rust", "CORROSION", "acid"],
      "Painted iron": ["Rusting is reduced.", "Paint blocks contact with air and water.", "PROTECTED", "glow", "PROTECTED", "base"],
      "Oiled iron": ["Rusting is reduced.", "Oil blocks moisture and air.", "PROTECTED", "glow", "PROTECTED", "base"]
    };
    const item = rustMap[sample] || ["This test is mainly for iron.", "Different metals corrode differently.", "COMPARE", "wooden", "SPECIAL CASE", "neutral"];
    return { observation: item[0], conclusion: item[1], effect: item[2], className: item[3], nature: item[4], natureClass: item[5] };
  }
  if (topic === "Oxide nature") {
    if (sample === "Magnesium") return { observation: "Burning forms magnesium oxide; solution is basic.", conclusion: "Metal oxides are generally basic.", effect: "BASIC OXIDE", className: "glow", nature: "BASIC", natureClass: "base" };
    if (sample === "Sulfur") return { observation: "Burning forms sulfur dioxide; solution is acidic.", conclusion: "Non-metal oxides are generally acidic.", effect: "ACIDIC OXIDE", className: "hot", nature: "ACIDIC", natureClass: "acid" };
    if (sample === "Carbon") return { observation: "Carbon forms carbon dioxide on burning.", conclusion: "Carbon dioxide forms an acidic solution in water.", effect: "ACIDIC OXIDE", className: "hot", nature: "ACIDIC", natureClass: "acid" };
    if (sample === "Copper oxide note") return { observation: "Copper oxide is a metal oxide.", conclusion: "Metal oxides are generally basic.", effect: "BASIC OXIDE", className: "glow", nature: "BASIC", natureClass: "base" };
    return { observation: "Choose magnesium, sulfur, or carbon for the clearest oxide test.", conclusion: "Metal and non-metal oxides show different nature.", effect: "TRY Mg/S/C", className: "wooden", nature: "COMPARE", natureClass: "neutral" };
  }
  if (topic === "Sodium storage") {
    if (sample === "Sodium in kerosene") return { observation: "Sodium remains protected.", conclusion: "Kerosene prevents contact with air and moisture.", effect: "SAFE STORAGE", className: "glow", nature: "PROTECTED", natureClass: "base" };
    if (sample === "Sodium in water") return { observation: "Vigorous reaction occurs.", conclusion: "Sodium reacts strongly with water and releases heat.", effect: "DANGER", className: "hot", nature: "REACTIVE", natureClass: "acid" };
    return { observation: "Sodium reacts with moisture in air.", conclusion: "It must not be left exposed.", effect: "REACTIVE", className: "hot", nature: "REACTIVE", natureClass: "acid" };
  }
  if (topic === "Corrosion prevention") {
    const protectedItems = ["Painted iron", "Oiled iron", "Greased iron", "Zinc coating"];
    if (protectedItems.includes(sample)) return { observation: "The iron surface is protected.", conclusion: "A protective layer blocks air and water.", effect: "PROTECTED", className: "glow", nature: "PREVENTED", natureClass: "base" };
    return { observation: "Rust forms on bare iron in rain.", conclusion: "Moist air causes corrosion.", effect: "RUST", className: "rust", nature: "CORRODES", natureClass: "acid" };
  }
  if (topic === "Everyday uses") {
    const uses = {
      "Aluminium foil": ["Thin foldable sheets wrap food.", "Aluminium is malleable.", "FOIL", "flattened", "MALLEABLE", "base"],
      "Copper wire": ["Used in electrical wiring.", "Copper is ductile and conducts electricity.", "WIRE", "wire", "CONDUCTOR", "base"],
      "Steel bridge rope": ["Supports heavy loads.", "Steel wire ropes are strong.", "STRONG", "wire", "ALLOY USE", "base"],
      "Oxygen": ["Needed for respiration.", "Oxygen is an essential non-metal.", "LIFE", "glow", "NON-METAL", "neutral"],
      "Nitrogen": ["Used in fertilisers.", "Nitrogen supports plant growth through nutrients.", "PLANTS", "glow", "NON-METAL", "neutral"],
      "Chlorine": ["Used in water purification.", "Chlorine is a useful non-metal.", "WATER SAFE", "glow", "NON-METAL", "neutral"],
      "Iodine": ["Used as an antiseptic.", "Iodine solution is applied on wounds.", "ANTISEPTIC", "glow", "NON-METAL", "neutral"]
    };
    const item = uses[sample] || ["This is an everyday use.", "Properties decide uses.", "USE", "glow", "APPLICATION", "neutral"];
    return { observation: item[0], conclusion: item[1], effect: item[2], className: item[3], nature: item[4], natureClass: item[5] };
  }
  if (topic === "Metal vs non-metal sort") {
    if (isMetal) return { observation: "Shows metal-like behaviour.", conclusion: "It belongs with metals.", effect: "METAL", className: "glow", nature: "METAL", natureClass: "base" };
    if (isNonMetal) return { observation: "Shows non-metal identity.", conclusion: "It belongs with non-metals.", effect: "NON-METAL", className: "broken", nature: "NON-METAL", natureClass: "acid" };
    return { observation: "This is a material, not an element in the metal/non-metal list.", conclusion: "Wood and plastic are not classified as metal/non-metal elements.", effect: "MATERIAL", className: "wooden", nature: "MATERIAL", natureClass: "neutral" };
  }
  return { observation: "Select a topic and sample.", conclusion: "Run a test.", effect: "TEST", className: "", nature: "OBSERVE", natureClass: "neutral" };
}

