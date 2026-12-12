const CARTO_KEY = "INCOLLA_QUI_LA_TUA_CHIAVE";

// Ogni destinazione: "Nome|Data|latitudine|longitudine" (la data può essere vuota)
const viaggi = [
  { continente: "South America", colore: "#00804a", paesi: {
    "Argentina": { "": ["Buenos Aires|November 2025|-34.60|-58.38", "Puerto Iguazú|November 2025|-25.60|-54.57"] },
    "Brazil": { "": ["Rio de Janeiro|November 2025|-22.91|-43.17", "Foz do Iguaçu|November 2025|-25.52|-54.59", "São Paulo|November 2025|-23.55|-46.63"] },
    "Paraguay": { "": ["Ciudad del Este|November 2025|-25.51|-54.61"] }
  }},
  { continente: "North America", colore: "#c94f00", paesi: {
    "Canada": { "": ["Montreal|December 2024|45.50|-73.57"] },
    "Mexico": { "": ["Mexico City|November 2024|19.43|-99.13", "Cancún|November 2024|21.16|-86.85", "Isla Mujeres|November 2024|21.23|-86.73", "Playa del Carmen|November 2024|20.63|-87.08", "Tulum|November 2024|20.21|-87.47"] },
    "United States": {
      "New York": ["New York City|August 2019, October 2024|40.75|-73.99", "Brooklyn|August 2019|40.68|-73.94"],
      "California": ["Malibu|October 2022|34.03|-118.78", "Santa Barbara|October 2022|34.42|-119.70", "Santa Monica|October 2022|34.02|-118.49", "Venice Beach|October 2022|33.99|-118.47", "Big Sur|October 2022|36.27|-121.81", "San Francisco|October 2022|37.77|-122.42", "Beverly Hills|October 2022|34.07|-118.40", "Los Angeles|October 2022|34.05|-118.24", "San Diego|October 2022|32.72|-117.16", "San Ysidro|October 2022|32.55|-117.04", "Newport Beach|October 2022|33.62|-117.93"],
      "Nevada": ["Las Vegas|November 2022|36.17|-115.14"]
    }
  }},
  { continente: "Europe", colore: "#0066b8", paesi: {
    "Belgium": { "": ["Brussels|June 2017|50.85|4.35"] },
    "Czech Republic": { "": ["Prague|December 2024|50.08|14.44"] },
    "Denmark": { "": ["Copenhagen|November 2022|55.68|12.57"] },
    "France": {
      "Île-de-France": ["Paris|December 2016, July 2020|48.86|2.35"],
      "Auvergne-Rhône-Alpes": ["Lyon|November 2014, June 2025|45.76|4.84", "Annecy|September 2026|45.90|6.13"],
      "Grand Est": ["Strasbourg|September 2016|48.57|7.75", "Mulhouse||47.75|7.34"],
      "Provence-Alpes-Côte d’Azur": ["Nice|July 2019, June 2025|43.70|7.27", "Cannes|July 2019|43.55|7.02", "Villefranche-sur-Mer|June 2025|43.70|7.31", "Marseille|June 2025|43.30|5.37"]
    },
    "Germany": {
      "Baden-Württemberg": ["Freiburg im Breisgau|June 2016|47.99|7.85", "Mainau Island|April 2019|47.70|9.20", "Lörrach||47.61|7.66"],
      "Bavaria": ["Munich|January 2018|48.14|11.58"],
      "Berlin": ["Berlin|January 2012|52.52|13.41"],
      "North Rhine-Westphalia": ["Cologne|June 2012|50.94|6.96"],
      "Saxony": ["Dresden|2012|51.05|13.74", "Groß Radisch|2012|51.23|14.72"],
      "Saxony-Anhalt": ["Halle||51.48|11.97"],
      "Thuringia": ["Jena|2011–2012|50.93|11.59", "Weimar|2011–2012|50.98|11.33", "Erfurt|2011–2012|50.98|11.03", "Eisenach|2011–2012|50.98|10.32", "Schwarza|2011–2012|50.68|11.32"]
    },
    "Greece": { "": ["Corfu|September 2010|39.62|19.92", "Athens|May 2023|37.98|23.73", "Mykonos|May 2023|37.45|25.33", "Ornos|May 2023|37.42|25.32", "Santorini|May 2023|36.42|25.43", "Oia|May 2023|36.46|25.38", "Akrotiri|May 2023|36.35|25.40"] },
    "Hungary": { "": ["Budapest|May 2024|47.50|19.04"] },
    "Italy": {
      "Abruzzo": ["Pescara|2010|42.46|14.21", "Chieti|2010|42.35|14.17"],
      "Aosta Valley": ["Courmayeur|February 2016|45.80|6.97"],
      "Apulia": ["Locorotondo|October 2026|40.76|17.33", "Alberobello|October 2026|40.78|17.24", "Castellana Grotte|October 2026|40.89|17.17", "Putignano|October 2026|40.85|17.12", "Polignano a Mare|October 2026|40.99|17.22", "Monopoli|October 2026|40.95|17.30", "Bari||41.12|16.87", "Gallipoli||40.06|17.99", "Ostuni||40.73|17.58", "Taranto||40.46|17.25", "Otranto||40.15|18.49"],
      "Calabria": ["Tropea|August 2024, May 2025|38.68|15.90", "Lamezia Terme|August 2024, May 2025|38.96|16.31", "Paola|May 2025|39.36|16.04", "Amantea|May 2025|39.13|16.07", "Villa San Giovanni|May 2025|38.22|15.64", "Scilla|May 2025|38.25|15.72", "Martirano Lombardo|August 2024|39.08|16.18"],
      "Campania": ["Naples|May 2019, June 2023|40.85|14.27", "Capri|May 2019|40.55|14.24", "Ischia|June 2023|40.73|13.90", "Sorrento|June 2023|40.63|14.38", "Agerola|June 2023|40.64|14.54", "Praiano|June 2023|40.61|14.53", "Positano|June 2023|40.63|14.48", "Amalfi|June 2023|40.63|14.60", "Salerno|June 2023|40.68|14.77", "Caserta||41.07|14.33", "Capua||41.11|14.21", "Pompeii||40.75|14.49", "Bisaccia|June 2025|41.01|15.38", "Calaggio|June 2025|41.06|15.45"],
      "Lazio": ["Rome|2008, February 2025|41.90|12.50"],
      "Liguria": ["Genoa|December 2017|44.41|8.93", "Lerici|September 2020|44.08|9.91", "Portovenere|September 2020|44.05|9.84", "La Spezia|September 2020|44.10|9.82", "Monterosso|September 2020|44.146|9.654", "Vernazza|September 2020|44.135|9.684", "Corniglia|September 2020|44.120|9.709", "Manarola|September 2020|44.107|9.729", "Riomaggiore|September 2020|44.099|9.738", "Sanremo|June 2025|43.82|7.78", "Alassio|June 2025|44.01|8.17"],
      "Lombardy": ["Milan||45.46|9.19", "Varese|June 2022|45.82|8.83", "Como|June 2022|45.81|9.09", "Sirmione|September 2025|45.49|10.61", "Desenzano del Garda|September 2025|45.47|10.54"],
      "Marche": ["Ancona||43.62|13.52", "Pesaro||43.91|12.91"],
      "Piedmont": ["Turin|July 2017|45.07|7.69"],
      "Sardinia": ["Porto Cervo|September 2024|41.14|9.53", "Cagliari|September 2024|39.22|9.12", "Olbia|September 2024|40.92|9.50", "Golfo Aranci|September 2024|40.99|9.62"],
      "Sicily": ["Siracusa|Summer 2013|37.08|15.29", "Avola|Summer 2013|36.91|15.14", "Noto|Summer 2013|36.89|15.07", "Portopalo|Summer 2013|36.68|15.13", "Fontane Bianche|Summer 2013|36.96|15.22", "Messina|October 2013|38.19|15.55", "Catania|October 2013|37.50|15.09", "Taormina|October 2013|37.85|15.29", "Palermo|October 2024|38.12|13.36", "Mondello|October 2024|38.20|13.32"],
      "Tuscany": ["Florence|September 2019|43.77|11.26", "Forte dei Marmi|September 2020|43.96|10.17", "Pietrasanta|September 2020|43.96|10.23", "Viareggio|September 2020|43.87|10.25"],
      "Veneto": ["Venice|March 2017|45.44|12.32", "Verona|March 2017|45.44|10.99"],
      "Vatican City (independent state)": ["Vatican City|February 2025|41.90|12.45"]
    },
    "Liechtenstein": { "": ["Vaduz|October 2013|47.14|9.52"] },
    "Malta": { "": ["Valletta|June 2018|35.90|14.51", "Gozo|June 2018|36.04|14.24", "Sliema|June 2018|35.91|14.50", "St. Julian’s|June 2018|35.92|14.49", "Comino|June 2018|36.01|14.34", "Rabat|June 2018|35.88|14.40", "Mdina|June 2018|35.89|14.40"] },
    "Monaco": { "": ["Monte Carlo|July 2019|43.74|7.43"] },
    "Netherlands": { "": ["Amsterdam|June 2017, May 2019|52.37|4.90"] },
    "Poland": { "": ["Kraków|February 2008|50.06|19.94"] },
    "Portugal": { "": ["Porto|July 2015|41.15|-8.61", "Lisbon|September 2022|38.72|-9.14", "Faro|September 2022|37.02|-7.93", "Albufeira|September 2022|37.09|-8.25"] },
    "Spain": {
      "Andalusia": ["Málaga|August 2024|36.72|-4.42", "Marbella|August 2024|36.51|-4.89", "Granada|August 2024|37.18|-3.60"],
      "Canary Islands": ["Las Palmas|May 2021|28.12|-15.43", "Maspalomas|May 2021|27.76|-15.59", "Tenerife|May 2021|28.29|-16.63"],
      "Catalonia": ["Barcelona|October 2018, August 2023|41.39|2.17"],
      "Community of Madrid": ["Madrid|August 2019, August 2025|40.42|-3.70"],
      "Galicia": ["Illas Cíes|August 2025|42.22|-8.90", "Ourense|August 2025|42.34|-7.86", "Pontevedra|September 2025|42.43|-8.64", "Santiago de Compostela|August 2025, September 2025|42.88|-8.54", "Sanxenxo|September 2025|42.40|-8.81"],
      "Region of Murcia": ["Murcia|October 2018|37.99|-1.13"],
      "Valencian Community": ["Valencia|October 2018|39.47|-0.38", "Alicante|October 2018|38.35|-0.48"]
    },
    "Sweden": { "": ["Malmö|November 2022|55.60|13.00"] },
    "United Kingdom": { "": ["London|September 2010, January 2020|51.51|-0.13"] }
  }},
  { continente: "Asia", colore: "#c4185c", paesi: {
    "China": { "": ["Beijing|May 2026|39.90|116.40"] },
    "Japan": { "": ["Osaka|April 2026|34.69|135.50", "Hiroshima|April 2026|34.39|132.46", "Miyajima|April 2026|34.30|132.32", "Kyoto|April 2026|35.01|135.77", "Nara|April 2026|34.69|135.80", "Tokyo|April 2026|35.68|139.69"] },
    "South Korea": { "": ["Seoul|April 2026|37.57|126.98"] },
    "Thailand": { "": ["Bangkok|December 2023|13.76|100.50", "Ayutthaya|December 2023|14.35|100.57", "Chiang Mai|December 2023|18.79|98.99", "Chiang Rai|December 2023|19.91|99.84", "Golden Triangle|December 2023|20.35|100.08", "Phuket|December 2023|7.88|98.39"] },
    "Turkey": { "": ["Istanbul|October 2021|41.01|28.98", "Antalya|June 2022|36.90|30.71"] },
    "United Arab Emirates": { "": ["Dubai|April 2022|25.20|55.27", "Abu Dhabi|April 2022|24.45|54.38"] }
  }},
  { continente: "Africa", colore: "#7b2ff7", paesi: {
    "Egypt": { "": ["Cairo|May 2016|30.04|31.24", "Giza|May 2016|29.98|31.13", "Alexandria|May 2016|31.20|29.92", "Luxor|May 2016|25.69|32.64", "Saqqara|May 2016|29.87|31.22", "Dahshur|May 2016|29.80|31.21"] }
  }}
];

