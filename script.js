// ===== CHANGE THESE =====
const HER_NAME = "Anuu";
const YOUR_NAME = "Rishuu";
const WELCOME = "Aj tomar din. Tai nijer hate tomar jonno ei chotto duniya ta banalam. Ashte ashte dekho, taratari korba na.";
const LETTER = `Amar ${HER_NAME},

Onekkhon dhore bose achi, ki diye shuru korbo bujhte parchi na. Tomake niye likhte gele shob kotha chhoto mone hoy.

Tumi jokhon hasho, amar kharap din tao bhalo hoye jay. Tumi rag korle bhoy pai, chup kore thakle aro beshi. Karon tumi amar ovvash na, tumi amar shanti.

Ami hoyto shob shomoy thik kotha bolte pari na, bhul o kori. Kintu tomake bhalobashay kono din faki dei ni.

Shuvo jonmodin. Allah tomake onek onek bhalo rakhuk.

Shudhu tomar,
${YOUR_NAME}`;
const REASONS = [
  "🌸 Tumi pashe thakle shadharon din o special",
  "😄 Tomar hashi amar shobcheye priyo",
  "❤️ Tumi jevabe amar khoj nao",
  "🙈 Tomar lojja paoa mukh",
  "😤 Tomar misti misti rag",
  "👂 Amar shob faltu golpo o tumi shono",
  "💪 Koshto holeo tumi har mano na",
  "🌹 Tomar mon ta onek norom",
  "🏡 Tomar kache amar bari bari lage"
];
const FINAL_TEXT = "Ajker din ta shesh hobe, kintu tomake bhalobasha shesh hobe na. Porer jonmodin gulao tomar pashe thakte chai. 🌹";
const TOGETHER_SINCE = "2024-01-01"; // the day your story started (YYYY-MM-DD)
const OPEN_WHEN = [
  ["🥺 Amake miss korle", "Amader chobi gula dekho, tarpor ekta call dio. Ami o hoyto tomar kothai bhabchi."],
  ["😢 Mon kharap hole", "Kanna pele kede nao. Eka eka shojjo korte hobe na, ami achi to."],
  ["😠 Amar upor rag hole", "Sorry. Koshto ta chepe rekho na, amake bolo. Ami mon diye shunbo."],
  ["😴 Ghum na ashle", "Chokh bondho kore amader shobcheye shundor din ta mone koro. Shuvo ratri, amar manush."]
];
// taroder lekha: tomader shotti smriti diye bodle dao (8 ta)
const MEMORIES = [
  "Tomar sathe prothom kotha, tokhon bujhini tumi eto apon hoye jabe.",
  "Tomar hashi ta prothom dekhar por onekkhon mathay ghurchilo.",
  "Tomar ekta message ashlei amar mon bhalo hoye jay.",
  "Tumi rag kore chup thakleo ami tomar kothai bhabi.",
  "Tomar pashe thakle shomoy kemon taratari chole jay.",
  "Amar shob bhalo khobor age tomake bolte icche kore.",
  "Tomar jonno dua kora ekhon amar ovvash.",
  "Ei akasher shob tara jele dileo tumi amar kache beshi ujjol."
];
// ========================

const $ = (s) => document.querySelector(s);
const pages = document.querySelectorAll(".page");
const rand = (min, max) => Math.random() * (max - min) + min;
let current = 0, typeTimer, letterTimer;

// short-lived decoration element
function spawn(className, styles, life, text = "") {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text;
  Object.assign(el.style, styles);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), life);
}

function type(el, text, speed) {
  const chars = Array.from(text);
  let i = 0;
  el.textContent = "";
  const timer = setInterval(() => {
    el.textContent += chars[i++] || "";
    if (i >= chars.length) clearInterval(timer);
  }, speed);
  return timer;
}

function confetti() {
  const colors = ["#ee2a68", "#ffd166", "#ffffff", "#ff8fb4", "#b388ff"];
  for (let i = 0; i < 120; i++) {
    spawn("confetti", {
      left: rand(0, 100) + "vw",
      background: colors[i % colors.length],
      animationDelay: rand(0, 1) + "s"
    }, 4200);
  }
}

function show(index) {
  pages[current].classList.remove("active");
  current = index;
  pages[current].classList.add("active");
  window.scrollTo(0, 0);
  clearInterval(typeTimer);
  clearInterval(letterTimer);
  if (current === 0) typeTimer = type($("#typing"), `Hyy ${HER_NAME} ❤️`, 140);
  if (current === 2) letterTimer = type($("#letter"), LETTER, 35);
  if (pages[current].id === "ending") {
    confetti();
    $("#song").volume = 0.8;
    $("#song").play().catch(() => {});
  }
}

