var urli = null;
var timerx = null;

//kreiranje liste
var zdruziActive = false;
var stStari = 5;
var stNovi = 5;
var novoRange = null;
var novoNumber = null;
var zdruziIcon = null;
var KreSezOsvAkt = 0





function KreSezOsv(pOBJID, stS, stN) {

  if (KreSezOsvAkt == 1) {
    KreSezOsvAkt = 0;
    StPlesov = RandomarlinkiAll.length;
    maxS = 0;
    maxN = 0;


    if (pOBJID == 'zdruziIcon')
      zdruziActive ^= 1;


    if (pOBJID == 'stariRange')
      stStari = parseInt(document.getElementById("stariRange").value, 10);
    if (pOBJID == 'stariNumber')
      stStari = parseInt(document.getElementById("stariNumber").value, 10);
    if (pOBJID == 'novoRange')
      stNovi = parseInt(document.getElementById("novoRange").value, 10);
    if (pOBJID == 'novoNumber')
      stNovi = parseInt(document.getElementById("novoNumber").value, 10);

    if (pOBJID == 'init') {
      stStari = stS;
      stNovi = stN;

      document.getElementById("stariNumber").max = StPlesov
      document.getElementById("novoNumber").max = StPlesov;

    }

    document.getElementById("stariRange").max = StPlesov;
    document.getElementById("novoRange").max = StPlesov;

    if (pOBJID == 'stariRange' || pOBJID == 'stariNumber') {
      if (stStari > StPlesov)
        stStari = StPlesov;
      if (stStari + stNovi > StPlesov)
        stNovi = StPlesov - stStari;
    }


    if (stNovi > StPlesov)
      stNovi = StPlesov;

    if (stStari + stNovi > StPlesov)
      stStari = StPlesov - stNovi

    if (stStari + stNovi == 0)
      stNovi = 1;


    maxN = stNovi + 5;
    /*
    if (maxN > StPlesov)
      maxN = StPlesov;
    */


    maxS = stStari + 5;
    /*
    if (maxS > StPlesov - stNovi)
      maxS = StPlesov - stNovi;
    */



    document.getElementById("stariRange").max = maxS;
    document.getElementById("novoRange").max = maxN;



    document.getElementById("stariRange").value = stStari;
    document.getElementById("stariNumber").value = stStari;
    document.getElementById("novoRange").value = stNovi;
    document.getElementById("novoNumber").value = stNovi;






    if (zdruziActive) {
      document.getElementById("zdruziIcon").className = "bi bi-check-circle-fill text-light fs-4";
    } else {
      document.getElementById("zdruziIcon").className = "bi bi-circle text-secondary fs-4";
    }


    KreSezOsvAkt = 1;
  }
}

function runPlay(tip, vrsticar, vrstica) {

  if (tip == 0) {
    Randomarlinki[vrsticar][2] = 1;
  }

  if (tip == 1) {
    Randomarlinki[vrsticar][1] = 1;
    gFrameNav(vrstica)
  }

  prikazi_PListo(10, 'bodydiv');
}


function mozaikKartice(slika) {
  if (!slika.animate || !window.IntersectionObserver ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    slika.style.visibility = 'visible';
    return;
  }
  const opazovalec = new IntersectionObserver(vnosi => {
    if (!vnosi.some(v => v.isIntersecting)) return;
    opazovalec.disconnect();
    razkrijMozaik(slika, 7, 7);
    slika.style.visibility = 'visible';
  });
  opazovalec.observe(slika);
}

function razkrijMozaik(slika, stolpci = 14, vrstice = 10) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !slika.animate) return;

  const mreza = document.createElement('div');
  mreza.className = 'position-absolute top-0 start-0 w-100 h-100 d-grid';
  mreza.style.gridTemplate = `repeat(${vrstice}, 1fr) / repeat(${stolpci}, 1fr)`;
  for (let i = 0; i < stolpci * vrstice; i++) {
    const kvadrat = document.createElement('span');
    kvadrat.className = 'bg-dark';
    mreza.appendChild(kvadrat);
  }
  slika.parentElement.appendChild(mreza);
  for (const kvadrat of mreza.children) {
    const animacija = kvadrat.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay: Math.random() * 1200,
      duration: 250,
      fill: 'forwards'
    });
    animacija.onfinish = () => {
      kvadrat.remove();
      if (!mreza.childElementCount) mreza.remove();
    };
  }
}