const mappa = L.map("mappa").setView([30, 10], 2);
L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=" + CARTO_KEY, {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
}).addTo(mappa);

const contenitore = document.getElementById("lista-viaggi");
const pallini = [];

viaggi.forEach(function (gruppo) {
  let contenuto = "";

  for (const [paese, regioni] of Object.entries(gruppo.paesi)) {
    let blocchi = "";

    for (const [regione, citta] of Object.entries(regioni)) {
      let voci = "";

      citta.forEach(function (testo) {
        const [nome, data, lat, lng] = testo.split("|");

        // Un pallino per ogni città
        const pallino = L.circleMarker([Number(lat), Number(lng)], { radius: 5, color: "white", weight: 1, fillColor: gruppo.colore, fillOpacity: 1 })
          .addTo(mappa)
          .bindPopup(`<strong>${nome}</strong><br>${paese}${data ? `<br>${data}` : ""}`);

        const numero = pallini.push(pallino) - 1;
        voci += `<li><button class="citta" data-numero="${numero}">${nome}</button>${data ? ` <span class="data">(${data})</span>` : ""}</li>`;
      });

      blocchi += `<div class="regione">${regione ? `<h4>${regione}</h4>` : ""}<ul>${voci}</ul></div>`;
    }

    contenuto += `<details class="viaggio"><summary>${paese}</summary>${blocchi}</details>`;
  }

  contenitore.innerHTML += `
    <section class="continente" style="--colore: ${gruppo.colore}">
      <h3>${gruppo.continente}</h3>
      ${contenuto}
    </section>`;
});

// Clic su una città: la mappa si avvicina al suo pallino
contenitore.addEventListener("click", function (evento) {
  const bottone = evento.target.closest(".citta");
  if (!bottone) return;
  const pallino = pallini[bottone.dataset.numero];
  mappa.setView(pallino.getLatLng(), 11);
  pallino.openPopup();
  document.getElementById("mappa").scrollIntoView({ behavior: "smooth" });
});
