// Elenco dei viaggi, divisi per regione.
// Per aggiungere un paese: copia un blocco { ... } dentro "paesi" e cambia i dati.
// lat e lng sono le coordinate (tasto destro su Google Maps, poi clic sui numeri per copiarli).
const viaggi = [
  {
    regione: "South America",
    paesi: [
      { nome: "Argentina", quando: "November 2025", citta: "Buenos Aires", lat: -34.6037, lng: -58.3816 },
      { nome: "Brazil", quando: "November 2025", citta: "Rio de Janeiro", lat: -22.9068, lng: -43.1729 },
      { nome: "Paraguay", quando: "November 2025", citta: "Asunción", lat: -25.2637, lng: -57.5759 }
    ]
  },
  {
    regione: "Europe",
    paesi: [
      { nome: "Spain", quando: "Write the date here", citta: "Barcelona", lat: 41.3874, lng: 2.1686 }
    ]
  }
];

// ---------- LISTA CLICCABILE ----------

// Punto della pagina dove mostriamo i viaggi
const contenitore = document.getElementById("lista-viaggi");

// Per ogni regione creiamo una voce cliccabile
viaggi.forEach(function (gruppo) {
  let contenuto = "";

  // Dentro la regione aggiungiamo ogni paese
  gruppo.paesi.forEach(function (paese) {
    contenuto += `
      <div class="paese">
        <h4>${paese.nome}</h4>
        <p><strong>When:</strong> ${paese.quando}</p>
        <p><strong>City:</strong> ${paese.citta}</p>
      </div>
    `;
  });

  // Mostriamo la regione nella pagina
  contenitore.innerHTML += `
    <details class="viaggio">
      <summary>${gruppo.regione}</summary>
      ${contenuto}
    </details>
  `;
});

// ---------- MAPPA ----------

// Creiamo la mappa del mondo (centro [20, 0], zoom 2)
const mappa = L.map("mappa").setView([20, 0], 2);

// Carichiamo le immagini della mappa da OpenStreetMap
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(mappa);

// Per ogni paese mettiamo un segnaposto sulla mappa
viaggi.forEach(function (gruppo) {
  gruppo.paesi.forEach(function (paese) {
    L.marker([paese.lat, paese.lng])
      .addTo(mappa)
      .bindPopup(`<strong>${paese.nome}</strong><br>${paese.citta}<br>${paese.quando}`);
  });
});
