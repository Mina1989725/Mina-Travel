// Ogni destinazione è scritta così: "Nome|Data" (la data è facoltativa).
// "regioni" contiene le destinazioni. Se il nome della regione è "", non viene mostrato.
// "pos" sono le coordinate del segnaposto del paese [lat, lng].
const paese = (nome, pos, regioni) => ({ nome, pos, regioni });

const viaggi = [
  { continente: "South America", colore: "#00804a", paesi: [
    paese("Argentina", [-34.60, -58.38], { "": ["Buenos Aires|November 2025"] }),
    paese("Brazil", [-22.91, -43.17], { "": ["Rio de Janeiro|November 2025"] }),
    paese("Paraguay", [-25.26, -57.58], { "": ["Asunción|November 2025"] })
  ]},
  { continente: "North America", colore: "#c94f00", paesi: [
    paese("Canada", [45.50, -73.57], { "": ["Montreal|December 2024"] }),
    paese("Mexico", [19.43, -99.13], { "": ["Mexico City|November 2024", "Cancún|November 2024", "Isla Mujeres", "Playa del Carmen", "Tulum"] }),
    paese("United States", [37.09, -95.71], {
      "New York": ["New York City|August 2019, October 2024", "Brooklyn|August 2019"],
      "California": ["Malibu|October 2022", "Santa Barbara", "Santa Monica", "Venice Beach", "Big Sur", "San Francisco", "Beverly Hills", "Los Angeles", "San Diego", "San Ysidro", "Newport Beach"],
      "Nevada": ["Las Vegas|November 2022"]
    })
  ]},
  { continente: "Europe", colore: "#0066b8", paesi: [
    paese("Belgium", [50.85, 4.35], { "": ["Brussels|June 2017"] }),
    paese("Czech Republic", [50.08, 14.44], { "": ["Prague|December 2024"] }),
    paese("Denmark", [55.68, 12.57], { "": ["Copenhagen|November 2022"] }),
    paese("France", [46.60, 2.45], {
      "Île-de-France": ["Paris|December 2016, July 2020"],
      "Auvergne-Rhône-Alpes": ["Lyon|November 2014, June 2025", "Annecy"],
      "Grand Est": ["Strasbourg|September 2016", "Mulhouse"],
      "Provence-Alpes-Côte d’Azur": ["Nice|July 2019, June 2025", "Cannes|July 2019", "Villefranche-sur-Mer|June 2025", "Marseille"]
    }),
    paese("Germany", [51.16, 10.45], {
      "Baden-Württemberg": ["Freiburg im Breisgau|June 2016", "Mainau Island|April 2019", "Lörrach"],
      "Bavaria": ["Munich|January 2018"],
      "Berlin": ["Berlin|January 2012"],
      "North Rhine-Westphalia": ["Cologne|June 2012"],
      "Saxony": ["Dresden", "Groß Radisch"],
      "Saxony-Anhalt": ["Halle"],
      "Thuringia": ["Jena|2011", "Weimar", "Erfurt", "Eisenach", "Schwarza"]
    }),
    paese("Greece", [39.07, 22.96], { "": ["Corfu|September 2010", "Athens", "Mykonos|May 2023", "Ornos", "Santorini|May 2023", "Oia", "Akrotiri"] }),
    paese("Hungary", [47.50, 19.04], { "": ["Budapest|May 2024"] }),
    paese("Italy", [42.80, 12.60], {
      "Abruzzo": ["Pescara|2010", "Chieti|2010"],
      "Aosta Valley": ["Courmayeur|February 2016"],
      "Apulia": ["Locorotondo|October 2026", "Alberobello|October 2026", "Castellana Grotte|October 2026", "Putignano|October 2026", "Polignano a Mare", "Monopoli|October 2026", "Bari", "Gallipoli", "Ostuni", "Taranto", "Otranto"],
      "Calabria": ["Tropea|August 2024, May 2025", "Lamezia Terme|August 2024, May 2025", "Paola|May 2025", "Amantea|May 2025", "Villa San Giovanni|May 2025", "Scilla|May 2025", "Martirano Lombardo"],
      "Campania": ["Naples|May 2019, June 2023", "Capri|May 2019", "Ischia", "Sorrento", "Agerola", "Praiano", "Positano|June 2023", "Amalfi|June 2023", "Salerno", "Caserta", "Capua", "Pompeii", "Bisaccia|June 2025", "Calaggio|June"],
      "Lazio": ["Rome|2008, February 2025"],
      "Liguria": ["Genoa|December 2017", "Lerici|September 2020", "Portovenere|September 2020", "La Spezia|September 2020", "Monterosso (Cinque Terre)|September 2020", "Vernazza (Cinque Terre)|September 2020", "Corniglia (Cinque Terre)|September 2020", "Manarola (Cinque Terre)|September 2020", "Riomaggiore (Cinque Terre)|September 2020", "Sanremo|June 2025", "Alassio|June 2025"],
      "Lombardy": ["Milan", "Varese|June 2022", "Como", "Sirmione|September 2025", "Desenzano del Garda|September 2025"],
      "Marche": ["Ancona", "Pesaro"],
      "Piedmont": ["Turin|July 2017"],
      "Sardinia": ["Porto Cervo|September 2024", "Cagliari|September 2024", "Olbia", "Golfo Aranci"],
      "Sicily": ["Siracusa|Summer 2013", "Avola", "Noto", "Portopalo", "Fontane Bianche", "Messina|October 2013", "Catania|October 2013", "Taormina|October 2013", "Palermo", "Mondello"],
      "Tuscany": ["Florence|September 2019", "Forte dei Marmi|September 2020", "Pietrasanta|September 2020", "Viareggio|September 2020"],
      "Veneto": ["Venice|March 2017", "Verona|March 2017"],
      "Vatican City (independent state)": ["Vatican City|February 2025"]
    }),
    paese("Liechtenstein", [47.14, 9.52], { "": ["Vaduz"] }),
    paese("Malta", [35.90, 14.51], { "": ["Valletta|June 2018", "Gozo|June 2018", "Sliema", "St. Julian’s", "Comino", "Rabat", "Mdina"] }),
    paese("Monaco", [43.74, 7.43], { "": ["Monte Carlo|July 2019"] }),
    paese("Netherlands", [52.37, 4.90], { "": ["Amsterdam|June 2017, May 2019"] }),
    paese("Poland", [50.06, 19.94], { "": ["Kraków"] }),
    paese("Portugal", [39.40, -8.22], { "": ["Porto|July 2015", "Lisbon|September 2022", "Faro|September 2022", "Albufeira|September 2022"] }),
    paese("Spain", [40.42, -3.70], {
      "Catalonia": ["Barcelona"],
      "Canary Islands": ["Las Palmas|May 2021", "Maspalomas|May 2021", "Tenerife|May 2021"]
    }),
    paese("Sweden", [55.60, 13.00], { "": ["Malmö|November 2022"] }),
    paese("United Kingdom", [51.51, -0.13], { "": ["London|September 2010, January 2020"] })
  ]},
  { continente: "Asia", colore: "#c4185c", paesi: [
    paese("China", [39.90, 116.40], { "": ["Beijing|May 2026"] }),
    paese("Japan", [36.20, 138.25], { "": ["Osaka|May 2026", "Hiroshima", "Miyajima", "Kyoto", "Nara", "Tokyo"] }),
    paese("South Korea", [37.57, 126.98], { "": ["Seoul"] }),
    paese("Thailand", [13.76, 100.50], { "": ["Bangkok|December 2023", "Ayutthaya", "Chiang Mai", "Chiang Rai", "Golden Triangle", "Phuket"] }),
    paese("Turkey", [39.00, 35.00], { "": ["Istanbul|October 2021", "Antalya|June 2022"] }),
    paese("United Arab Emirates", [24.45, 54.38], { "": ["Dubai|April 2022", "Abu Dhabi|April 2022"] })
  ]},
  { continente: "Africa", colore: "#7b2ff7", paesi: [
    paese("Egypt", [30.04, 31.24], { "": ["Cairo|May 2016", "Giza", "Alexandria|May 2016", "Luxor|May 2016", "Saqqara", "Dahshur"] })
  ]}
];

