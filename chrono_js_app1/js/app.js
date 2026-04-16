let heure = 0;
let minute = 0;
let seconde = 0;
let interval;
let enCours = false;

let h = "00";
let m = "00";
let s = "00";
let ecran = document.getElementById("affichage");
ecran.textContent = `${h}:${m}:${s}`;

let playBtn = document.getElementById("playBtn");
let pauseBtn = document.getElementById("pauseBtn");
let start = document.getElementById("start");

let stop = document.getElementById("stop");
let reset = document.getElementById("reset");

function chrono() {
  // conditions pour incrémenter les secondes, minutes et heures
  seconde++;
  if (seconde === 60) {
    seconde = 0;
    minute++;
    if (minute === 60) {
      minute = 0;
      heure++;
      if (heure === 24) {
        heure = 0;
      }
    }
  }

  // formatage de l'affichage
  h = heure < 10 ? "0" + heure : heure;
  m = minute < 10 ? "0" + minute : minute;
  s = seconde < 10 ? "0" + seconde : seconde;

  // affichage du chrono
  affichage.textContent = `${h}:${m}:${s}`;
}

start.addEventListener("click", () => {
  if (!enCours) {
    interval = setInterval(chrono, 1000);
    enCours = true;
    console.log("chrono en marche", enCours);
  }
});

pauseBtn.addEventListener("click", () => {
  if (enCours) {
    clearInterval(interval);
    enCours = false;
    console.log("chrono en pause", enCours);
  }
});

stop.addEventListener("click", () => {
  clearInterval(interval);
  enCours = false;
  heure = 0;
  minute = 0;
  seconde = 0;
  h = "00";
  m = "00";
  s = "00";
  affichage.textContent = `${h}:${m}:${s}`;
});

reset.addEventListener("click", () => {
  heure = 0;
  minute = 0;
  seconde = 0;
  h = "00";
  m = "00";
  s = "00";
  affichage.textContent = `${h}:${m}:${s}`;
});
