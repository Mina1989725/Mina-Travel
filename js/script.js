// Elenco dei viaggi: per aggiungerne uno, copia un blocco { ... } e modifica i dati
const viaggi = [
  {
    paese: "Giappone",
    citta: "Tokyo",
    anno: 2019,
    descrizione: "Il mio primo viaggio in Asia."
  },
  {
    paese: "Spagna",
    citta: "Barcellona",
    anno: 2022,
    descrizione: "Tapas, mare e architettura."
  }
];

// Mostra i viaggi nella pagina
const contenitore = document.getElementById("lista-viaggi");

viaggi.forEach(function (viaggio) {
  contenitore.innerHTML += `
    <div class="viaggio">
      <h3>${viaggio.paese} (${viaggio.anno})</h3>
      <p><strong>Città:</strong> ${viaggio.citta}</p>
      <p>${viaggio.descrizione}</p>
    </div>
  `;
});