function prikazi_PListo(tip, divid) {
const iskanje = document.getElementById('isciPles');
if (divid === 'bodydiv') iskanje.hidden = tip !== 0;

let strtmp = '';
let strtmpbot = '';
let tmparr = [];

if (tip == 1) {
  genrandomPlayL(stStari, stNovi, zdruziActive);
}

tmparr = (tip == 0) ? RandomarlinkiAll : Randomarlinki;


/* =========================
   GRID PRIKAZ
========================= */

if (tip < 10) {

const normaliziraj = tekst => tekst.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const besede = tip === 0 ? normaliziraj(iskanje.value).match(/\S+/g) || [] : [];
const zadetki = new Set();
if (besede.length) {
  for (const [id, , ples, skladba] of arlinki) {
    const opis = normaliziraj(ples.replace(/<[^>]*>|&nbsp;?/g, ' ') + ' ' + skladba);
    if (besede.every(beseda => opis.includes(beseda))) zadetki.add(id);
  }
}

strtmp = `
<div class="container-fluid text-light">
  <div class="row g-3">
`;

for (let vrsticar = 0; vrsticar < tmparr.length; vrsticar++) {
if (besede.length && !zadetki.size) {
  strtmp += '<p role="status" class="text-center pt-4">Ni zadetkov. Poskusi z manj besedami.</p>';
  break;
}
if (besede.length && !zadetki.has(tmparr[vrsticar][0])) continue;
const slika = slikePlesov.get(tmparr[vrsticar][0]);

strtmp += `
<div class="col-12 col-md-6 col-lg-4 ">
  <div class="card h-100 bg-dark border-secondary overflow-hidden kartica-plesa">
    ${slika ? `<div class="slika-izvajalca"><img class="d-block w-100 h-100" style="object-fit:cover; visibility:hidden" src="${slika}" alt="" loading="lazy" onload="mozaikKartice(this)" onerror="this.parentElement.remove()"></div>` : ""}
    <div class="card-body p-2 text-center">
      <div class="small fw-bold mb-1 text-start" style="color: #ded6cd;">
      ${vrsticar + 1}
      </div>
      <div class="text-muted">
`;
stvar=0;
for (let vrstica = 0; vrstica < arlinki.length; vrstica++) {

if (tmparr[vrsticar][0] === arlinki[vrstica][0]) {
stvar++;

if (stvar==1)
strtmp += `
<p class="mb-0 lh-sm d-flex flex-column align-items-center"
   role="button"
   onclick="gFrameNav(${vrstica});">

  <span class="fs-2 fw-bold CowBFont">${arlinki[vrstica][2]}</span>
  <span class="small">${arlinki[vrstica][3]}</span>

</p>
`;
else
strtmp += `
<p class="mb-0 mt-3 lh-sm d-flex flex-column align-items-center"
   role="button"
   onclick="gFrameNav(${vrstica});">
  <span class="fs-5 fw-bold CowBFont">${arlinki[vrstica][2]}</span>
</p>
`;  

//break;
}
}

strtmp += `
      </div>
    </div>
  </div>
</div>
`;

}

strtmp += `
  </div>
</div>
`;
}


/* =========================
   PLAY MODE
========================= */

if (tip == 10) {

strtmp = `
<div class="d-flex justify-content-center align-items-center" style="min-height:50vh;">
  <div class="p-2 bg-dark text-light text-center">
`;

let stzapred = 0;
let vfs7 = 'small';
let vfs3 = 'display-6 fw-bold';
let vtextlight = 'text-white';

let stplesnv = 0;

for (let vrsticar = 0; vrsticar < tmparr.length; vrsticar++) {

if (tmparr[vrsticar][1] == 1)
  stplesnv++;

if (tmparr[vrsticar][1] == 0 && tmparr[vrsticar][2] == 0)
  stzapred++;

if (stzapred > 0) {

if (stzapred == 2) {
  vfs7 = 'small';
  vfs3 = 'fs-4';
  vtextlight = 'text-secondary';
}

if (stzapred == 1) {
  const slika = slikePlesov.get(tmparr[vrsticar][0]);
  if (slika) {
    strtmp += `<div class="position-relative overflow-hidden mx-auto mb-3 rounded" style="width:min(172px, 60vw); aspect-ratio:7/5"><img class="d-block w-100 h-100" src="${slika}" alt="" style="object-fit:cover" onload="razkrijMozaik(this)" onerror="this.parentElement.remove()"></div>`;
  }

strtmp += `
<div class="small fw-bold mb-2">
<b>${stplesnv + 1}</b>
&nbsp;&nbsp;/&nbsp;&nbsp;
${tmparr.length}
</div>
`;
}

strtmp += `<div>`;


for (let vrstica = 0; vrstica < arlinki.length; vrstica++) {

if (tmparr[vrsticar][0] === arlinki[vrstica][0]) {

strtmp += `
<p class="mb-0 d-flex flex-column align-items-center ${vtextlight}"
`;

if (stzapred == 1) {

strtmp += `
onclick="runPlay(1,${vrsticar},${vrstica})"
`;

strtmpbot = `
<div class="d-flex justify-content-between p-3 bg-dark fixed-bottom">

<button class="btn btn-outline-light"
onclick="runPlay(0,${vrsticar},${vrstica})">
Preskoči
</button>

<button class="btn btn-outline-light"
onclick="runPlay(1,${vrsticar},${vrstica})">
Predvajaj
</button>

</div>
`;
}

strtmp += `>

<span class="${vfs3} CowBFont">${arlinki[vrstica][2]}</span>
<span class="${vfs7}">${arlinki[vrstica][3]}</span>
<span class="${vfs7}">&nbsp;</span>
<span class="${vfs7}">&nbsp;</span>

</p>
`;

break;
}
}

strtmp += `</div>`;

if (stzapred == 2)
  break;

}
}

strtmp += `
  </div>
</div>
`;

strtmp += strtmpbot;

}


/* =========================
   OUTPUT
========================= */

if (divid != '') {
document.getElementById(divid).innerHTML = strtmp;
}

}


