const PROIZVODI = {
  kukuruz: {
    naziv: "Kukuruz",
    pakovanje: "25kg",
    slike: ["./img/kukuruz.webp"],
    proizvodjaci: [
      { ime: "Cargill", cena: 1200, sifra: "KZ-101", zalihe: 25 },
      { ime: "Pionir", cena: 1250, sifra: "KZ-102", zalihe: 40 },
      { ime: "Agrimatico", cena: 1650, sifra: "KZ-103", zalihe: 12 }
    ],
    slicni: ["psenica", "jecam", "smesa-svinje"]
  },

  psenica: {
    naziv: "Pšenica",
    pakovanje: "25kg",
    slike: ["./img/Psenica.jpg"],
    proizvodjaci: [
      { ime: "Pionir", cena: 1250, sifra: "PS-101", zalihe: 30 },
      { ime: "Cargill", cena: 1200, sifra: "PS-102", zalihe: 18 },
      { ime: "Agrimatico", cena: 1450, sifra: "PS-103", zalihe: 9 }
    ],
    slicni: ["kukuruz", "jecam"]
  },

  jecam: {
    naziv: "Ječam",
    pakovanje: "25kg",
    slike: ["./img/Jecam.jpg"],
    proizvodjaci: [
      { ime: "Pionir", cena: 1300, sifra: "JC-101", zalihe: 22 },
      { ime: "Cargill", cena: 1200, sifra: "JC-102", zalihe: 15 },
      { ime: "Agrimatico", cena: 1500, sifra: "JC-103", zalihe: 7 }
    ],
    slicni: ["kukuruz", "psenica"]
  },

  "hrana-goveda": {
    naziv: "Peletirana stočna hrana za goveda",
    pakovanje: "25kg",
    slike: ["./img/koncentrat govedina.jpg"],
    proizvodjaci: [
      { ime: "De-Heus", cena: 1450, sifra: "HG-101", zalihe: 35 },
      { ime: "Bimal", cena: 1470, sifra: "HG-102", zalihe: 20 }
    ],
    slicni: ["seno", "jecam"]
  },

  "smesa-svinje": {
    naziv: "Smeša za svinje",
    pakovanje: "25kg",
    slike: ["./img/koncentrat.webp"],
    proizvodjaci: [
      { ime: "De-Heus", cena: 1350, sifra: "SS-101", zalihe: 28 },
      { ime: "Bimal", cena: 1365, sifra: "SS-102", zalihe: 16 }
    ],
    slicni: ["kukuruz", "psenica"]
  },

  seno: {
    naziv: "Seno",
    pakovanje: "Bala od 20kg",
    slike: ["./img/seno.jpg"],
    proizvodjaci: [
      { ime: "Sa domaćih farmi", cena: 890, sifra: "SN-101", zalihe: 50 }
    ],
    slicni: ["hrana-goveda", "jecam"]
  }
};

const POPUSTI = [
  { od: 10, popust: 5 },
  { od: 20, popust: 10 }
];

function varijanteOd(p) {
  return p.proizvodjaci || [{ ime: null, cena: p.cena, staraCena: p.staraCena, sifra: p.sifra, zalihe: p.zalihe }];
}

function nazivStavke(p, v) {
  return `${p.naziv}${p.pakovanje ? ` (${p.pakovanje})` : ""}${v.ime ? ` – ${v.ime}` : ""}`;
}

function najjeftinija(p) {
  return varijanteOd(p).reduce((a, b) => (b.cena < a.cena ? b : a));
}

const params = new URLSearchParams(location.search);
const idProizvoda = params.get("id");
const trazeniProizvodjac = params.get("proizvodjac");

if (!PROIZVODI[idProizvoda]) {
  location.replace("./sviproizvodi.html");
} else {
  pokreni(PROIZVODI[idProizvoda]);
}

