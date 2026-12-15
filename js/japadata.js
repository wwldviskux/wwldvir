
//APlesi = [];

/* Prejšnje nalaganje iz CSV
var APgrupe = [
  ['🕺Vir četrtek 7.0', 'bncdnvrghi']
  , ['🕺JaPa', 'byqrxthghi']
  , ['🕺Vir sreda 8.0', 'virs80sldkleo']
];

// razbij na vrstice
let lines = PlesiCsv.trim().split('\n');

// preskoči prvo vrstico (glave) in razbij preostalo po tabulatorjih
var APlesi = lines.slice(1).map(line => line.split('\t'));







for (let i = 0; i < APlesi.length; i++) {
  if (i === 0 || APlesi[i][0] !== APlesi[i - 1][0]) {
    firstIndex = i;
  }
  else {
    for (let j = 4; j < 4+APgrupe.length; j++) {
      APlesi[i][j] = APlesi[firstIndex][j];
    }
  }
}

i = 1
*/

var APgrupe = [];
var APlesi = [];
const slikePlesov = new Map();

async function preberiPlese() {
  if (location.protocol === 'file:') {
    // Opravilo VS Code pred zagonom pripravi kopijo iz plesi.json.
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'js/plesi.local.js';
      script.onload = resolve;
      script.onerror = () => reject(new Error('Manjka js/plesi.local.js'));
      document.head.appendChild(script);
    });
    return window.lokalniPlesi;
  }

  const odgovor = await fetch('js/plesi.json', { cache: 'no-cache' });
  if (!odgovor.ok) throw new Error('plesi.json HTTP ' + odgovor.status);
  return odgovor.json();
}

async function naloziPlese() {
  const podatki = await preberiPlese();
  const skupine = podatki.skupine.filter(s => !s.deleted);
  APgrupe = skupine.map(s => [s.naziv, s.koda ?? '']);

  // Na kartici je slika prve skladbe posameznega plesa.
  slikePlesov.clear();
  for (const p of podatki.plesi) {
    const id = String(p.id);
    if (!p.deleted && !slikePlesov.has(id) && /^\/?img\/[\w.-]+$/i.test(p.slika)) {
      slikePlesov.set(id, p.slika.replace(/^\//, ''));
    }
  }

  // Obstoječi filter pričakuje besedilo in prazen niz za ples brez skupine.
  APlesi = podatki.plesi.filter(p => !p.deleted).map(p => [
    String(p.id), p.link ?? '', p.ples ?? '', p.skladba ?? '',
    ...skupine.map(s => String(p['sk' + s.id] ?? ''))
  ]);
}






function copyArrayToSheets1(data) {
  // če je 1D array, ga pretvori v 2D (vsak element nova vrstica)
  if (!Array.isArray(data[0])) {
    data = data.map(v => [v]);
  }

  const text = data
    .map(row =>
      row
        .map(cell => {
          if (cell === null || cell === undefined) return "";
          return String(cell).replace(/\t/g, " ").replace(/\n/g, " ");
        })
        .join("\t")
    )
    .join("\n");

  return text;
}


function exeport2sheet(par) {
  let Aexp = [["ID", "LINK", "PLES", "SKLADBA"]];
  Aexp[0].push(...APgrupe.map(g => g[0]));

  for (ples = 0; ples < APlesi.length; ples++) {
    Aexp.push(structuredClone(APlesi[ples]));
  }

  for (skupina = 0; skupina < APlesiGrupe.length; skupina++) {
    for (ples = 1; ples < Aexp.length; ples++) {
      orderdef = '';

      if (APlesiGrupe.length > skupina) {
        for (orderi = 0; orderi < APlesiGrupe[skupina].length; orderi++) {
          if (Aexp[ples][0] === APlesiGrupe[skupina][orderi]) {
            orderdef = orderi + 1;
            break; // prekine zanko
          }
        }
      }


      Aexp[ples][4 + skupina] = orderdef;
    }
  }


  return copyArrayToSheets1(Aexp)
}









