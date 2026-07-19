const platforms = {
  suno: {
    name: "Suno",
    type: "שירים מלאים ושירה",
    description: "מתאים לשירים שלמים, שירה, מילים ומבנה ברור. עובד טוב עם תיאור סגנון תמציתי ומטא-תגיות למבנה.",
    strengths: ["שיר מלא", "שירה", "מבנה", "מילים"],
    format: "sections",
    tips: "הפרידו בין תיאור הסגנון לבין המילים. במילים אפשר להשתמש בתגיות כמו [Verse], [Chorus], [Bridge]."
  },
  udio: {
    name: "Udio",
    type: "קטעים מפורטים והמשכיות",
    description: "מתאים לתיאור עשיר של ז'אנר, תקופה, מרקם, ביצוע והפקה. שימושי במיוחד לבנייה והרחבה של קטעים.",
    strengths: ["מרקם", "ווקאל", "הרחבות", "פרטי הפקה"],
    format: "dense",
    tips: "נסחו שרשרת תכונות מדויקת: ז'אנר, תקופה, קצב, כלים, סוג קול, אווירה ואיכות הפקה."
  },
  stableaudio: {
    name: "Stable Audio",
    type: "אינסטרומנטלים, אפקטים ולופים",
    description: "מתאים למוזיקה אינסטרומנטלית, לופים, סאונד-דיזיין ואפקטים. עדיף לתאר תוכן, מרקם, BPM ומשך.",
    strengths: ["אינסטרומנטלי", "לופים", "SFX", "משך"],
    format: "technical",
    tips: "ציינו סוג אודיו, כלים, מצב רוח, BPM, מאפייני הפקה ומשך רצוי."
  },
  musicgen: {
    name: "MusicGen / AudioCraft",
    type: "מודלים מקומיים וטקסט-למוזיקה",
    description: "מתאים לפרומפט תיאורי ישיר. במימושים מסוימים ניתן גם להתנות על מלודיה קיימת.",
    strengths: ["קוד פתוח", "מקומי", "מלודיה", "תיאור ישיר"],
    format: "caption",
    tips: "השתמשו במשפט אנגלי תיאורי ברור, בלי הוראות שיחה או פורמט מורכב."
  },
  riffusion: {
    name: "Riffusion",
    type: "ריפים ורעיונות מהירים",
    description: "מתאים ליצירת רעיונות, ריפים, גרובים ושירים קצרים מתוך תיאור סגנוני ממוקד.",
    strengths: ["ריפים", "גרוב", "רעיונאות", "מהיר"],
    format: "caption",
    tips: "מקדו את הפרומפט בגרוב, כלי מוביל, סגנון, אווירה וטמפו."
  },
  aiva: {
    name: "AIVA",
    type: "קומפוזיציה ופסקול",
    description: "ממוקד בקומפוזיציה, מוזיקה קולנועית, תזמור ויצירות לפי מצב רוח ומבנה.",
    strengths: ["פסקול", "תזמור", "קומפוזיציה", "רגש"],
    format: "composition",
    tips: "נסחו בריף של מלחין: סצנה, קשת רגשית, הרכב, קצב, מבנה ונקודת שיא."
  },
  beatoven: {
    name: "Beatoven.ai",
    type: "מוזיקת רקע לתוכן",
    description: "מתאים למוזיקת רקע עבור וידאו, פודקאסטים וסיפורים, עם דגש על מצב רוח והתפתחות לאורך זמן.",
    strengths: ["וידאו", "פודקאסט", "Mood", "התפתחות"],
    format: "timeline",
    tips: "תארו שימוש, משך, אווירה התחלתית, שינוי רגשי ונקודת סיום."
  },
  soundraw: {
    name: "SOUNDRAW",
    type: "בחירת מאפיינים ועריכה",
    description: "מתאים לתכנון מוזיקה לפי ז'אנר, מצב רוח, אורך, אנרגיה וכלים — יותר כבריף מאשר כטקסט ספרותי.",
    strengths: ["פרמטרים", "אנרגיה", "אורך", "עריכה"],
    format: "brief",
    tips: "השתמשו ברשימת פרמטרים ברורה וקצרה עם שימוש מיועד ורמת אנרגיה."
  },
  loudly: {
    name: "Loudly",
    type: "מוזיקה ליוצרים ומותגים",
    description: "מתאים לבריפים של תוכן, קמפיינים, רשתות חברתיות וזהות מותגית.",
    strengths: ["מותגים", "סושיאל", "ז'אנר", "אנרגיה"],
    format: "brief",
    tips: "ציינו קהל, פלטפורמה, מסר, ז'אנר, אנרגיה ורגע שיא."
  },
  mubert: {
    name: "Mubert",
    type: "מוזיקה גנרטיבית רציפה",
    description: "מתאים לזרמי מוזיקה, רקע, עבודה, משחקים ואפליקציות לפי מצב רוח ופעילות.",
    strengths: ["רקע", "זרם", "פעילות", "אווירה"],
    format: "ambient",
    tips: "תארו פעילות, סביבה, רמת אנרגיה, מרקם וכלים; הימנעו ממבנה שיר מורכב."
  },
  generic: {
    name: "Universal Prompt",
    type: "פורמט כללי",
    description: "פרומפט ניטרלי ומפורט שניתן להתאים ידנית כמעט לכל כלי מוזיקה מבוסס טקסט.",
    strengths: ["כללי", "מפורט", "נייד", "גמיש"],
    format: "universal",
    tips: "התחילו מהרעיון המרכזי ואז הוסיפו ז'אנר, מצב רוח, טמפו, כלים, מבנה והפקה."
  }
};