// ---------- MAPPA ----------
const mappa = L.map("mappa").setView([25, 10], 2);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(mappa);

// ---------- LISTA CLICCABILE ----------
const contenitore = document.getElementById("lista-viaggi");

function voce(testo) {
  const [nome, data] = testo.split("|");
  return `<li>${nome}${data ? ` <span class="data">(${data})</span>` : ""}</li>`;
}

viaggi.forEach(function (gruppo) {
  let contenuto = "";

  gruppo.paesi.forEach(function (p) {
    let regioni = "";
    for (const [regione, luoghi] of Object.entries(p.regioni)) {
      regioni += `<div class="regione">${regione ? `<h4>${regione}</h4>` : ""}<ul>${luoghi.map(voce).join("")}</ul></div>`;
    }
    contenuto += `<details class="viaggio"><summary>${p.nome}</summary>${regioni}</details>`;

    // Un segnaposto per paese, con il colore del continente
    L.circleMarker(p.pos, { radius: 8, color: "white", weight: 2, fillColor: gruppo.colore, fillOpacity: 1 })
      .addTo(mappa)
      .bindPopup(`<strong>${p.nome}</strong>`);
  });

  contenitore.innerHTML += `
    <section class="continente" style="--colore: ${gruppo.colore}">
      <h3>${gruppo.continente}</h3>
      ${contenuto}
    </section>`;
});
