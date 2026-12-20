const proizvodi = [
  { naziv: "Peletirana stočna hrana za goveda (25kg)", proizvodjac: "De-Heus", cena: 1450, img: "./img/koncentrat govedina.jpg", tip: "hrana", kat: ["goveda"] },
  { naziv: "Peletirana stočna hrana za goveda (25kg)", proizvodjac: "Bimal", cena: 1470, img: "./img/koncentrat govedina.jpg", tip: "hrana", kat: ["goveda"] },
  { naziv: "Seno (Bala od 20kg)", proizvodjac: "Sa domaćih farmi", cena: 890, img: "./img/seno.jpg", tip: "hrana", kat: ["goveda", "ovce"] },

  { naziv: "Ječam (25kg)", proizvodjac: "Pionir", cena: 1300, img: "./img/Jecam.jpg", tip: "hrana", kat: ["goveda", "perad", "ovce"] },
  { naziv: "Ječam (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/Jecam.jpg", tip: "hrana", kat: ["goveda", "perad", "ovce"] },
  { naziv: "Ječam (25kg)", proizvodjac: "Agrimatico", cena: 1500, img: "./img/Jecam.jpg", tip: "hrana", kat: ["goveda", "perad", "ovce"] },

  { naziv: "Smeša za svinje (25kg)", proizvodjac: "De-Heus", cena: 1350, img: "./img/koncentrat.webp", tip: "hrana", kat: ["svinje"] },
  { naziv: "Smeša za svinje (25kg)", proizvodjac: "Bimal", cena: 1365, img: "./img/koncentrat.webp", tip: "hrana", kat: ["svinje"] },

  { naziv: "Pšenica (25kg)", proizvodjac: "Pionir", cena: 1250, img: "./img/Psenica.jpg", tip: "hrana", kat: ["svinje", "perad"] },
  { naziv: "Pšenica (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/Psenica.jpg", tip: "hrana", kat: ["svinje", "perad"] },
  { naziv: "Pšenica (25kg)", proizvodjac: "Agrimatico", cena: 1450, img: "./img/Psenica.jpg", tip: "hrana", kat: ["svinje", "perad"] },

  { naziv: "Kukuruz (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/kukuruz.webp", tip: "hrana", kat: ["svinje", "perad"] },
  { naziv: "Kukuruz (25kg)", proizvodjac: "Pionir", cena: 1250, img: "./img/kukuruz.webp", tip: "hrana", kat: ["svinje", "perad"] },
  { naziv: "Kukuruz (25kg)", proizvodjac: "Agrimatico", cena: 1650, img: "./img/kukuruz.webp", tip: "hrana", kat: ["svinje", "perad"] },

  { naziv: "Vitamin A", proizvodjac: "Apoteka benu", cena: 500, img: "./img/vitamini.jpg", tip: "nega" },
  { naziv: "Vitamin D3", proizvodjac: "Apoteka benu", cena: 700, img: "./img/d3vitamin.webp", tip: "nega" },
  { naziv: "Cetka", proizvodjac: "Kinezi", cena: 400, img: "./img/cetke.jpg", tip: "nega" },
  { naziv: "Vitamin E", proizvodjac: "Apoteka benu", cena: 900, img: "./img/pilule.jpg", tip: "nega" },
  { naziv: "Hranilica", proizvodjac: "Kinezi", cena: 300, img: "./img/hranilica.jpg", tip: "nega" },
  { naziv: "Korito", proizvodjac: "Kinezi", cena: 300, img: "./img/korito.png", tip: "nega" },

  { naziv: "Sekira", proizvodjac: "Fiskars", cena: 4675, img: "./img/sekira.png", tip: "alati" },
  { naziv: "Motika", proizvodjac: "Smederevska", cena: 1155, img: "./img/motika.png", tip: "alati" },
  { naziv: "Grabulja", proizvodjac: "Wolf-Garten", cena: 2485, img: "./img/grabulja.jpg", tip: "alati" },
  { naziv: "Lopata", proizvodjac: "Wolf-Garten", cena: 5200, img: "./img/lopata.jpg", tip: "alati" },
  { naziv: "Makaze za vunu", proizvodjac: "Sa domaćih farmi", cena: 900, img: "./img/makaze.png", tip: "alati" },
  { naziv: "Testera", proizvodjac: "Gardena", cena: 3285, img: "./img/testera.png", tip: "alati" },
  { naziv: "Čekić", proizvodjac: "Beorol", cena: 680, img: "./img/cekic.png", tip: "alati" },

  { naziv: "Plug", proizvodjac: "AgroGas", cena: 91200, img: "./img/plug1.png", tip: "mehanizacija", pod: "masine" },
  { naziv: "Drljača (trokrilna)", proizvodjac: "Trajković", cena: 77000, img: "./img/plug2.png", tip: "mehanizacija", pod: "masine" },
  { naziv: "Prskalica za pesticide (330 l)", proizvodjac: "Jugometal", cena: 66500, img: "./img/sprej.png", tip: "mehanizacija", pod: "masine" },
  { naziv: "Kosilica (rotaciona traktorska)", proizvodjac: "WIRAX", cena: 103340, img: "./img/plug3.png", tip: "mehanizacija", pod: "masine" },
  { naziv: "Freza (traktorska)", proizvodjac: "Termometal", cena: 166000, img: "./img/freza.png", tip: "mehanizacija", pod: "masine" },
  { naziv: "Ručna kolica (75 l)", proizvodjac: "Villager", cena: 6500, img: "./img/kolica.png", tip: "mehanizacija", pod: "masine" },

  { naziv: "Električni pastir (uređaj)", proizvodjac: "Fencee Mini M03", cena: 8120, img: "./img/eograda.jpg", tip: "mehanizacija", pod: "ograda" },
  { naziv: "Izolatori za ogradu (komad)", proizvodjac: "Gemi", cena: 15.29, img: "./img/izolator.png", tip: "mehanizacija", pod: "ograda" },
  { naziv: "Šipke za ogradu (drvene, 150 cm)", proizvodjac: "SYSTEM Line", cena: 920, img: "./img/stub.png", tip: "mehanizacija", pod: "ograda" },
  { naziv: "Akumulator 12 V, 45 Ah", proizvodjac: "Monbat", cena: 7680, img: "./img/akumulator.png", tip: "mehanizacija", pod: "ograda" }
];