const $ = (id) => document.getElementById(id);
const state = { analysis: null, audioBuffer: null, mediaType: null, mediaFile: null, videoAnalysis: null };

function init() {
  populatePlatforms();
  renderPlatformCards();
  bindNavigation();
  bindEvents();
  updatePlatformSummary();
  renderHistory();
  restoreTheme();
}

function populatePlatforms() {
  $("platform").innerHTML = Object.entries(platforms)
    .map(([id, p]) => `<option value="${id}">${p.name} — ${p.type}</option>`)
    .join("");
}

function bindNavigation() {
  const titles = {
    composer: "יצירת פרומפט מקצועי",
    analyzer: "ניתוח אודיו/וידאו ויצירת פרומפט",
    platforms: "השוואת מנועי מוזיקה",
    history: "היסטוריית פרומפטים"
  };

  const navButtons = document.querySelectorAll(".nav-item, .mobile-nav-item");

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      document.querySelectorAll(".nav-item, .mobile-nav-item").forEach(x => {
        x.classList.toggle("active", x.dataset.view === view);
      });
      document.querySelectorAll(".view").forEach(x => x.classList.remove("active"));
      $(`${view}View`).classList.add("active");
      $("viewTitle").textContent = titles[view];
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function bindEvents() {
  $("platform").addEventListener("change", updatePlatformSummary);
  $("generateBtn").addEventListener("click", () => generateAndShow(false));
  $("enhanceBtn").addEventListener("click", () => generateAndShow(true));
  $("copyBtn").addEventListener("click", copyPrompt);
  $("downloadBtn").addEventListener("click", downloadPrompt);
  $("clearHistoryBtn").addEventListener("click", clearHistory);
  $("themeToggle").addEventListener("click", toggleTheme);

  const input = $("mediaFile");
  const zone = $("dropZone");
  input.addEventListener("change", e => handleMediaFile(e.target.files[0]));
  ["dragenter", "dragover"].forEach(type => zone.addEventListener(type, e => {
    e.preventDefault(); zone.classList.add("dragging");
  }));
  ["dragleave", "drop"].forEach(type => zone.addEventListener(type, e => {
    e.preventDefault(); zone.classList.remove("dragging");
  }));
  zone.addEventListener("drop", e => handleMediaFile(e.dataTransfer.files[0]));
  $("useAnalysisBtn").addEventListener("click", useAnalysisForPrompt);
}

function updatePlatformSummary() {
  const p = platforms[$("platform").value];
  $("platformSummary").innerHTML = `
    <h4>${p.name}</h4>
    <p>${p.description}</p>
    <div class="badges">${p.strengths.map(x => `<span class="badge">${x}</span>`).join("")}</div>`;
}

function getFormData() {
  return {
    description: $("description").value.trim(),
    creationType: $("creationType").selectedOptions[0].text,
    language: $("language").selectedOptions[0].text,
    genre: $("genre").value.trim(),
    mood: $("mood").value.trim(),
    bpm: $("bpm").value.trim(),
    key: $("keySignature").value.trim(),
    instruments: $("instruments").value.trim(),
    structure: $("structure").value.trim(),
    negative: $("negative").value.trim(),
    platformId: $("platform").value
  };
}

function normalizeEnglish(data, enhanced) {
  const parts = [];
  if (data.description) parts.push(data.description);
  if (data.genre) parts.push(`${data.genre} style`);
  if (data.mood) parts.push(`${data.mood} mood`);
  if (data.bpm) parts.push(`${data.bpm} BPM`);
  if (data.key) parts.push(`in ${data.key}`);
  if (data.instruments) parts.push(`featuring ${data.instruments}`);
  if (data.creationType) parts.push(`${data.creationType}`);
  if (data.language && data.language !== "ללא שירה") parts.push(`${data.language} vocals`);
  if (enhanced) parts.push("clear musical identity, coherent arrangement, expressive performance, polished professional mix, controlled dynamics, detailed stereo image");
  return parts.filter(Boolean).join(", ");
}

function generatePrompt(data, enhanced = false) {
  const p = platforms[data.platformId];
  const core = normalizeEnglish(data, enhanced);
  const avoid = data.negative ? `Avoid: ${data.negative}.` : "";
  const structure = data.structure || defaultStructure(data.creationType);
  const languageInstruction = data.language === "ללא שירה"
    ? "Instrumental only, no vocals."
    : `Vocal language: ${data.language || "as appropriate"}.`;

  switch (p.format) {
    case "sections":
      return `[STYLE]
${core || "A distinctive, emotionally focused modern production"}.

[SONG DIRECTION]
${languageInstruction}
Structure: ${structure}.
Build a memorable motif, a clear contrast between sections, and a satisfying final lift.

[PRODUCTION]
${enhanced ? "Radio-ready balance, strong low-end control, clear lead focus, natural transitions, tasteful ear candy." : "Clean, cohesive production with clear section transitions."}

${avoid}`.trim();

    case "dense":
      return `${core || "emotionally expressive contemporary music"}, ${languageInstruction} arrangement: ${structure}, nuanced dynamics, convincing performance, detailed transients, cohesive low end, spacious but focused mix. ${avoid}`.trim();

    case "technical":
      return `Audio type: ${data.creationType}.
Content: ${core || "original instrumental music"}.
Tempo: ${data.bpm ? `${data.bpm} BPM` : "moderate and steady"}.
Arrangement: ${structure}.
Sound characteristics: ${enhanced ? "high fidelity, clean transients, controlled low end, balanced spectrum, seamless loop points where relevant" : "clean, balanced and coherent"}.
${languageInstruction}
${avoid}`.trim();

    case "caption":
      return `${core || "An original, coherent piece of music"}, with ${structure.toLowerCase()}, ${enhanced ? "expressive dynamics, a memorable central motif, polished production and strong sonic separation" : "clear instrumentation and a consistent groove"}. ${languageInstruction} ${avoid}`.trim();

    case "composition":
      return `Compose ${data.creationType} for the following creative brief:
Scene / concept: ${data.description || "an emotionally evolving cinematic scene"}.
Emotional arc: ${data.mood || "restrained opening, gradual tension, cathartic resolution"}.
Musical language: ${data.genre || "cinematic contemporary composition"}.
Ensemble: ${data.instruments || "hybrid orchestra with subtle electronic layers"}.
Tempo and key: ${data.bpm || "adaptive tempo"}${data.key ? `, ${data.key}` : ""}.
Form: ${structure}.
${enhanced ? "Use thematic development, orchestral contrast, purposeful silence, and a clearly shaped climax." : ""}
${avoid}`.trim();

    case "timeline":
      return `Use case: ${data.creationType}.
Creative direction: ${data.description || "supportive background music that never distracts from narration"}.
Mood: ${data.mood || "focused and emotionally warm"}.
Style: ${data.genre || "modern cinematic ambient"}.
Instrumentation: ${data.instruments || "soft percussion, warm keys and atmospheric textures"}.
Timeline: ${structure}.
Energy: begin controlled, develop gradually, end with a clean resolution.
${avoid}`.trim();

    case "brief":
      return `PURPOSE: ${data.creationType}
STYLE: ${data.genre || "modern, versatile"}
MOOD: ${data.mood || "engaging and confident"}
TEMPO: ${data.bpm ? `${data.bpm} BPM` : "medium"}
KEY: ${data.key || "flexible"}
INSTRUMENTS: ${data.instruments || "balanced modern ensemble"}
STRUCTURE: ${structure}
CREATIVE IDEA: ${data.description || "memorable, clean and adaptable music"}
VOCALS: ${data.language === "ללא שירה" ? "none" : data.language}
${avoid}`.trim();

    case "ambient":
      return `${data.description || "Continuous generative background music"} for ${data.creationType}, ${data.genre || "ambient electronic"} style, ${data.mood || "focused and immersive"} mood, ${data.bpm ? `${data.bpm} BPM` : "steady low-to-medium energy"}, featuring ${data.instruments || "soft synth textures, restrained percussion and warm harmonic layers"}. Evolve slowly without abrupt changes; maintain a seamless, non-intrusive flow. ${avoid}`.trim();

    default:
      return `Create ${data.creationType}: ${core || "an original professional music piece"}.
Creative concept: ${data.description || "clear emotional identity and memorable musical direction"}.
Structure: ${structure}.
${languageInstruction}
Production target: ${enhanced ? "professional release quality, coherent arrangement, controlled dynamics, detailed stereo field, impactful but clean low end" : "clean and cohesive"}.
${avoid}`.trim();
  }
}

function defaultStructure(type) {
  if (type.includes("לופ")) return "seamless 16- or 32-bar loop with a clean transition point";
  if (type.includes("פסקול")) return "atmospheric opening, gradual development, emotional peak, resolved ending";
  if (type.includes("ג'ינגל")) return "immediate hook, concise development, memorable final logo moment";
  if (type.includes("אינסטרומנטלי")) return "intro, theme A, development, contrasting section, final return, outro";
  return "short intro, verse, pre-chorus, strong chorus, second verse, bridge, final chorus, concise outro";
}

function generateAndShow(enhanced) {
  const data = getFormData();
  if (!data.description && !data.genre && !data.mood && !data.instruments) {
    toast("הוסיפו לפחות תיאור או מאפיין מוזיקלי אחד");
    $("description").focus();
    return;
  }

  const prompt = generatePrompt(data, enhanced);
  $("promptOutput").textContent = prompt;
  $("promptTips").textContent = platforms[data.platformId].tips;
  $("resultCard").classList.remove("hidden");
  saveHistory(prompt, data.platformId);
}

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText($("promptOutput").textContent);
    toast("הפרומפט הועתק");
  } catch {
    toast("לא ניתן להעתיק אוטומטית");
  }
}

