const proizvodi = [
  { naziv: "Peletirana stočna hrana za goveda (25kg)", proizvodjac: "De-Heus", cena: 1450, img: "./img/koncentrat govedina.jpg", kat: ["goveda"] },
  { naziv: "Peletirana stočna hrana za goveda (25kg)", proizvodjac: "Bimal", cena: 1470, img: "./img/koncentrat govedina.jpg", kat: ["goveda"] },
  { naziv: "Seno (Bala od 20kg)", proizvodjac: "Sa domaćih farmi", cena: 890, img: "./img/seno.jpg", kat: ["goveda", "ovce"] },

  { naziv: "Ječam (25kg)", proizvodjac: "Pionir", cena: 1300, img: "./img/Jecam.jpg", kat: ["goveda", "perad", "ovce"] },
  { naziv: "Ječam (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/Jecam.jpg", kat: ["goveda", "perad", "ovce"] },
  { naziv: "Ječam (25kg)", proizvodjac: "Agrimatico", cena: 1500, img: "./img/Jecam.jpg", kat: ["goveda", "perad", "ovce"] },

  { naziv: "Smeša za svinje (25kg)", proizvodjac: "De-Heus", cena: 1350, img: "./img/koncentrat.webp", kat: ["svinje"] },
  { naziv: "Smeša za svinje (25kg)", proizvodjac: "Bimal", cena: 1365, img: "./img/koncentrat.webp", kat: ["svinje"] },

  { naziv: "Pšenica (25kg)", proizvodjac: "Pionir", cena: 1250, img: "./img/Psenica.jpg", kat: ["svinje", "perad"] },
  { naziv: "Pšenica (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/Psenica.jpg", kat: ["svinje", "perad"] },
  { naziv: "Pšenica (25kg)", proizvodjac: "Agrimatico", cena: 1450, img: "./img/Psenica.jpg", kat: ["svinje", "perad"] },

  { naziv: "Kukuruz (25kg)", proizvodjac: "Cargill", cena: 1200, img: "./img/kukuruz.webp", kat: ["svinje", "perad"] },
  { naziv: "Kukuruz (25kg)", proizvodjac: "Pionir", cena: 1250, img: "./img/kukuruz.webp", kat: ["svinje", "perad"] },
  { naziv: "Kukuruz (25kg)", proizvodjac: "Agrimatico", cena: 1650, img: "./img/kukuruz.webp", kat: ["svinje", "perad"] }
];

const IDOVI = {
  "Peletirana stočna hrana za goveda (25kg)": "hrana-goveda",
  "Seno (Bala od 20kg)": "seno",
  "Ječam (25kg)": "jecam",
  "Smeša za svinje (25kg)": "smesa-svinje",
  "Pšenica (25kg)": "psenica",
  "Kukuruz (25kg)": "kukuruz"
};

const IMENA_KAT = { goveda: "Goveda", svinje: "Svinje", perad: "Perad", ovce: "Ovce / Koze" };
const PO_STRANI = 9;
const MAX_CENA = 2000;

const stanje = { kat: null, proizvodjac: null, od: 0, dokle: MAX_CENA, strana: 1 };

const pgrid = document.getElementById("pgrid");
const pager = document.getElementById("pager");
const aktivni = document.getElementById("aktivni");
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
    (!stanje.kat || p.kat.includes(stanje.kat)) &&
    (!stanje.proizvodjac || p.proizvodjac === stanje.proizvodjac) &&
    p.cena >= stanje.od &&
    p.cena <= stanje.dokle
  );
}

function prikaziFiltere() {
  const chips = [];

  if (stanje.kat) {
    chips.push(`<span class="chip">${IMENA_KAT[stanje.kat]}<button type="button" data-ukloni="kat" aria-label="Skini filter"><i data-lucide="x"></i></button></span>`);
  }
  if (stanje.proizvodjac) {
    chips.push(`<span class="chip">${stanje.proizvodjac}<button type="button" data-ukloni="proizvodjac" aria-label="Skini filter"><i data-lucide="x"></i></button></span>`);
  }
  if (stanje.od > 0 || stanje.dokle < MAX_CENA) {
    chips.push(`<span class="chip">${fmt(stanje.od)} – ${fmt(stanje.dokle)}<button type="button" data-ukloni="cena" aria-label="Skini filter"><i data-lucide="x"></i></button></span>`);
  }

  aktivni.innerHTML = chips.join("");
}

function prikaziProizvode() {
  prikaziFiltere();

  const lista = filtrirano();
  const brojStrana = Math.ceil(lista.length / PO_STRANI) || 1;
  if (stanje.strana > brojStrana) stanje.strana = brojStrana;

  const deo = lista.slice((stanje.strana - 1) * PO_STRANI, stanje.strana * PO_STRANI);

  pgrid.innerHTML = deo.length
    ? deo.map((p) => `
      <a href="./proizvod.html?id=${IDOVI[p.naziv]}&proizvodjac=${encodeURIComponent(p.proizvodjac)}" class="card pitem" data-name="${p.naziv} – ${p.proizvodjac}" data-price="${p.cena}">
        <img src="${p.img}" alt="${p.naziv}">
        <p>${p.naziv}</p>
        <h5 class="proizvodjac">${p.proizvodjac}</h5>
        <p>${fmt(p.cena)}</p>
        <i data-lucide="plus" class="plus"></i>
      </a>
    `).join("")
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

document.querySelectorAll('input[name="kategorija"]').forEach((r) => {
  r.addEventListener("change", () => {
    stanje.kat = r.value;
    stanje.strana = 1;
    prikaziProizvode();
  });
});

document.querySelectorAll('input[name="proizvodjac"]').forEach((r) => {
  r.addEventListener("click", () => {
    if (stanje.proizvodjac === r.value) {
      r.checked = false;
      stanje.proizvodjac = null;
    } else {
      stanje.proizvodjac = r.value;
    }
    stanje.strana = 1;
    prikaziProizvode();
  });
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

  const tip = btn.dataset.ukloni;

  if (tip === "kat") {
    stanje.kat = null;
    document.querySelectorAll('input[name="kategorija"]').forEach((r) => (r.checked = false));
  }

  if (tip === "proizvodjac") {
    stanje.proizvodjac = null;
    document.querySelectorAll('input[name="proizvodjac"]').forEach((r) => (r.checked = false));
  }

  if (tip === "cena") {
    odRange.value = 0;
    doRange.value = MAX_CENA;
    postaviCenu("od");
    return;
  }

  stanje.strana = 1;
  prikaziProizvode();
});

document.getElementById("reset-filteri").addEventListener("click", () => {
  stanje.kat = null;
  stanje.proizvodjac = null;
  document.querySelectorAll('input[name="kategorija"], input[name="proizvodjac"]').forEach((r) => (r.checked = false));
  odRange.value = 0;
  doRange.value = MAX_CENA;
  postaviCenu("od");
});

postaviCenu("od");