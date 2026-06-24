// Science Chapter 2 experiment lab logic and animations.
// Loaded before app.js so shared rendering can call these chapter-specific functions.

function renderIndicatorLabConsole(pack) {
  const experimentTypes = ["Litmus test", "Natural indicator colour", "Turmeric paper", "Olfactory indicator", "Neutralisation", "Secret message", "Soil treatment", "Eggshell reaction"];
  const indicators = ["Beetroot", "Purple Cabbage", "Turmeric", "Red Rose Extract", "Red Hibiscus", "Litmus"];
  const substances = ["Lemon juice", "Soap solution", "Amla juice", "Tamarind water", "Vinegar", "Baking soda solution", "Lime water", "Sugar solution", "Salt solution", "Tap water", "Washing powder solution"];
  return renderAnimatedLabShell({
    lessonKey: "science-2",
    title: "Natural Indicators Animated Lab",
    intro: pack.labIntro,
    materials: [...indicators, ...substances],
    steps: [
      "Prepare or select an indicator.",
      "Choose a test substance.",
      "Add a few drops of indicator.",
      "Watch the colour change.",
      "Record the observation.",
      "Classify as acidic, basic, or neutral."
    ],
    controls: `
      <label>Experiment Type
        <select id="labIndicatorTopic">${experimentTypes.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>
      <label>Natural Indicator
        <select id="labIndicator">${indicators.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>
      <label>Test Substance
        <select id="labSubstance">${substances.map((item) => `<option>${item}</option>`).join("")}</select>
      </label>`,
    actionLabel: "Add Indicator",
    stage: `
      <div id="indicatorStage" class="topic-stage indicator-topic-stage"></div>`,
    guide: `
      <div class="guide-grid">
        <div class="acid">Acidic: blue litmus to red; rose red/pink</div>
        <div class="neutral">Neutral: little or no colour change</div>
        <div class="base">Basic: red litmus to blue; turmeric reddish brown</div>
      </div>`,
    columns: ["Indicator", "Substance", "Colour Change", "Nature"]
  });
}


function updateIndicatorScene(details = {}) {
  const stage = $("#indicatorStage");
  if (!stage) return;
  const topic = $("#labIndicatorTopic")?.value || "Litmus test";
  const indicator = $("#labIndicator")?.value || "";
  const substance = $("#labSubstance")?.value || "";
  stage.innerHTML = indicatorSceneHTML(topic, indicator, substance, details);
}