$("#welcomeText").textContent = WELCOME;
$("#finalText").textContent = FINAL_TEXT;

// gallery: images/1.jpg ... images/6.jpg
const tilts = [-3, 2, -2, 3, -1, 2];
tilts.forEach((tilt, i) => {
  const div = document.createElement("div");
  div.className = "photo";
  div.dataset.src = `images/${i + 1}.jpg`;
  div.dataset.emoji = "📷";
  div.style.setProperty("--tilt", tilt + "deg");
  $("#gallery").appendChild(div);
});

// show the photo if the file exists, otherwise an emoji
document.querySelectorAll(".photo[data-src]").forEach((box) => {
  box.textContent = box.dataset.emoji;
  const img = new Image();
  img.onload = () => {
    box.textContent = "";
    box.style.backgroundImage = `url("${box.dataset.src}")`;
  };
  img.src = box.dataset.src;
});

REASONS.forEach((reason) => {
  const card = document.createElement("button");
  card.className = "card";
  card.innerHTML = '<div><span class="front">?</span><span class="back"></span></div>';
  card.querySelector(".back").textContent = reason;
  card.onclick = () => card.classList.add("flipped");
  $("#cards").appendChild(card);
});

document.querySelectorAll(".next").forEach((btn) => {
  btn.onclick = () => show(current + 1);
});

// star sky: 8 stars in a heart shape
const SPOTS = [[50,30],[76,12],[92,40],[72,68],[50,90],[28,68],[8,40],[24,12]];
const order = [0,1,2,3,4,5,6,7];
$("#heartLine").setAttribute("points", order.map((i) => SPOTS[i].join(",")).join(" "));
SPOTS.forEach(([x, y], i) => {
  const star = document.createElement("button");
  star.className = "star";
  star.textContent = "★";
  star.setAttribute("aria-label", "Tara " + (i + 1));
  Object.assign(star.style, { left: x + "%", top: y + "%" });
  star.onclick = () => {
    star.classList.add("lit");
    $("#starText").textContent = MEMORIES[i] || "Ami tomake bhalobashi ❤️";
    if (document.querySelectorAll(".star.lit").length === SPOTS.length) {
      $("#stars").classList.add("done");
      $("#skyNext").hidden = false;
    }
  };
  $("#stars").appendChild(star);
});
function resetSky() {
  document.querySelectorAll(".star").forEach((s) => s.classList.remove("lit"));
  $("#stars").classList.remove("done");
  $("#starText").textContent = "";
  $("#skyNext").hidden = true;
}

// coupons
["😤 Ekta rag maaf", "🍲 Tomar pochonder khabar treat paba", "🛺 Bikele tomay niye ghurte jabo", "👂 Ek ghonta shudhu tomar golpo sunbo"].forEach((text) => {
  const c = document.createElement("button");
  c.className = "coupon";
  c.textContent = "🎟️ Tap koro";
  c.onclick = () => { c.textContent = text; c.classList.add("open"); };
  $("#coupons").appendChild(c);
});

// fake error, then a heart made of photos
let loadTimers = [];
const later = (fn, ms) => loadTimers.push(setTimeout(fn, ms));
// starts by itself as soon as the gift box is tapped
function loadGift() {
  let p = 0;
  $("#loadTitle").textContent = "Gift load hocche... 🎁";
  const step = () => {
    $("#fill").style.width = p + "%";
    $("#percent").textContent = p + "%";
    if (p < 99) { p += 3; later(step, 110); return; }
    later(() => ($("#loadText").textContent = "Arre! 99% e atke gelo... 😳"), 700);
    later(() => ($("#loadText").textContent = "Gift ta onek boro, tai load hote time nicche. Karon gift ta holo... TUMI! 🥹❤️"), 2500);
    later(() => {
      $("#loadTitle").textContent = "Amar puro duniya ❤️";
      $("#loadText").textContent = "";
      $(".bar").hidden = $("#percent").hidden = true;
      $("#mosaic").hidden = false;
      $("#loadNext").hidden = false;
      confetti();
    }, 8000);
  };
  step();
}
$(".gift").addEventListener("click", loadGift);
[".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."].join("").split("").reduce((n, cell, i) => {
  const tile = document.createElement("span");
  if (cell === "X") {
    tile.style.backgroundImage = `url("images/${["hero", 1, 2, 3, 4, 5, 6, 7][n % 8]}.jpg")`;
    tile.style.animationDelay = i * 0.06 + "s";
    n++;
  }
  $("#mosaic").appendChild(tile);
  return n;
}, 0);