const IDOVI = {
  "Peletirana stočna hrana za goveda (25kg)": "hrana-goveda",
  "Seno (Bala od 20kg)": "seno",
  "Ječam (25kg)": "jecam",
  "Smeša za svinje (25kg)": "smesa-svinje",
  "Pšenica (25kg)": "psenica",
  "Kukuruz (25kg)": "kukuruz"
};

const IMENA_TIP = { hrana: "Hrana", nega: "Nega", mehanizacija: "Mehanizacija", alati: "Alati" };
const IMENA_KAT = { goveda: "Goveda", svinje: "Svinje", perad: "Perad", ovce: "Ovce / Koze" };

const PODKATEGORIJE = {
  mehanizacija: { masine: "Mašine i oprema", ograda: "Električna ograda" }
};

const PO_STRANI = 9;
const MAX_CENA = 170000;

const adresa = new URLSearchParams(location.search);
const tipIzAdrese = IMENA_TIP[adresa.get("tip")] ? adresa.get("tip") : null;
const podIzAdrese = tipIzAdrese && PODKATEGORIJE[tipIzAdrese] && PODKATEGORIJE[tipIzAdrese][adresa.get("pod")]
  ? adresa.get("pod")
  : null;

const stanje = {
  tip: tipIzAdrese,
  pod: podIzAdrese,
  kat: null,
  proizvodjac: null,
  od: 0,
  dokle: MAX_CENA,
  strana: 1
};

const pgrid = document.getElementById("pgrid");
const pager = document.getElementById("pager");
const aktivni = document.getElementById("aktivni");
const naslov = document.getElementById("naslov");
const listaProizvodjaca = document.getElementById("lista-proizvodjaca");
const podKartica = document.getElementById("pod-kartica");
const listaPod = document.getElementById("lista-pod");
const odInput = document.getElementById("cena-od");
const doInput = document.getElementById("cena-do");
const odRange = document.getElementById("range-od");
const doRange = document.getElementById("range-do");
const fill = document.getElementById("slider-fill");