function indicatorSceneHTML(topic, indicator, substance, details = {}) {
  const active = details.phase === "run" ? " active" : "";
  const nature = details.className || "neutral";
  const color = details.color || "#dfe8f2";
  const effect = details.effect || "Ready";
  const resultText = active ? effect : "Ready";
  if (topic === "Litmus test") {
    return `
      <div class="scene-title">Litmus strip test</div>
      <div class="litmus-bench ${nature}${active}">
        <div class="sample-bottle lively-bottle" style="--liquid:${color}">
          <span>${substance || "Sample"}</span>
          <i></i><i></i><i></i>
        </div>
        <div class="glass-rod"></div>
        <div class="strip-rack">
          <div class="litmus-strip red ${nature === "base" ? "to-blue" : ""}"><span>Red litmus</span></div>
          <div class="litmus-strip blue ${nature === "acid" ? "to-red" : ""}"><span>Blue litmus</span></div>
        </div>
        <div class="drop-motion">drops</div>
        <div class="drop-rain"><span></span><span></span><span></span><span></span></div>
        <div class="result-badge ${nature}">${resultText}</div>
      </div>
      <p class="scene-caption">${active ? effect : "Red and blue litmus strips are ready for the chosen sample."}</p>`;
  }
  if (topic === "Natural indicator colour" || topic === "Turmeric paper") {
    const paperClass = topic === "Turmeric paper" ? " turmeric-paper" : "";
    return `
      <div class="scene-title">${topic}</div>
      <div class="indicator-bench${paperClass}${active}" style="--liquid:${color}">
        <div class="mortar"><span>${indicator || "Indicator"}</span><b></b></div>
        <div class="reagent-bottle"><span>${substance || "Sample"}</span></div>
        <div class="animated-dropper">Drop</div>
        <div class="drop-rain tube-rain"><span></span><span></span><span></span></div>
        <div class="lab-tube small-tube">
          <div class="lab-liquid swirling" style="background:${color};height:${active ? "74%" : "28%"}"></div>
          <div class="tube-shine"></div>
        </div>
        <div class="indicator-paper ${nature}">${topic === "Turmeric paper" ? "Turmeric paper" : substance || "Sample"}</div>
        <div class="colour-burst"><span></span><span></span><span></span><span></span></div>
      </div>
      <p class="scene-caption">${active ? effect : "Indicator and sample are placed on the bench."}</p>`;
  }
  if (topic === "Olfactory indicator") {
    return `
      <div class="scene-title">Olfactory indicator</div>
      <div class="smell-bench ${nature}${active}">
        <div class="onion-strip">Onion strip</div>
        <div class="sample-bottle lively-bottle" style="--liquid:${nature === "base" ? "#45b36b" : "#ef476f"}"><span>${substance || "Sample"}</span><i></i><i></i></div>
        <div class="dip-arrow"></div>
        <div class="nose">smell</div>
        <div class="scent-waves"><span></span><span></span><span></span></div>
        <div class="smell-meter"><b></b></div>
        <div class="result-badge ${nature}">${resultText}</div>
      </div>
      <p class="scene-caption">${active ? effect : "The onion strip is dipped, then the smell is checked."}</p>`;
  }
  if (topic === "Neutralisation") {
    return `
      <div class="scene-title">Neutralisation mixer</div>
      <div class="neutral-bench ${nature}${active}">
        <div class="beaker acid-cup">Acid</div>
        <div class="beaker base-cup">Base</div>
        <div class="pour-stream acid-stream"></div>
        <div class="pour-stream base-stream"></div>
        <div class="conical-flask" style="--liquid:${color}"><span>${active ? effect : "Mix"}</span></div>
        <div class="heat-lines"><span></span><span></span><span></span></div>
        <div class="thermometer"><b></b></div>
        <div class="mix-swirl"></div>
      </div>
      <p class="scene-caption">${substance || "Add acid and base slowly."}</p>`;
  }
  if (topic === "Secret message") {
    return `
      <div class="scene-title">Secret message reveal</div>
      <div class="message-bench ${nature}${active}">
        <div class="spray-bottle">${indicator || "Indicator"}</div>
        <div class="spray-mist"><span></span><span></span><span></span><span></span></div>
        <div class="secret-paper"><span>SCIENCE</span><b>ACID BASE</b></div>
        <div class="message-strokes"></div>
      </div>
      <p class="scene-caption">${active ? effect : "A hidden message waits on the indicator paper."}</p>`;
  }
  if (topic === "Soil treatment") {
    return `
      <div class="scene-title">Soil treatment clinic</div>
      <div class="soil-bench ${nature}${active}">
        <div class="soil-pot"><span>${substance || "Soil"}</span><b></b></div>
        <div class="ph-strip ${nature}"></div>
        <div class="ph-meter"><span>pH</span><b></b></div>
        <div class="treatment-pack">${active ? effect : "Test first"}</div>
        <div class="soil-sprinkles"><span></span><span></span><span></span><span></span><span></span></div>
        <div class="plant-sprout"><i></i><i></i></div>
      </div>
      <p class="scene-caption">${active ? "Choose lime, compost, or nutrient check after testing." : "The soil sample is ready for indicator testing."}</p>`;
  }
  return `
    <div class="scene-title">Eggshell / marble reaction</div>
    <div class="eggshell-bench ${nature}${active}">
      <div class="dish"><div class="shell-piece">${/marble/i.test(substance) ? "Marble" : "Eggshell"}</div></div>
      <div class="dropper-bottle">${substance || "Sample"}</div>
      <div class="acid-drop"></div>
      <div class="bubble-cloud"><span></span><span></span><span></span><span></span><span></span><span></span></div>
      <div class="reaction-pop ${nature}">${resultText}</div>
    </div>
    <p class="scene-caption">${active ? effect : "Add the selected liquid and watch for bubbles."}</p>`;
}