function downloadPrompt() {
  const text = $("promptOutput").textContent;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `music-prompt-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function saveHistory(prompt, platformId) {
  const history = JSON.parse(localStorage.getItem("pw-history") || "[]");
  history.unshift({ prompt, platformId, createdAt: new Date().toISOString() });
  localStorage.setItem("pw-history", JSON.stringify(history.slice(0, 30)));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("pw-history") || "[]");
  $("historyList").innerHTML = history.length ? history.map((item, i) => `
    <article class="history-item">
      <div class="history-meta">
        <span>${platforms[item.platformId]?.name || "Universal"}</span>
        <span>${new Date(item.createdAt).toLocaleString("he-IL")}</span>
      </div>
      <pre>${escapeHtml(item.prompt)}</pre>
      <button class="small-button" onclick="reuseHistory(${i})">שימוש מחדש</button>
    </article>`).join("") : `<div class="empty-state">עדיין אין פרומפטים שמורים.</div>`;
}

window.reuseHistory = function(index) {
  const history = JSON.parse(localStorage.getItem("pw-history") || "[]");
  const item = history[index];
  if (!item) return;
  $("platform").value = item.platformId;
  updatePlatformSummary();
  $("promptOutput").textContent = item.prompt;
  $("promptTips").textContent = platforms[item.platformId]?.tips || "";
  $("resultCard").classList.remove("hidden");
  document.querySelector('[data-view="composer"]').click();
};

function clearHistory() {
  localStorage.removeItem("pw-history");
  renderHistory();
  toast("ההיסטוריה נמחקה");
}

function renderPlatformCards() {
  $("platformCards").innerHTML = Object.entries(platforms).map(([id, p]) => `
    <article class="platform-card">
      <h4>${p.name}</h4>
      <span class="badge">${p.type}</span>
      <p>${p.description}</p>
      <ul>
        ${p.strengths.map(s => `<li>${s}</li>`).join("")}
      </ul>
    </article>`).join("");
}


async function handleMediaFile(file) {
  if (!file) return;

  resetMediaPreview();
  state.mediaFile = file;

  if (file.type.startsWith("video/")) {
    state.mediaType = "video";
    await handleVideoFile(file);
    return;
  }

  if (file.type.startsWith("audio/")) {
    state.mediaType = "audio";
    await handleAudioFile(file);
    return;
  }

  toast("נא לבחור קובץ אודיו או וידאו נתמך");
}

function resetMediaPreview() {
  $("analysisEmpty").classList.remove("hidden");
  $("analysisEmpty").textContent = "מכין את הקובץ לניתוח...";
  $("analysisResults").classList.add("hidden");
  $("mediaInfo").classList.add("hidden");
  $("audioPreview").classList.add("hidden");
  $("videoPreview").classList.add("hidden");
  $("waveform").classList.add("hidden");
  $("useAnalysisBtn").disabled = true;
  state.analysis = null;
  state.videoAnalysis = null;
  state.audioBuffer = null;
}

async function handleVideoFile(file) {
  const video = $("videoPreview");
  const url = URL.createObjectURL(file);
  video.src = url;
  video.classList.remove("hidden");

  try {
    await waitForEvent(video, "loadedmetadata");
    $("mediaInfo").textContent =
      `${file.name} · ${formatTime(video.duration)} · ${(file.size / 1024 / 1024).toFixed(2)} MB · ${video.videoWidth}×${video.videoHeight}`;
    $("mediaInfo").classList.remove("hidden");
    $("analysisEmpty").textContent = "מנתח את הקצב החזותי והאווירה של הווידאו...";

    const visual = await analyzeVideoVisuals(video);
    state.videoAnalysis = visual;

    let audio = null;
    try {
      const arrayBuffer = await file.arrayBuffer();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const buffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
      state.audioBuffer = buffer;
      audio = analyzeAudio(buffer);
      await ctx.close();
      drawWaveform(buffer);
    } catch (error) {
      console.info("Audio track analysis unavailable for this video format.", error);
    }

    state.analysis = mergeVideoAndAudioAnalysis(visual, audio, video);
    renderMediaAnalysis(state.analysis);
    $("useAnalysisBtn").disabled = false;
  } catch (error) {
    console.error(error);
    $("analysisEmpty").textContent = "לא ניתן לנתח את הווידאו בדפדפן זה.";
    toast("ניתוח הווידאו נכשל");
  }
}

function waitForEvent(element, eventName) {
  return new Promise((resolve, reject) => {
    if (eventName === "loadedmetadata" && element.readyState >= 1) {
      resolve();
      return;
    }
    const onSuccess = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error(`Failed while waiting for ${eventName}`));
    };
    const cleanup = () => {
      element.removeEventListener(eventName, onSuccess);
      element.removeEventListener("error", onError);
    };
    element.addEventListener(eventName, onSuccess, { once: true });
    element.addEventListener("error", onError, { once: true });
  });
}

async function analyzeVideoVisuals(video) {
  const canvas = $("videoFrameCanvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const duration = Math.max(0.1, video.duration || 0.1);
  const sampleCount = Math.min(18, Math.max(8, Math.round(duration / 3)));
  const times = Array.from({ length: sampleCount }, (_, i) =>
    Math.min(duration - 0.05, (duration * (i + 0.5)) / sampleCount)
  );

  const targetWidth = 240;
  const targetHeight = Math.max(120, Math.round(targetWidth * (video.videoHeight / Math.max(video.videoWidth, 1))));
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  let previous = null;
  let totalBrightness = 0;
  let totalSaturation = 0;
  let totalMotion = 0;
  let sceneChanges = 0;
  let warmScore = 0;

  const originalTime = video.currentTime;
  const wasPaused = video.paused;
  video.pause();

  for (const time of times) {
    await seekVideo(video, time);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    let brightness = 0;
    let saturation = 0;
    let warmth = 0;
    const reduced = new Uint8Array(frame.length / 4);

    for (let p = 0, q = 0; p < frame.length; p += 4, q++) {
      const r = frame[p], g = frame[p + 1], b = frame[p + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      brightness += 0.2126 * r + 0.7152 * g + 0.0722 * b;
      saturation += max === 0 ? 0 : (max - min) / max;
      warmth += (r - b);
      reduced[q] = Math.round((r + g + b) / 3);
    }

    const pixels = reduced.length;
    totalBrightness += brightness / pixels;
    totalSaturation += saturation / pixels;
    warmScore += warmth / pixels;

    if (previous) {
      let diff = 0;
      for (let i = 0; i < reduced.length; i += 3) {
        diff += Math.abs(reduced[i] - previous[i]);
      }
      const normalizedDiff = diff / Math.ceil(reduced.length / 3);
      totalMotion += normalizedDiff;
      if (normalizedDiff > 34) sceneChanges++;
    }

    previous = reduced;
  }

  video.currentTime = Math.min(originalTime, duration - 0.05);
  if (!wasPaused) video.play().catch(() => {});

  const framesCompared = Math.max(1, sampleCount - 1);
  const avgBrightness = totalBrightness / sampleCount;
  const avgSaturation = totalSaturation / sampleCount;
  const avgMotion = totalMotion / framesCompared;
  const avgWarmth = warmScore / sampleCount;
  const cutsPerMinute = duration > 0 ? sceneChanges / duration * 60 : 0;

  return {
    duration,
    sampleCount,
    avgBrightness,
    avgSaturation,
    avgMotion,
    sceneChanges,
    cutsPerMinute,
    visualEnergy: avgMotion > 24 || cutsPerMinute > 14 ? "גבוהה" : avgMotion > 11 || cutsPerMinute > 7 ? "בינונית" : "נמוכה",
    visualMood: avgBrightness < 75 ? "אפל וקולנועי" : avgBrightness > 170 ? "בהיר ואופטימי" : "מאוזן",
    colorMood: avgSaturation > 0.48 ? "צבעוני ורווי" : avgSaturation < 0.22 ? "מאופק / מונוכרומטי" : "טבעי",
    temperature: avgWarmth > 10 ? "חם" : avgWarmth < -10 ? "קר" : "ניטרלי",
    editPace: cutsPerMinute > 14 ? "עריכה מהירה" : cutsPerMinute > 7 ? "עריכה בינונית" : "עריכה איטית"
  };
}

function seekVideo(video, time) {
  return new Promise((resolve, reject) => {
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("Video seek failed"));
    };
    const cleanup = () => {
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onError);
    };
    video.addEventListener("seeked", onSeeked, { once: true });
    video.addEventListener("error", onError, { once: true });
    video.currentTime = Math.max(0, Math.min(time, Math.max(0, video.duration - 0.05)));
  });
}

function mergeVideoAndAudioAnalysis(visual, audio, video) {
  return {
    mediaType: "video",
    duration: visual.duration,
    dimensions: `${video.videoWidth}×${video.videoHeight}`,
    visual,
    audio
  };
}

function renderMediaAnalysis(data) {
  if (data.mediaType !== "video") {
    renderAnalysis(data);
    return;
  }

  $("analysisEmpty").classList.add("hidden");
  $("analysisResults").classList.remove("hidden");

  const metrics = [
    ["משך", formatTime(data.duration)],
    ["רזולוציה", data.dimensions],
    ["קצב עריכה", data.visual.editPace],
    ["אנרגיה חזותית", data.visual.visualEnergy],
    ["אווירה חזותית", data.visual.visualMood],
    ["צבעוניות", data.visual.colorMood],
    ["טמפרטורת צבע", data.visual.temperature],
    ["שינויי סצנה", String(data.visual.sceneChanges)]
  ];

  if (data.audio) {
    metrics.push(
      ["BPM משוער", data.audio.bpm ? `${data.audio.bpm} BPM` : "לא זוהה"],
      ["אנרגיית אודיו", data.audio.energy],
      ["דינמיקת אודיו", data.audio.dynamics],
      ["צבע צליל", data.audio.brightness]
    );
  }

  $("analysisResults").innerHTML = metrics
    .map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}


async function handleAudioFile(file) {
  if (!file) return;
  if (!file.type.startsWith("audio/")) {
    toast("נא לבחור קובץ אודיו");
    return;
  }

  try {
    $("analysisEmpty").textContent = "מנתח את הטרק מקומית...";
    const arrayBuffer = await file.arrayBuffer();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const buffer = await ctx.decodeAudioData(arrayBuffer.slice(0));
    state.audioBuffer = buffer;
    state.analysis = { ...analyzeAudio(buffer), mediaType: "audio" };

    $("mediaInfo").textContent = `${file.name} · ${formatTime(buffer.duration)} · ${(file.size / 1024 / 1024).toFixed(2)} MB · ${buffer.sampleRate.toLocaleString()} Hz`;
    $("mediaInfo").classList.remove("hidden");

    const url = URL.createObjectURL(file);
    $("audioPreview").src = url;
    $("audioPreview").classList.remove("hidden");

    drawWaveform(buffer);
    renderMediaAnalysis(state.analysis);
    $("useAnalysisBtn").disabled = false;
    await ctx.close();
  } catch (err) {
    console.error(err);
    $("analysisEmpty").textContent = "לא ניתן לנתח את הקובץ. נסו פורמט אחר.";
    toast("ניתוח האודיו נכשל");
  }
}

function analyzeAudio(buffer) {
  const channels = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));
  const maxSamples = 900000;
  const step = Math.max(1, Math.floor(buffer.length / maxSamples));
  const mono = new Float32Array(Math.ceil(buffer.length / step));

  let peak = 0, sumSq = 0, zc = 0, prev = 0;
  for (let i = 0, j = 0; i < buffer.length; i += step, j++) {
    let sample = 0;
    for (let c = 0; c < channels.length; c++) sample += channels[c][i] || 0;
    sample /= channels.length;
    mono[j] = sample;
    peak = Math.max(peak, Math.abs(sample));
    sumSq += sample * sample;
    if ((sample >= 0) !== (prev >= 0)) zc++;
    prev = sample;
  }

  const rms = Math.sqrt(sumSq / mono.length);
  const crest = peak / Math.max(rms, 1e-8);
  const sampleRate = buffer.sampleRate / step;
  const zcr = zc / mono.length;
  const tempo = estimateTempo(mono, sampleRate);
  const dynamics = crest > 6 ? "דינמי ורחב" : crest > 3.5 ? "מאוזן" : "דחוס ואחיד";
  const brightness = zcr > .12 ? "בהיר וחד" : zcr > .065 ? "מאוזן" : "חם וכהה";
  const energy = rms > .18 ? "גבוהה" : rms > .08 ? "בינונית" : "נמוכה";
  const rhythmic = tempo.confidence > .22 ? "קצב ברור" : "קצב חופשי / מורכב";

  return {
    duration: buffer.duration,
    sampleRate: buffer.sampleRate,
    channels: buffer.numberOfChannels,
    peak,
    rms,
    loudnessDb: 20 * Math.log10(Math.max(rms, 1e-8)),
    crest,
    zcr,
    bpm: tempo.bpm,
    tempoConfidence: tempo.confidence,
    dynamics,
    brightness,
    energy,
    rhythmic
  };
}

function estimateTempo(samples, sampleRate) {
  const frameSize = Math.max(256, Math.round(sampleRate * .02));
  const hop = frameSize;
  const envelope = [];
  let prevEnergy = 0;

  for (let i = 0; i + frameSize < samples.length; i += hop) {
    let e = 0;
    for (let j = 0; j < frameSize; j++) e += samples[i + j] * samples[i + j];
    e = Math.sqrt(e / frameSize);
    envelope.push(Math.max(0, e - prevEnergy));
    prevEnergy = e * .86 + prevEnergy * .14;
  }

  if (envelope.length < 64) return { bpm: null, confidence: 0 };
  const envRate = sampleRate / hop;
  const minLag = Math.floor(envRate * 60 / 200);
  const maxLag = Math.ceil(envRate * 60 / 55);
  let bestLag = 0, best = -Infinity, mean = 0;

  for (const v of envelope) mean += v;
  mean /= envelope.length;

  for (let lag = minLag; lag <= maxLag; lag++) {
    let score = 0, normA = 0, normB = 0;
    for (let i = lag; i < envelope.length; i++) {
      const a = envelope[i] - mean, b = envelope[i - lag] - mean;
      score += a * b; normA += a * a; normB += b * b;
    }
    score /= Math.sqrt(normA * normB) + 1e-9;
    if (score > best) { best = score; bestLag = lag; }
  }

  let bpm = bestLag ? 60 * envRate / bestLag : null;
  while (bpm && bpm < 70) bpm *= 2;
  while (bpm && bpm > 180) bpm /= 2;
  return { bpm: bpm ? Math.round(bpm) : null, confidence: Math.max(0, best) };
}

function renderAnalysis(a) {
  $("analysisEmpty").classList.add("hidden");
  $("analysisResults").classList.remove("hidden");
  $("analysisResults").innerHTML = [
    ["קצב משוער", a.bpm ? `${a.bpm} BPM` : "לא זוהה"],
    ["אנרגיה", a.energy],
    ["דינמיקה", a.dynamics],
    ["צבע צליל", a.brightness],
    ["אופי קצבי", a.rhythmic],
    ["עוצמה ממוצעת", `${a.loudnessDb.toFixed(1)} dBFS`],
    ["Peak", a.peak.toFixed(3)],
    ["ערוצים", a.channels === 1 ? "Mono" : `${a.channels} channels`]
  ].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");
}

function drawWaveform(buffer) {
  const canvas = $("waveform");
  const ctx = canvas.getContext("2d");
  const data = buffer.getChannelData(0);
  const width = canvas.width, height = canvas.height;
  const step = Math.ceil(data.length / width);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--surface-3");
  ctx.fillRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "#8b5cf6");
  gradient.addColorStop(1, "#22d3ee");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2;
  ctx.beginPath();

  for (let x = 0; x < width; x++) {
    let min = 1, max = -1;
    const start = x * step;
    for (let i = 0; i < step && start + i < data.length; i++) {
      const v = data[start + i];
      if (v < min) min = v;
      if (v > max) max = v;
    }
    ctx.moveTo(x, (1 + min) * height / 2);
    ctx.lineTo(x, (1 + max) * height / 2);
  }
  ctx.stroke();
  canvas.classList.remove("hidden");
}

function useAnalysisForPrompt() {
  if (!state.analysis) return;

  const request = $("analysisRequest").value.trim();

  if (state.analysis.mediaType === "video") {
    const v = state.analysis.visual;
    const a = state.analysis.audio;
    const visualDescription = [
      request || "Create an original soundtrack synchronized to the video",
      `Video duration: ${formatTime(state.analysis.duration)}`,
      `Editing pace: ${v.editPace}`,
      `Visual energy: ${v.visualEnergy}`,
      `Visual mood: ${v.visualMood}`,
      `Color character: ${v.colorMood}`,
      `Color temperature: ${v.temperature}`,
      `Detected scene changes: ${v.sceneChanges}`
    ];

    if (a) {
      visualDescription.push(
        `Existing audio energy: ${a.energy}`,
        `Existing audio dynamics: ${a.dynamics}`,
        a.bpm ? `Estimated source tempo: ${a.bpm} BPM` : ""
      );
    }

    visualDescription.push(
      "Shape the arrangement around visual transitions",
      "Use clear musical accents for major cuts and motion peaks",
      "Build toward the strongest visual moment and resolve cleanly at the final frame"
    );

    $("description").value = visualDescription.filter(Boolean).join(". ") + ".";
    $("creationType").value = "soundtrack";
    $("structure").value =
      `Opening matched to the first frames, gradual development, accents around ${v.sceneChanges} major visual transitions, climax near the final third, exact ending at ${formatTime(state.analysis.duration)}`;
    $("mood").value =
      v.visualMood === "אפל וקולנועי"
        ? "cinematic, tense and atmospheric"
        : v.visualMood === "בהיר ואופטימי"
          ? "uplifting, open and optimistic"
          : "balanced, expressive and cinematic";
    if (a?.bpm) $("bpm").value = a.bpm;
  } else {
    const a = state.analysis;
    $("description").value = [
      request || "Create a new original track inspired by the analyzed sonic characteristics",
      `Detected energy: ${a.energy}`,
      `Dynamics: ${a.dynamics}`,
      `Tonal character: ${a.brightness}`,
      `Rhythmic character: ${a.rhythmic}`
    ].join(". ") + ".";
    if (a.bpm) $("bpm").value = a.bpm;
    $("mood").value =
      a.energy === "גבוהה"
        ? "energetic and driving"
        : a.energy === "נמוכה"
          ? "restrained and atmospheric"
          : "balanced and expressive";
  }

  document.querySelector('[data-view="composer"]').click();
  generateAndShow(true);
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function toggleTheme() {
  document.documentElement.classList.toggle("light");
  localStorage.setItem("pw-theme", document.documentElement.classList.contains("light") ? "light" : "dark");
}
function restoreTheme() {
  if (localStorage.getItem("pw-theme") === "light") document.documentElement.classList.add("light");
}
function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]));
}

init();


document.querySelectorAll("[data-jump]").forEach(button => {
  button.addEventListener("click", () => {
    const view = button.dataset.jump;
    const target = document.querySelector(`.nav-item[data-view="${view}"], .mobile-nav-item[data-view="${view}"]`);
    if (target) target.click();
  });
});


// PWA installation and offline support
let deferredInstallPrompt = null;

function isStandaloneMode() {
  return window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
}

function getDeviceInstallInstructions() {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isMac = /Macintosh/i.test(ua);
  const isWindows = /Windows/i.test(ua);

  if (isIOS) {
    return `
      <div class="install-step"><strong>1</strong><span>פתחו את PromptWave ב-Safari.</span></div>
      <div class="install-step"><strong>2</strong><span>לחצו על כפתור השיתוף בתחתית המסך.</span></div>
      <div class="install-step"><strong>3</strong><span>בחרו “הוסף למסך הבית” ואז “הוסף”.</span></div>
      <p class="install-note">לאחר ההוספה האפליקציה תיפתח במסך מלא ותוכל לעבוד גם ללא אינטרנט לאחר הטעינה הראשונה.</p>`;
  }

  if (isAndroid) {
    return `
      <div class="install-step"><strong>1</strong><span>פתחו את התפריט ב-Chrome.</span></div>
      <div class="install-step"><strong>2</strong><span>בחרו “התקנת אפליקציה” או “הוספה למסך הבית”.</span></div>
      <div class="install-step"><strong>3</strong><span>אשרו את ההתקנה.</span></div>`;
  }

  if (isMac) {
    return `
      <div class="install-step"><strong>Safari</strong><span>File → Add to Dock.</span></div>
      <div class="install-step"><strong>Chrome</strong><span>פתחו את סמל ההתקנה בשורת הכתובת ואשרו.</span></div>`;
  }

  if (isWindows) {
    return `
      <div class="install-step"><strong>Edge/Chrome</strong><span>לחצו על סמל ההתקנה בשורת הכתובת.</span></div>
      <div class="install-step"><strong>2</strong><span>אשרו “Install” והאפליקציה תתווסף לתפריט Start.</span></div>`;
  }

  return `
    <div class="install-step"><strong>1</strong><span>פתחו את תפריט הדפדפן.</span></div>
    <div class="install-step"><strong>2</strong><span>בחרו Install app או Create shortcut.</span></div>`;
}

function showInstallGuide() {
  $("installInstructions").innerHTML = getDeviceInstallInstructions();
  $("installGuideModal").showModal();
}

async function installPromptWave() {
  if (isStandaloneMode()) {
    toast("PromptWave כבר מותקנת");
    return;
  }

  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("installAppBtn").classList.add("hidden");
    return;
  }

  showInstallGuide();
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  $("installAppBtn").classList.remove("hidden");
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  $("installAppBtn").classList.add("hidden");
  toast("PromptWave הותקנה בהצלחה");
});

window.addEventListener("DOMContentLoaded", () => {
  const installButton = $("installAppBtn");
  if (installButton) {
    installButton.addEventListener("click", installPromptWave);
    if (!isStandaloneMode()) installButton.classList.remove("hidden");
  }

  $("closeInstallModal")?.addEventListener("click", () => $("installGuideModal").close());

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("Service worker registration failed:", error);
    });
  }

  const hashView = location.hash.replace("#", "");
  if (["composer", "analyzer", "platforms", "history"].includes(hashView)) {
    document.querySelector(`.nav-item[data-view="${hashView}"]`)?.click();
  }
});