function nalozi_body(par0) {
  if (par0 == 'SeznamPlesov') {
    prikazi_PListo(0, 'bodydiv');
    return 1
  }




  if (par0 === 'predvajajSeznam') {
    prikazi_PListo(10, 'bodydiv');
  }



  if (par0 == 'UstvariSeznam') {
document.getElementById('isciPles').hidden = true;
document.getElementById('bodydiv').innerHTML = `
<div class="container bg-dark-s pt-3 text-light">

  <!-- STARI -->
  <div class="mb-4">
    <label class="form-label mb-2">Starejši plesi</label>

    <div class="row align-items-center g-2">
      <div class="col-9">
        <input type="range"
               class="form-range"
               id="stariRange"
               min="0"
               max="100"
               value="50"
               onchange="KreSezOsv('stariRange')">
      </div>

      <div class="col-3">
        <input type="number"
               class="form-control bg-dark-s text-light border-light"
               id="stariNumber"
               min="0"
               max="100"
               value="0"
               onchange="KreSezOsv('stariNumber')">
      </div>
    </div>
  </div>

  <!-- ZDRUŽI -->
  <div class="mb-4">
    <div class="d-flex align-items-center gap-2 user-select-none"
         role="button"
         onclick="KreSezOsv('zdruziIcon')">

      <i id="zdruziIcon" class="bi bi-circle text-secondary fs-4"></i>
      <span>Združi in prikaži v naključnem vrstnem redu</span>

    </div>
  </div>

  <!-- NOVO -->
  <div class="mb-4">
    <label class="form-label mb-2">Novejši plesi</label>

    <div class="row align-items-center g-2">
      <div class="col-9">
        <input type="range"
               class="form-range"
               id="novoRange"
               min="0"
               max="100"
               value="50"
               onchange="KreSezOsv('novoRange')">
      </div>

      <div class="col-3">
        <input type="number"
               class="form-control bg-dark-s text-light border-light"
               id="novoNumber"
               min="0"
               max="100"
               value="0"
               onchange="KreSezOsv('novoNumber')">
      </div>
    </div>
  </div>

  <!-- GUMBI -->
  <div class="d-flex justify-content-between px-3 pt-3 pb-3">

    <button class="btn btn-outline-light"
            onclick="prikazi_PListo(1,'playdiv')">

      <img src="img/kocka.gif"
           alt="Start"
           class="btn-img-inner black-style btn-icon">
      Kreiraj
    </button>

    <button class="btn btn-outline-light"
            onclick="nalozi_body('predvajajSeznam');">

      <img src="img/favicon.png"
           alt="Start"
           class="btn-img-inner black-style btn-icon">
      Predvajaj seznam
    </button>

  </div>

</div>

<div id="playdiv" class="container mt-4 bg-dark text-light">
</div>
`;

KreSezOsvAkt = 1;
KreSezOsv('');
return 1
}


  return 0
}