function indicatorExperimentOptions() {
  return {
    "Litmus test": {
      indicators: ["Litmus"],
      substances: ["Lemon juice", "Soap solution", "Vinegar", "Baking soda solution", "Salt solution", "Tap water"]
    },
    "Natural indicator colour": {
      indicators: ["Beetroot", "Purple Cabbage", "Red Rose Extract", "Red Hibiscus"],
      substances: ["Lemon juice", "Soap solution", "Amla juice", "Tamarind water", "Vinegar", "Baking soda solution", "Lime water", "Sugar solution"]
    },
    "Turmeric paper": {
      indicators: ["Turmeric"],
      substances: ["Soap solution", "Baking soda solution", "Lime water", "Washing powder solution", "Lemon juice", "Sugar solution"]
    },
    "Olfactory indicator": {
      indicators: ["Onion strip"],
      substances: ["Tamarind water", "Baking soda solution", "Vinegar", "Soap solution"]
    },
    "Neutralisation": {
      indicators: ["Litmus"],
      substances: ["Lemon juice + lime water", "Vinegar + baking soda solution", "Amla juice + lime water", "Excess lemon after neutralisation"]
    },
    "Secret message": {
      indicators: ["Turmeric paper", "Red rose extract spray"],
      substances: ["Soap writing", "Baking soda writing", "Orange juice writing", "Lemon juice writing"]
    },
    "Soil treatment": {
      indicators: ["Litmus", "Red Rose Extract"],
      substances: ["Acidic soil", "Basic soil", "Neutral soil with weak plants", "Unknown soil sample"]
    },
    "Eggshell reaction": {
      indicators: ["Observation only"],
      substances: ["Vinegar on eggshell", "Soap solution on eggshell", "Lemon juice on marble", "Baking soda on marble"]
    }
  };
}

function populateIndicatorControls() {
  const topic = $("#labIndicatorTopic")?.value;
  const indicatorSelect = $("#labIndicator");
  const substanceSelect = $("#labSubstance");
  if (!topic || !indicatorSelect || !substanceSelect) return;
  const options = indicatorExperimentOptions()[topic];
  indicatorSelect.innerHTML = options.indicators.map((item) => `<option>${item}</option>`).join("");
  substanceSelect.innerHTML = options.substances.map((item) => `<option>${item}</option>`).join("");
  resetAnimatedLab();
}