function fmt(n) {
  return n.toLocaleString("en-US") + " RSD";
}

function filtrirano() {
  return proizvodi.filter((p) =>
    (!stanje.tip || p.tip === stanje.tip) &&
    (!stanje.pod || p.pod === stanje.pod) &&
    (!stanje.kat || (p.kat || []).includes(stanje.kat)) &&
    (!stanje.proizvodjac || p.proizvodjac === stanje.proizvodjac) &&
    p.cena >= stanje.od &&
    p.cena <= stanje.dokle
  );
}

function prikaziListeFiltera() {
  const imena = [...new Set(
    proizvodi.filter((p) => (!stanje.tip || p.tip === stanje.tip) && (!stanje.pod || p.pod === stanje.pod)).map((p) => p.proizvodjac)
  )].sort((a, b) => a.localeCompare(b, "sr"));

  if (stanje.proizvodjac && !imena.includes(stanje.proizvodjac)) stanje.proizvodjac = null;

  listaProizvodjaca.innerHTML = imena.map((ime) =>
    `<label class="opcija"><input type="radio" name="proizvodjac" value="${ime}" ${ime === stanje.proizvodjac ? "checked" : ""}> ${ime}</label>`
  ).join("");

  const pod = PODKATEGORIJE[stanje.tip];
  podKartica.hidden = !pod;
  if (!pod) {
    stanje.pod = null;
    listaPod.innerHTML = "";
  } else {
    listaPod.innerHTML = Object.entries(pod).map(([k, ime]) =>
      `<label class="opcija"><input type="radio" name="pod" value="${k}" ${k === stanje.pod ? "checked" : ""}> ${ime}</label>`
    ).join("");
  }

  document.querySelectorAll('input[name="tip"]').forEach((r) => (r.checked = r.value === stanje.tip));
  document.querySelectorAll('input[name="kategorija"]').forEach((r) => (r.checked = r.value === stanje.kat));
}

function chip(tekst, sta) {
  return `<span class="chip">${tekst}<button type="button" data-ukloni="${sta}" aria-label="Skini filter"><i data-lucide="x"></i></button></span>`;
}

function prikaziFiltere() {
  const chips = [];

  if (stanje.tip) chips.push(chip(IMENA_TIP[stanje.tip], "tip"));
  if (stanje.pod) chips.push(chip(PODKATEGORIJE[stanje.tip][stanje.pod], "pod"));
  if (stanje.kat) chips.push(chip(IMENA_KAT[stanje.kat], "kat"));
  if (stanje.proizvodjac) chips.push(chip(stanje.proizvodjac, "proizvodjac"));
  if (stanje.od > 0 || stanje.dokle < MAX_CENA) {
    chips.push(chip(`${fmt(stanje.od)} – ${fmt(stanje.dokle)}`, "cena"));
  }

  aktivni.innerHTML = chips.join("");
}

function prikaziProizvode() {
  prikaziListeFiltera();
  prikaziFiltere();

  if (naslov) {
    naslov.textContent = stanje.pod
      ? PODKATEGORIJE[stanje.tip][stanje.pod]
      : stanje.tip ? IMENA_TIP[stanje.tip] : "Svi Proizvodi";
  }

  const lista = filtrirano();
  const brojStrana = Math.ceil(lista.length / PO_STRANI) || 1;
  if (stanje.strana > brojStrana) stanje.strana = brojStrana;

  const deo = lista.slice((stanje.strana - 1) * PO_STRANI, stanje.strana * PO_STRANI);

  pgrid.innerHTML = deo.length
    ? deo.map((p) => {
        const id = IDOVI[p.naziv];
        const otvori = id
          ? `<a href="./proizvod.html?id=${id}&proizvodjac=${encodeURIComponent(p.proizvodjac)}"`
          : `<div`;
        const zatvori = id ? "</a>" : "</div>";
        return `
      ${otvori} class="card pitem" data-name="${p.naziv} – ${p.proizvodjac}" data-price="${p.cena}">
        <img src="${p.img}" alt="${p.naziv}">
        <p>${p.naziv}</p>
        <h5 class="proizvodjac">${p.proizvodjac}</h5>
        <p>${fmt(p.cena)}</p>
        <i data-lucide="plus" class="plus"></i>
      ${zatvori}`;
      }).join("")
    : `<p class="prazno">Nema proizvoda za izabrane filtere.</p>`;

  let html = `<button class="pbtn" data-str="${stanje.strana - 1}" ${stanje.strana === 1 ? "disabled" : ""} aria-label="Prethodna"><i data-lucide="arrow-left"></i></button>`;
  for (let i = 1; i <= brojStrana; i++) {
    html += `<button class="pbtn ${i === stanje.strana ? "aktivna" : ""}" data-str="${i}">${i}</button>`;
  }
  html += `<button class="pbtn" data-str="${stanje.strana + 1}" ${stanje.strana === brojStrana ? "disabled" : ""} aria-label="Sledeća"><i data-lucide="arrow-right"></i></button>`;
  pager.innerHTML = html;

  lucide.createIcons();
}