function DokEvents(tip) {
  if (tip == 'mainnazaj') {
    if (timerOn) {
      let DTnow = Date.now();
      if (DTnow > timerZac + 5000) {
        timerOn = 0;

        timerSumPlay = timerSumPlay + (DTnow - timerZac);
        document.getElementById("PlayTime").innerText = '⏱' + prikaziTimer(1, timerSumPlay);

        if (linkpage != null) {
          linkpage.close();
          linkpage = null;
        }
      }
    }
  }
}


function GrupaSetData(idgrupe) {
  document.getElementById("Izbskupina").innerHTML = APgrupe[idgrupe][0];
  document.title = APgrupe[idgrupe][0];
  arlinki.length = 0;

// 1. Filtriramo vrstice, kjer [5] ni prazen
//let filtered = APlesi.filter(row => row[4+idgrupe] !== "");
let filtered = APlesi.filter(row => Boolean(row[4 + idgrupe]?.trim()));
// 2. Sortiramo po [5] z vodilnimi ničlami na 10 znakov
filtered.sort((a,b) => {
    let padA = String(a[4+idgrupe]).padStart(10,'0');
    let padB = String(b[4+idgrupe]).padStart(10,'0');
    return padA.localeCompare(padB);
});

arlinki = filtered.map(row => row.slice(0,4));






  uredigrupdata(1);

  nalozi_body('SeznamPlesov');

}


function initIzbIzPar(Par0) {
  const params = new URLSearchParams(window.location.search);
  let pl = params.get('PL');
  //  pl = "xbncdnvrghi" + '-' + "byqrxthghi"+'-'+"bncdnvrghi";



  let plArray = [];
  let strhtm = '';
  let jeprvi = -1;



  if (pl) {
    // Kreiranje niza tako da se deli po '-'
    plArray = pl.split('-');
  }

  for (vrstica = 0; vrstica < APgrupe.length; vrstica++) {
    if (APgrupe[vrstica][1]==='')
    APgrupe[vrstica][1] = kontrolniStringAZ(APgrupe[vrstica][0], 10);
  }


  for (vpl = 0; vpl < plArray.length; vpl++) {


    for (vrstica = 0; vrstica < APgrupe.length; vrstica++) {
      if (APgrupe[vrstica][1] === plArray[vpl]) {

        strhtm += `<li><a class="dropdown-item" href="#" onclick="GrupaSetData(${vrstica})">${APgrupe[vrstica][0]}</a></li>`;

        if (jeprvi < 0)
          jeprvi = vrstica;
      }
    }
  }


  document.getElementById('IzbGrupa').innerHTML = strhtm;

  if (jeprvi >= 0)
    GrupaSetData(jeprvi);


}