function runIndicatorExperiment() {
  const topic = $("#labIndicatorTopic")?.value || "Natural indicator colour";
  const indicator = $("#labIndicator").value;
  const substance = $("#labSubstance").value;
  const substanceTypes = {
    "Lemon juice": "acid",
    "Soap solution": "base",
    "Amla juice": "acid",
    "Tamarind water": "acid",
    "Vinegar": "acid",
    "Baking soda solution": "base",
    "Lime water": "base",
    "Sugar solution": "neutral",
    "Salt solution": "neutral",
    "Tap water": "neutral",
    "Washing powder solution": "base"
  };
  const specialResults = {
    "Lemon juice + lime water": ["Neutralisation shifts the acidic solution toward neutral/basic colour.", "NEUTRALISATION", "neutral", "#7b4cc2", "Warmth released"],
    "Vinegar + baking soda solution": ["Fizzing occurs and the acid-base effect is reduced.", "SALT + WATER + GAS", "neutral", "#7b4cc2", "Fizz"],
    "Amla juice + lime water": ["The acidic effect of amla juice is neutralised by lime water.", "NEUTRALISATION", "neutral", "#7b4cc2", "Warmth released"],
    "Excess lemon after neutralisation": ["The mixture turns acidic again because extra acid is added.", "ACIDIC AGAIN", "acid", "#d62828", "Red shift"],
    "Soap writing": ["A reddish-brown hidden message appears on turmeric paper.", "SECRET MESSAGE", "base", "#b7791f", "Message appears"],
    "Baking soda writing": ["The hidden writing appears reddish brown.", "SECRET MESSAGE", "base", "#b7791f", "Message appears"],
    "Orange juice writing": ["The acidic writing needs a suitable indicator spray to become visible.", "ACIDIC WRITING", "acid", "#ef476f", "Faint reveal"],
    "Lemon juice writing": ["The acid writing can be revealed with a suitable indicator.", "ACIDIC WRITING", "acid", "#ef476f", "Faint reveal"],
    "Acidic soil": ["Add lime carefully to neutralise acidic soil.", "ADD LIME", "base", "#45b36b", "Soil treated"],
    "Basic soil": ["Add compost or manure; organic matter releases acids slowly.", "ADD ORGANIC MATTER", "acid", "#b7791f", "Soil treated"],
    "Neutral soil with weak plants": ["Check nutrients; neutral nature alone does not prove soil is healthy.", "CHECK NUTRIENTS", "neutral", "#dfe8f2", "Nutrient check"],
    "Unknown soil sample": ["Test first with an indicator, then decide treatment.", "TEST FIRST", "neutral", "#dfe8f2", "Observe"],
    "Vinegar on eggshell": ["Bubbles form because acid reacts with calcium carbonate.", "ACID REACTION", "acid", "#ef476f", "Bubbles"],
    "Soap solution on eggshell": ["No bubbles appear; soap solution is basic.", "NO BUBBLES", "base", "#45b36b", "No reaction"],
    "Lemon juice on marble": ["Bubbles form because acid reacts with marble.", "ACID REACTION", "acid", "#ef476f", "Bubbles"],
    "Baking soda on marble": ["No clear bubbling reaction with marble.", "NO BUBBLES", "base", "#45b36b", "No reaction"]
  };

  if (specialResults[substance]) {
    const [observation, nature, className, hex, effect] = specialResults[substance];
    animateIndicatorStage(hex, substance, effect, className);
    setTimeout(() => {
      setLabResult(observation, nature, className);
      addLabRow("science-2", [topic, substance, effect, nature]);
    }, 420);
    return;
  }

  if (topic === "Olfactory indicator") {
    const baseSamples = ["Baking soda solution", "Soap solution"];
    const isBaseSample = baseSamples.includes(substance);
    const observation = isBaseSample
      ? "The onion smell becomes faint or disappears in the basic medium."
      : "The onion smell remains noticeable in the acidic medium.";
    const nature = isBaseSample ? "BASIC" : "ACIDIC";
    const className = isBaseSample ? "base" : "acid";
    animateIndicatorStage(isBaseSample ? "#45b36b" : "#ef476f", substance, isBaseSample ? "Smell fades" : "Smell remains", className);
    setTimeout(() => {
      setLabResult(observation, nature, className);
      addLabRow("science-2", [topic, `Onion strip + ${substance}`, isBaseSample ? "Smell fades" : "Smell remains", nature]);
    }, 420);
    return;
  }

  const colors = {
    "Beetroot": { acid: ["Pink / red", "#ef476f"], base: ["Green", "#2fbf71"], neutral: ["No change", "#dfe8f2"] },
    "Purple Cabbage": { acid: ["Pink / red", "#ff5f8f"], base: ["Blue / green", "#2a9d8f"], neutral: ["Purple", "#7b4cc2"] },
    "Turmeric": { acid: ["Yellow", "#ffd166"], base: ["Reddish brown", "#b7791f"], neutral: ["Yellow", "#f1e2a0"] },
    "Red Rose Extract": { acid: ["Pink / red", "#ff7aa2"], base: ["Green", "#45b36b"], neutral: ["Light pink", "#ffc2d4"] },
    "Red Hibiscus": { acid: ["Red", "#d62828"], base: ["Green", "#3ba55d"], neutral: ["Pink", "#ff9fbd"] },
    "Litmus": { acid: ["Blue litmus turns red", "#d62828"], base: ["Red litmus turns blue", "#315d9f"], neutral: ["No change", "#dfe8f2"] }
  };
  const type = substanceTypes[substance];
  const [colourText, hex] = colors[indicator][type];
  animateIndicatorStage(hex, substance, colourText, type);
  setTimeout(() => {
    setLabResult(`${indicator} changed ${substance} to ${colourText}.`, type.toUpperCase(), type);
    addLabRow("science-2", [topic, `${indicator} + ${substance}`, colourText, type.toUpperCase()]);
  }, 420);
}

function animateIndicatorStage(hex, label, effectText, className) {
  updateIndicatorScene({
    phase: "run",
    color: hex,
    effect: effectText,
    className,
    label
  });
}