pager.addEventListener("click", (e) => {
  const btn = e.target.closest(".pbtn");
  if (!btn || btn.disabled) return;
  stanje.strana = Number(btn.dataset.str);
  prikaziProizvode();
});

document.querySelectorAll('input[name="tip"]').forEach((r) => {
  r.addEventListener("change", () => {
    stanje.tip = r.value;
    stanje.pod = null;
    stanje.strana = 1;
    prikaziProizvode();
  });
});

document.querySelectorAll('input[name="kategorija"]').forEach((r) => {
  r.addEventListener("change", () => {
    stanje.kat = r.value;
    stanje.strana = 1;
    prikaziProizvode();
  });
});

listaProizvodjaca.addEventListener("click", (e) => {
  const r = e.target.closest('input[name="proizvodjac"]');
  if (!r) return;
  stanje.proizvodjac = stanje.proizvodjac === r.value ? null : r.value;
  stanje.strana = 1;
  prikaziProizvode();
});

listaPod.addEventListener("click", (e) => {
  const r = e.target.closest('input[name="pod"]');
  if (!r) return;
  stanje.pod = stanje.pod === r.value ? null : r.value;
  stanje.strana = 1;
  prikaziProizvode();
});

function ogranici(v) {
  return Math.min(MAX_CENA, Math.max(0, Number(v) || 0));
}

function postaviCenu(izvor) {
  let od = Number(odRange.value);
  let dokle = Number(doRange.value);

  if (izvor === "od" && od > dokle) od = dokle;
  if (izvor === "do" && dokle < od) dokle = od;

  odRange.value = od;
  doRange.value = dokle;
  odInput.value = od;
  doInput.value = dokle;

  fill.style.left = (od / MAX_CENA) * 100 + "%";
  fill.style.width = ((dokle - od) / MAX_CENA) * 100 + "%";

  stanje.od = od;
  stanje.dokle = dokle;
  stanje.strana = 1;
  prikaziProizvode();
}

odRange.addEventListener("input", () => postaviCenu("od"));
doRange.addEventListener("input", () => postaviCenu("do"));

odInput.addEventListener("change", () => {
  odRange.value = ogranici(odInput.value);
  postaviCenu("od");
});

doInput.addEventListener("change", () => {
  doRange.value = doInput.value === "" ? MAX_CENA : ogranici(doInput.value);
  postaviCenu("do");
});

aktivni.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-ukloni]");
  if (!btn) return;

  const sta = btn.dataset.ukloni;

  if (sta === "tip") { stanje.tip = null; stanje.pod = null; }
  if (sta === "pod") stanje.pod = null;
  if (sta === "kat") stanje.kat = null;
  if (sta === "proizvodjac") stanje.proizvodjac = null;

  if (sta === "cena") {
    odRange.value = 0;
    doRange.value = MAX_CENA;
    postaviCenu("od");
    return;
  }

  stanje.strana = 1;
  prikaziProizvode();
});

document.getElementById("reset-filteri").addEventListener("click", () => {
  stanje.tip = null;
  stanje.pod = null;
  stanje.kat = null;
  stanje.proizvodjac = null;
  odRange.value = 0;
  doRange.value = MAX_CENA;
  postaviCenu("od");
});

postaviCenu("od");