// the "Na" button runs away
const noLines = ["Ei na! 😏", "Dhorte parba na 🏃", "Abar cheshta? 😂", "Ha tei tap koro 🥹"];
let dodges = 0;
function dodge(e) {
  e.preventDefault();
  const no = $("#no");
  // moved to body so that "fixed" is measured from the screen
  document.body.appendChild(no);
  no.style.position = "fixed";
  no.style.zIndex = 20;
  no.style.left = rand(10, window.innerWidth - no.offsetWidth - 10) + "px";
  no.style.top = rand(10, window.innerHeight - no.offsetHeight - 10) + "px";
  $("#noText").textContent = noLines[dodges++ % noLines.length];
  $("#yes").style.transform = `scale(${Math.min(1 + dodges * 0.12, 1.9)})`;
}
["pointerenter", "pointerdown", "click"].forEach((type) => $("#no").addEventListener(type, dodge));
$("#yes").addEventListener("click", () => ($("#no").hidden = true));

function resetExtras() {
  loadTimers.forEach(clearTimeout);
  document.querySelectorAll(".coupon").forEach((c) => { c.textContent = "🎟️ Tap koro"; c.classList.remove("open"); });
  $("#loadTitle").textContent = "Tomar asol gift 🎁";
  $("#loadText").textContent = "";
  $("#percent").textContent = "0%";
  $("#percent").hidden = false;
  $("#fill").style.width = "0";
  $(".bar").hidden = false;
  $("#mosaic").hidden = true;
  $("#loadNext").hidden = true;
  $("#noText").textContent = "";
  $("#yes").style.transform = "";
  const no = $("#no");
  no.hidden = false;
  no.removeAttribute("style");
  $(".answers").appendChild(no);
  dodges = 0;
}

$("#restart").onclick = () => {
$("#song").volume = 0.2;
  resetExtras();
  resetSky();
  document.querySelectorAll(".card").forEach((c) => c.classList.remove("flipped"));
  lightCandles();
  $("#note").hidden = true;
  show(0);
};

// live "together" counter
function updateCounter() {
  const [y, m, d] = TOGETHER_SINCE.split("-").map(Number);
  const s = Math.max(0, Math.floor((Date.now() - new Date(y, m - 1, d)) / 1000));
  $("#counter").textContent = `💞 Together for ${Math.floor(s / 86400)} days, ` +
    `${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s`;
}
updateCounter();
setInterval(updateCounter, 1000);

// birthday cake
function lightCandles() {
  $("#candles").innerHTML = "";
  $("#cakeTitle").textContent = "Make a wish 🕯️";
  $("#cakeHint").hidden = false;
  $("#cakeNext").hidden = true;
  for (let i = 0; i < 5; i++) {
    const candle = document.createElement("button");
    candle.className = "candle";
    candle.setAttribute("aria-label", "Blow out candle");
    candle.onclick = () => {
      candle.classList.add("out");
      if (document.querySelectorAll(".candle:not(.out)").length === 0 && $("#cakeNext").hidden) {
        $("#cakeTitle").textContent = "May your wish come true ✨";
        $("#cakeHint").hidden = true;
        $("#cakeNext").hidden = false;
        confetti();
      }
    };
    $("#candles").appendChild(candle);
  }
}
lightCandles();

// "open when" letters
OPEN_WHEN.forEach(([title, message]) => {
  const env = document.createElement("button");
  env.className = "envelope";
  env.textContent = "✉️ " + title;
  env.onclick = () => {
    $("#note").textContent = message;
    $("#note").hidden = false;
  };
  $("#envelopes").appendChild(env);
});

// music
const song = $("#song"), musicBtn = $("#music");
song.onloadedmetadata = () => (musicBtn.style.display = "block");
song.load();
musicBtn.onclick = () => (song.paused ? song.play().catch(() => {}) : song.pause());
song.onplay = () => musicBtn.classList.add("playing");
song.onpause = () => musicBtn.classList.remove("playing");

// floating hearts
setInterval(() => {
  spawn("float-heart", {
    left: rand(0, 98) + "vw",
    fontSize: rand(10, 24) + "px",
    animationDuration: rand(6, 11) + "s"
  }, 11000, "♥");
}, 450);

// heart trail behind mouse / finger
let last = 0;
document.addEventListener("pointermove", (e) => {
  if (Date.now() - last < 40) return;
  last = Date.now();
  spawn("trail", { left: e.clientX + "px", top: e.clientY + "px" }, 1000, "♥");
});

show(0);
// prothom tap e halka kore gaan shuru
song.volume = 0.2;
document.addEventListener("click", () => song.play().catch(() => {}), { once: true });
// gaan starts on the first button tap
$(".page .next").addEventListener("click", () => {
  $("#song").play().catch(() => {});
});