function pokreni(p) {
  const varijante = varijanteOd(p);
  const popusti = p.popusti || POPUSTI;

  const izbor = document.getElementById("proizvodjac");
  const kolInput = document.getElementById("kolicina");
  const dodajBtn = document.getElementById("dodaj");

  document.title = `${p.naziv} – Zlatno Zrno`;
  document.getElementById("naziv-hero").textContent = p.naziv;
  document.getElementById("naziv").textContent = p.naziv;

  document.getElementById("red-pakovanje").hidden = !p.pakovanje;
  document.getElementById("pakovanje").textContent = p.pakovanje || "";
  document.getElementById("red-proizvodjac").hidden = !p.proizvodjaci;

  if (p.proizvodjaci) {
    varijante.forEach((v, i) => izbor.add(new Option(v.ime, i)));

    const idx = varijante.findIndex((v) => v.ime === trazeniProizvodjac);
    if (idx >= 0) izbor.value = idx;
  }

  function trenutni() {
    return varijante[Number(izbor.value) || 0];
  }

  function kolicina() {
    const k = parseInt(kolInput.value, 10) || 1;
    return Math.min(trenutni().zalihe, Math.max(1, k));
  }

  function popustZa(kol) {
    let popust = 0;
    popusti.forEach((x) => { if (kol >= x.od) popust = x.popust; });
    return popust;
  }

  function cenaPoKomadu(kol) {
    return Math.round(trenutni().cena * (1 - popustZa(kol) / 100));
  }

  function osvezi() {
    const v = trenutni();
    const kol = kolicina();
    const popust = popustZa(kol);

    document.getElementById("sifra").textContent = v.sifra;
    document.getElementById("cena").textContent = formatCena(v.cena);
    document.getElementById("zalihe").textContent = v.zalihe;
    kolInput.max = v.zalihe;

    const imaAkciju = Boolean(v.staraCena);
    document.getElementById("akcija").hidden = !imaAkciju;
    document.getElementById("stara-cena").hidden = !imaAkciju;
    if (imaAkciju) document.getElementById("stara-cena").textContent = formatCena(v.staraCena);

    document.getElementById("ukupno").textContent = formatCena(cenaPoKomadu(kol) * kol);
    document.getElementById("popust-info").textContent = popust ? `Popust na količinu: ${popust}%` : "";
  }

  izbor.addEventListener("change", () => {
    kolInput.value = kolicina();
    osvezi();

    const url = new URL(location.href);
    url.searchParams.set("proizvodjac", trenutni().ime);
    history.replaceState(null, "", url);
  });

  kolInput.addEventListener("input", osvezi);
  kolInput.addEventListener("change", () => {
    kolInput.value = kolicina();
    osvezi();
  });

  dodajBtn.addEventListener("click", () => {
    const kol = kolicina();
    dodajUKorpu(nazivStavke(p, trenutni()), cenaPoKomadu(kol), p.slike[0], kol);

    dodajBtn.textContent = "Dodato ✓";
    setTimeout(() => (dodajBtn.textContent = "Dodaj u korpu"), 1200);
  });

  const glavna = document.getElementById("glavna-slika");
  const mini = document.getElementById("mini");

  glavna.src = p.slike[0];
  glavna.alt = p.naziv;
  mini.hidden = p.slike.length < 2;
  mini.innerHTML = p.slike
    .map((s, i) => `<img src="${s}" alt="${p.naziv} ${i + 1}" class="${i === 0 ? "aktivna" : ""}">`)
    .join("");

  mini.addEventListener("click", (e) => {
    const slika = e.target.closest("img");
    if (!slika) return;
    glavna.src = slika.getAttribute("src");
    mini.querySelectorAll("img").forEach((s) => s.classList.toggle("aktivna", s === slika));
  });

  const radnjeBtn = document.getElementById("radnje-btn");
  const radnje = document.getElementById("radnje");

  radnjeBtn.addEventListener("click", () => {
    const otvaramo = radnje.hidden;
    radnje.hidden = !otvaramo;
    radnjeBtn.classList.toggle("otvoreno", otvaramo);
  });

  const slicni = (p.slicni || []).filter((s) => PROIZVODI[s]);
  const slicniSekcija = document.getElementById("slicni");
  const traka = document.getElementById("slicni-traka");

  if (!slicni.length) {
    slicniSekcija.hidden = true;
  } else {
    traka.innerHTML = slicni.map((s) => {
      const sp = PROIZVODI[s];
      const v = najjeftinija(sp);
      const link = `./proizvod.html?id=${s}${v.ime ? "&proizvodjac=" + encodeURIComponent(v.ime) : ""}`;
      return `
        <div class="scard" data-name="${nazivStavke(sp, v)}" data-price="${v.cena}">
          <a class="slink" href="${link}">
            <img src="${sp.slike[0]}" alt="${sp.naziv}">
            <p>${sp.naziv}</p>
          </a>
          <p class="scena">${formatCena(v.cena)}</p>
          <i data-lucide="plus" class="plus"></i>
        </div>`;
    }).join("");
    lucide.createIcons();

    document.getElementById("slicni-prev").addEventListener("click", () => {
      traka.scrollBy({ left: -330, behavior: "smooth" });
    });
    document.getElementById("slicni-next").addEventListener("click", () => {
      traka.scrollBy({ left: 330, behavior: "smooth" });
    });
  }

  osvezi();
}